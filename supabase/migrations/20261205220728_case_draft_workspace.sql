-- Private, versioned LEGAL CASE authoring drafts. Published catalog records are never updated here.
create table lc_admin.case_draft_revisions (
  draft_id uuid not null,
  revision integer not null check (revision > 0),
  source_case_id text check (source_case_id is null or source_case_id ~ '^[A-Za-z0-9_-]{1,80}$'),
  state text not null check (state in ('draft', 'archived')),
  payload jsonb not null,
  author_id uuid not null,
  created_at timestamptz not null default clock_timestamp(),
  primary key (draft_id, revision),
  check (octet_length(payload::text) between 2 and 30000)
);

create index case_draft_revisions_latest_idx
  on lc_admin.case_draft_revisions(draft_id, revision desc);

alter table lc_admin.case_draft_revisions enable row level security;
revoke all on lc_admin.case_draft_revisions from public, anon, authenticated;

alter table lc_admin.audit_events drop constraint audit_events_action_check;
alter table lc_admin.audit_events add constraint audit_events_action_check check (action in (
  'translation.draft_saved', 'session.others_revoke_requested',
  'support.ticket_created', 'support.requester_replied', 'support.requester_closed',
  'support.ticket_deleted', 'support.agent_replied', 'support.status_changed',
  'case.draft_saved', 'case.draft_archived'
));

create or replace function lc_admin.require_case_draft_access()
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := auth.uid();
begin
  if v_actor is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = v_actor and (u.banned_until is null or u.banned_until <= now())
    )
    or not exists (
      select 1 from public.lc_my_admin_modules() m where m.slug = 'case-management'
    )
    or not exists (
      select 1 from lc_admin.grants g
      where g.account_id = v_actor
        and g.module_slug = 'case-management'
        and g.role_name in ('owner', 'content-admin', 'education-admin', 'legal-expert')
        and g.expires_at > now()
    ) then
    raise insufficient_privilege;
  end if;
  return v_actor;
end;
$$;
revoke all on function lc_admin.require_case_draft_access() from public, anon, authenticated;

