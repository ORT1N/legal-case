-- Approved case revisions are published as append-only public snapshots.
-- Existing cases, account data, and learner progress are not modified.

create table public.lc_published_case_releases (
  release_id uuid primary key default gen_random_uuid(),
  draft_id uuid not null,
  case_id text not null check (case_id ~ '^[A-Za-z0-9_-]{1,80}$'),
  revision integer not null check (revision > 0),
  payload jsonb,
  publish_at timestamptz not null,
  status text not null check (status in ('scheduled', 'published', 'archived', 'cancelled')),
  created_by uuid not null,
  created_at timestamptz not null default clock_timestamp(),
  check ((status = 'archived' and payload is null) or (status <> 'archived' and payload is not null)),
  check (payload is null or octet_length(payload::text) between 2 and 30000)
);

create index lc_published_case_releases_effective_idx
  on public.lc_published_case_releases(case_id, publish_at desc, revision desc)
  where status in ('scheduled', 'published', 'archived');
create index lc_published_case_releases_draft_idx
  on public.lc_published_case_releases(draft_id, created_at desc);
create unique index lc_published_case_releases_one_schedule_idx
  on public.lc_published_case_releases(case_id) where status = 'scheduled';

alter table public.lc_published_case_releases enable row level security;
revoke all on public.lc_published_case_releases from public, anon, authenticated;
grant select (release_id, case_id, revision, payload, publish_at, status)
  on public.lc_published_case_releases to anon, authenticated;
create policy lc_published_case_releases_public_read
  on public.lc_published_case_releases for select to anon, authenticated
  using (status in ('scheduled', 'published', 'archived') and publish_at <= statement_timestamp());

alter table lc_admin.audit_events drop constraint audit_events_action_check;
alter table lc_admin.audit_events add constraint audit_events_action_check check (action in (
  'translation.draft_saved', 'session.others_revoke_requested',
  'support.ticket_created', 'support.requester_replied', 'support.requester_closed',
  'support.ticket_deleted', 'support.agent_replied', 'support.status_changed',
  'case.draft_saved', 'case.draft_archived', 'case.review_submitted',
  'case.review_approved', 'case.review_changes_requested', 'case.publication_scheduled',
  'case.published', 'case.archived', 'case.schedule_cancelled'
));