create or replace function lc_admin.valid_case_draft_payload(p_payload jsonb)
returns boolean language plpgsql immutable set search_path = '' as $$
declare v_field text; v_locale text; v_item jsonb; v_formats jsonb;
begin
  if jsonb_typeof(p_payload) is distinct from 'object'
    or (p_payload - array['category','law','title','desc','options','formats','correct','explanation']) <> '{}'::jsonb
    or jsonb_typeof(p_payload->'category') is distinct from 'string'
    or coalesce(p_payload->>'category','') !~ '^[a-z][a-z0-9_-]{0,59}$'
    or jsonb_typeof(p_payload->'law') is distinct from 'string'
    or length(p_payload->>'law') > 1000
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
  if exists (
    select 1 from jsonb_array_elements_text(v_formats) f(value)
    where f.value not in ('multiple-choice','guided-analysis','document','branching')
  ) then return false; end if;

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
    if (p_payload->'options') ? v_locale then
      if jsonb_typeof(p_payload->'options'->v_locale) is distinct from 'array'
        or jsonb_array_length(p_payload->'options'->v_locale) <> 4 then return false; end if;
      for v_item in select value from jsonb_array_elements(p_payload->'options'->v_locale) loop
        if jsonb_typeof(v_item) is distinct from 'string' or length(v_item #>> '{}') > 2000 then
          return false;
        end if;
      end loop;
    end if;
  end loop;
  return true;
exception when others then
  return false;
end;
$$;
revoke all on function lc_admin.valid_case_draft_payload(jsonb) from public, anon, authenticated;

create or replace function lc_admin.record_case_draft_event()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into lc_admin.audit_events(actor_id, action, resource_key, locale, revision)
  values (
    new.author_id,
    case when new.state = 'archived' then 'case.draft_archived' else 'case.draft_saved' end,
    'case.' || new.draft_id::text,
    'ru',
    new.revision
  );
  return new;
end;
$$;
revoke all on function lc_admin.record_case_draft_event() from public, anon, authenticated;

create trigger case_draft_revision_audit_insert
after insert on lc_admin.case_draft_revisions
for each row execute function lc_admin.record_case_draft_event();

create or replace function public.lc_admin_case_draft_list()
returns table(draft_id uuid, revision integer, source_case_id text, state text, payload jsonb, author_id uuid, created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform lc_admin.require_case_draft_access();
  return query
    select distinct on (r.draft_id) r.draft_id, r.revision, r.source_case_id, r.state, r.payload, r.author_id, r.created_at
    from lc_admin.case_draft_revisions r
    order by r.draft_id, r.revision desc
    limit 200;
end;
$$;

create or replace function public.lc_admin_case_draft_history(p_draft_id uuid)
returns table(draft_id uuid, revision integer, source_case_id text, state text, payload jsonb, author_id uuid, created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform lc_admin.require_case_draft_access();
  return query
    select r.draft_id, r.revision, r.source_case_id, r.state, r.payload, r.author_id, r.created_at
    from lc_admin.case_draft_revisions r
    where r.draft_id = p_draft_id
    order by r.revision desc
    limit 50;
end;
$$;

create or replace function public.lc_admin_case_draft_save(
  p_draft_id uuid, p_expected_revision integer, p_source_case_id text, p_payload jsonb
)
returns table(draft_id uuid, revision integer, state text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_access();
  v_id uuid := coalesce(p_draft_id, gen_random_uuid());
  v_current integer; v_source text;
begin
  if p_expected_revision is null or p_expected_revision < 0
    or (p_source_case_id is not null and p_source_case_id !~ '^[A-Za-z0-9_-]{1,80}$')
    or not lc_admin.valid_case_draft_payload(p_payload) then
    raise invalid_parameter_value using message = 'Invalid case draft';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('case-draft:' || v_id::text, 0));
  select coalesce(max(r.revision), 0), (array_agg(r.source_case_id order by r.revision desc))[1]
    into v_current, v_source
    from lc_admin.case_draft_revisions r where r.draft_id = v_id;
  if v_current is distinct from p_expected_revision then
    raise exception 'Case draft changed; reload before saving' using errcode = '40001';
  end if;
  if v_current > 0 and p_source_case_id is distinct from v_source then
    raise invalid_parameter_value using message = 'Source case cannot be changed';
  end if;
  insert into lc_admin.case_draft_revisions(draft_id, revision, source_case_id, state, payload, author_id)
    values(v_id, v_current + 1, coalesce(v_source, p_source_case_id), 'draft', p_payload, v_actor);
  return query select v_id, v_current + 1, 'draft'::text;
end;
$$;

create or replace function public.lc_admin_case_draft_archive(p_draft_id uuid, p_expected_revision integer)
returns table(draft_id uuid, revision integer, state text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_access();
  v_current integer; v_source text; v_payload jsonb; v_state text;
begin
  perform pg_advisory_xact_lock(hashtextextended('case-draft:' || p_draft_id::text, 0));
  select r.revision, r.source_case_id, r.payload, r.state
    into v_current, v_source, v_payload, v_state
    from lc_admin.case_draft_revisions r where r.draft_id = p_draft_id
    order by r.revision desc limit 1;
  if v_current is null then raise no_data_found; end if;
  if v_current is distinct from p_expected_revision then
    raise exception 'Case draft changed; reload before archiving' using errcode = '40001';
  end if;
  if v_state = 'archived' then raise check_violation using message = 'Case draft is already archived'; end if;
  insert into lc_admin.case_draft_revisions(draft_id, revision, source_case_id, state, payload, author_id)
    values(p_draft_id, v_current + 1, v_source, 'archived', v_payload, v_actor);
  return query select p_draft_id, v_current + 1, 'archived'::text;
end;
$$;

create or replace function public.lc_admin_case_draft_restore(
  p_draft_id uuid, p_revision integer, p_expected_revision integer
)
returns table(draft_id uuid, revision integer, state text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_access();
  v_current integer; v_source text; v_payload jsonb;
begin
  perform pg_advisory_xact_lock(hashtextextended('case-draft:' || p_draft_id::text, 0));
  select coalesce(max(r.revision), 0) into v_current from lc_admin.case_draft_revisions r where r.draft_id = p_draft_id;
  if v_current = 0 then raise no_data_found; end if;
  if v_current is distinct from p_expected_revision then
    raise exception 'Case draft changed; reload before restoring' using errcode = '40001';
  end if;
  select r.source_case_id, r.payload into v_source, v_payload
    from lc_admin.case_draft_revisions r
    where r.draft_id = p_draft_id and r.revision = p_revision;
  if v_payload is null then raise no_data_found; end if;
  insert into lc_admin.case_draft_revisions(draft_id, revision, source_case_id, state, payload, author_id)
    values(p_draft_id, v_current + 1, v_source, 'draft', v_payload, v_actor);
  return query select p_draft_id, v_current + 1, 'draft'::text;
end;
$$;

revoke all on function public.lc_admin_case_draft_list() from public, anon;
revoke all on function public.lc_admin_case_draft_history(uuid) from public, anon;
revoke all on function public.lc_admin_case_draft_save(uuid, integer, text, jsonb) from public, anon;
revoke all on function public.lc_admin_case_draft_archive(uuid, integer) from public, anon;
revoke all on function public.lc_admin_case_draft_restore(uuid, integer, integer) from public, anon;
grant execute on function public.lc_admin_case_draft_list() to authenticated;
grant execute on function public.lc_admin_case_draft_history(uuid) to authenticated;
grant execute on function public.lc_admin_case_draft_save(uuid, integer, text, jsonb) to authenticated;
grant execute on function public.lc_admin_case_draft_archive(uuid, integer) to authenticated;
grant execute on function public.lc_admin_case_draft_restore(uuid, integer, integer) to authenticated;