create or replace function lc_admin.valid_case_draft_payload(p_payload jsonb)
returns boolean language plpgsql immutable set search_path = '' as $$
declare v_field text; v_locale text; v_item jsonb; v_formats jsonb;
begin
  if jsonb_typeof(p_payload) is distinct from 'object'
    or (p_payload - array['category','law','lawUrl','title','desc','options','formats','correct','explanation']) <> '{}'::jsonb
    or jsonb_typeof(p_payload->'category') is distinct from 'string'
    or coalesce(p_payload->>'category','') !~ '^[a-z][a-z0-9_-]{0,59}$'
    or jsonb_typeof(p_payload->'law') is distinct from 'string'
    or length(p_payload->>'law') > 1000
    or (p_payload ? 'lawUrl' and (
      jsonb_typeof(p_payload->'lawUrl') is distinct from 'string'
      or length(p_payload->>'lawUrl') > 1000
      or (p_payload->>'lawUrl' <> '' and p_payload->>'lawUrl' !~ '^https://adilet\.zan\.kz/(rus|kaz|eng)/docs/[A-Za-z0-9_/-]+$')
    ))
    or jsonb_typeof(p_payload->'correct') is distinct from 'number'
    or coalesce(p_payload->>'correct','') !~ '^[0-3]$'
    or jsonb_typeof(p_payload->'formats') is distinct from 'array'
    or jsonb_array_length(p_payload->'formats') not between 1 and 4
    or jsonb_typeof(p_payload->'options') is distinct from 'object'
    or ((p_payload->'options') - array['kk','ru','en']) <> '{}'::jsonb
    or p_payload::text ~ '(^|[^0-9])[0-9]([[:space:]-]*[0-9]){11}([^0-9]|$)' then
    return false;
  end if;
  v_formats := p_payload->'formats';
  if exists (select 1 from jsonb_array_elements_text(v_formats) f(value)
    where f.value not in ('multiple-choice','guided-analysis','document','branching')) then return false; end if;
  foreach v_field in array array['title','desc','explanation'] loop
    if jsonb_typeof(p_payload->v_field) is distinct from 'object'
      or ((p_payload->v_field) - array['kk','ru','en']) <> '{}'::jsonb then return false; end if;
    foreach v_locale in array array['kk','ru','en'] loop
      if (p_payload->v_field) ? v_locale and (
        jsonb_typeof(p_payload->v_field->v_locale) is distinct from 'string'
        or length(p_payload->v_field->>v_locale) > 5000
      ) then return false; end if;
    end loop;
  end loop;
  foreach v_locale in array array['kk','ru','en'] loop
    if p_payload->'options' ? v_locale then
      if jsonb_typeof(p_payload->'options'->v_locale) is distinct from 'array'
        or jsonb_array_length(p_payload->'options'->v_locale) <> 4 then return false; end if;
      for v_item in select value from jsonb_array_elements(p_payload->'options'->v_locale) loop
        if jsonb_typeof(v_item) is distinct from 'string' or length(v_item #>> '{}') > 2000 then return false; end if;
      end loop;
    end if;
  end loop;
  return true;
exception when others then return false;
end;
$$;
revoke all on function lc_admin.valid_case_draft_payload(jsonb) from public, anon, authenticated;

drop function public.lc_admin_case_draft_review_capabilities();
create function public.lc_admin_case_draft_review_capabilities()
returns table(can_submit boolean, can_review boolean, can_publish boolean)
language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_review_access();
begin
  return query
    select
      exists (select 1 from lc_admin.grants g where g.account_id = v_actor
        and g.module_slug = 'case-management' and g.role_name in ('owner','content-admin','education-admin') and g.expires_at > now()),
      exists (select 1 from lc_admin.grants g where g.account_id = v_actor
        and g.module_slug = 'case-management' and g.role_name in ('owner','legal-expert') and g.expires_at > now()),
      exists (select 1 from lc_admin.grants g where g.account_id = v_actor
        and g.module_slug = 'case-management' and g.role_name in ('owner','content-admin','education-admin') and g.expires_at > now());
end;
$$;
revoke all on function public.lc_admin_case_draft_review_capabilities() from public, anon, authenticated;
grant execute on function public.lc_admin_case_draft_review_capabilities() to authenticated;

create function lc_admin.require_case_publication_access()
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_access();
begin
  if not exists (
    select 1 from lc_admin.grants g where g.account_id = v_actor
      and g.module_slug = 'case-management'
      and g.role_name in ('owner', 'content-admin', 'education-admin')
      and g.expires_at > now()
  ) then raise insufficient_privilege; end if;
  return v_actor;
end;
$$;
revoke all on function lc_admin.require_case_publication_access() from public, anon, authenticated;

create function public.lc_admin_case_draft_publish(p_draft_id uuid, p_revision integer, p_publish_at timestamptz default null)
returns table(release_id uuid, case_id text, status text, publish_at timestamptz, revision integer)
language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := lc_admin.require_case_publication_access();
  v_draft lc_admin.case_draft_revisions%rowtype;
  v_publish_at timestamptz := coalesce(p_publish_at, statement_timestamp());
  v_case_id text;
  v_status text;
  v_release public.lc_published_case_releases%rowtype;
begin
  if v_publish_at < statement_timestamp() - interval '30 seconds'
    or v_publish_at > statement_timestamp() + interval '365 days' then
    raise invalid_parameter_value using message = 'Publication time is outside the allowed window';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('case-publication:' || p_draft_id::text, 0));
  select d.* into v_draft from lc_admin.case_draft_revisions d
    where d.draft_id = p_draft_id and d.revision = p_revision and d.state = 'draft'
      and d.revision = (select max(latest.revision) from lc_admin.case_draft_revisions latest where latest.draft_id = p_draft_id)
    for update;
  if not found or not lc_admin.valid_case_draft_payload(v_draft.payload)
    or not exists (
      select 1 from lc_admin.case_draft_reviews r where r.draft_id = p_draft_id
        and r.revision = p_revision and r.status = 'approved' and r.reviewer_id <> r.submitted_by
    ) then raise insufficient_privilege using message = 'Current revision is not approved for publication'; end if;
  if nullif(btrim(v_draft.payload->>'lawUrl'), '') is null
    or v_draft.payload->>'lawUrl' !~ '^https://adilet\.zan\.kz/(rus|kaz|eng)/docs/[A-Za-z0-9_/-]+$'
    or exists (
      select 1 from unnest(array['kk','ru','en']) locale
      where nullif(btrim(v_draft.payload->'title'->>locale), '') is null
        or nullif(btrim(v_draft.payload->'desc'->>locale), '') is null
        or nullif(btrim(v_draft.payload->'explanation'->>locale), '') is null
        or not (v_draft.payload->'options' ? locale)
        or exists (select 1 from jsonb_array_elements_text(v_draft.payload->'options'->locale) option where btrim(option) = '')
    ) then raise invalid_parameter_value using message = 'All languages and a verified Adilet source are required'; end if;

  select coalesce(v_draft.source_case_id, (
      select r.case_id from public.lc_published_case_releases r
      where r.draft_id = p_draft_id and r.status <> 'cancelled'
      order by r.created_at desc limit 1
    ), 'lcadmin_' || replace(p_draft_id::text, '-', '')) into v_case_id;
  v_status := case when v_publish_at > statement_timestamp() then 'scheduled' else 'published' end;
  insert into public.lc_published_case_releases(draft_id, case_id, revision, payload, publish_at, status, created_by)
    values (p_draft_id, v_case_id, p_revision, v_draft.payload, v_publish_at, v_status, v_actor)
    returning * into v_release;
  insert into lc_admin.audit_events(actor_id, action, resource_key, locale, revision)
    values (v_actor, case when v_status = 'scheduled' then 'case.publication_scheduled' else 'case.published' end,
      'case.' || p_draft_id::text, 'ru', p_revision);
  return query select v_release.release_id, v_release.case_id, v_release.status, v_release.publish_at, v_release.revision;
end;
$$;

create function public.lc_admin_case_draft_archive_release(p_draft_id uuid, p_revision integer)
returns table(release_id uuid, case_id text, status text, publish_at timestamptz, revision integer)
language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := lc_admin.require_case_publication_access();
  v_draft lc_admin.case_draft_revisions%rowtype;
  v_case_id text;
  v_release public.lc_published_case_releases%rowtype;
begin
  perform pg_advisory_xact_lock(hashtextextended('case-publication:' || p_draft_id::text, 0));
  select d.* into v_draft from lc_admin.case_draft_revisions d
    where d.draft_id = p_draft_id and d.revision = p_revision and d.state = 'draft'
      and d.revision = (select max(latest.revision) from lc_admin.case_draft_revisions latest where latest.draft_id = p_draft_id)
    for update;
  if not found or not exists (
      select 1 from lc_admin.case_draft_reviews r where r.draft_id = p_draft_id
        and r.revision = p_revision and r.status = 'approved' and r.reviewer_id <> r.submitted_by
    ) then raise insufficient_privilege using message = 'Current revision must be expert approved'; end if;
  select coalesce(v_draft.source_case_id, (
      select r.case_id from public.lc_published_case_releases r
      where r.draft_id = p_draft_id and r.status <> 'cancelled'
      order by r.created_at desc limit 1
    )) into v_case_id;
  if v_case_id is null or not exists (
    select 1 from public.lc_published_case_releases r where r.case_id = v_case_id
      and r.status in ('published','scheduled') and r.publish_at <= statement_timestamp()
      and not exists (select 1 from public.lc_published_case_releases later where later.case_id = r.case_id
        and later.status in ('published','scheduled','archived') and later.publish_at <= statement_timestamp()
        and (later.publish_at, later.revision, later.created_at) > (r.publish_at, r.revision, r.created_at))
  ) then raise invalid_parameter_value using message = 'No active published version exists'; end if;
  insert into public.lc_published_case_releases(draft_id, case_id, revision, payload, publish_at, status, created_by)
    values (p_draft_id, v_case_id, p_revision, null, statement_timestamp(), 'archived', v_actor)
    returning * into v_release;
  insert into lc_admin.audit_events(actor_id, action, resource_key, locale, revision)
    values (v_actor, 'case.archived', 'case.' || p_draft_id::text, 'ru', p_revision);
  return query select v_release.release_id, v_release.case_id, v_release.status, v_release.publish_at, v_release.revision;
end;
$$;

create function public.lc_admin_case_publication_cancel(p_release_id uuid)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := lc_admin.require_case_publication_access();
  v_draft_id uuid;
  v_revision integer;
begin
  update public.lc_published_case_releases r set status = 'cancelled'
    where r.release_id = p_release_id and r.status = 'scheduled'
    returning r.draft_id, r.revision into v_draft_id, v_revision;
  if not found then return false; end if;
  insert into lc_admin.audit_events(actor_id, action, resource_key, locale, revision)
    values (v_actor, 'case.schedule_cancelled', 'case.' || v_draft_id::text, 'ru', v_revision);
  return true;
end;
$$;

create function public.lc_admin_case_publication_list(p_draft_id uuid)
returns table(release_id uuid, case_id text, revision integer, status text, publish_at timestamptz, created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_publication_access();
begin
  return query select r.release_id, r.case_id, r.revision, r.status, r.publish_at, r.created_at
    from public.lc_published_case_releases r where r.draft_id = p_draft_id
    order by r.created_at desc limit 50;
end;
$$;

revoke all on function public.lc_admin_case_draft_publish(uuid, integer, timestamptz) from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_archive_release(uuid, integer) from public, anon, authenticated;
revoke all on function public.lc_admin_case_publication_cancel(uuid) from public, anon, authenticated;
revoke all on function public.lc_admin_case_publication_list(uuid) from public, anon, authenticated;
grant execute on function public.lc_admin_case_draft_publish(uuid, integer, timestamptz) to authenticated;
grant execute on function public.lc_admin_case_draft_archive_release(uuid, integer) to authenticated;
grant execute on function public.lc_admin_case_publication_cancel(uuid) to authenticated;
grant execute on function public.lc_admin_case_publication_list(uuid) to authenticated;
