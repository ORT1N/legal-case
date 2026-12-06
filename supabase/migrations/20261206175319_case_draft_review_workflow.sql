-- Private, revision-pinned expert review. Approval never publishes the public case catalog.
create table lc_admin.case_draft_reviews (
  draft_id uuid not null,
  revision integer not null check (revision > 0),
  status text not null check (status in ('pending', 'approved', 'changes_requested')),
  submitted_by uuid not null,
  submitted_at timestamptz not null default clock_timestamp(),
  reviewer_id uuid,
  reviewed_at timestamptz,
  review_note text,
  primary key (draft_id, revision),
  foreign key (draft_id, revision)
    references lc_admin.case_draft_revisions(draft_id, revision),
  check (
    (status = 'pending' and reviewer_id is null and reviewed_at is null and review_note is null)
    or (status <> 'pending' and reviewer_id is not null and reviewed_at is not null)
  ),
  check (status <> 'changes_requested' or (length(btrim(review_note)) between 10 and 1000)),
  check (review_note is null or (
    length(review_note) <= 1000
    and review_note !~ '(^|[^0-9])[0-9]([[:space:]-]*[0-9]){11}([^0-9]|$)'
  ))
);

create index case_draft_reviews_pending_idx
  on lc_admin.case_draft_reviews(submitted_at desc)
  where status = 'pending';

alter table lc_admin.case_draft_reviews enable row level security;
revoke all on lc_admin.case_draft_reviews from public, anon, authenticated;

alter table lc_admin.audit_events drop constraint audit_events_action_check;
alter table lc_admin.audit_events add constraint audit_events_action_check check (action in (
  'translation.draft_saved', 'session.others_revoke_requested',
  'support.ticket_created', 'support.requester_replied', 'support.requester_closed',
  'support.ticket_deleted', 'support.agent_replied', 'support.status_changed',
  'case.draft_saved', 'case.draft_archived', 'case.review_submitted',
  'case.review_approved', 'case.review_changes_requested'
));

create or replace function lc_admin.require_case_draft_review_access()
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_access();
begin
  return v_actor;
end;
$$;
revoke all on function lc_admin.require_case_draft_review_access() from public, anon, authenticated;

create function public.lc_admin_case_draft_review_capabilities()
returns table(can_submit boolean, can_review boolean)
language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_review_access();
begin
  return query
    select
      exists (
        select 1 from lc_admin.grants g where g.account_id = v_actor
          and g.module_slug = 'case-management'
          and g.role_name in ('owner', 'content-admin', 'education-admin')
          and g.expires_at > now()
      ),
      exists (
        select 1 from lc_admin.grants g where g.account_id = v_actor
          and g.module_slug = 'case-management'
          and g.role_name in ('owner', 'legal-expert')
          and g.expires_at > now()
      );
end;
$$;

create function public.lc_admin_case_draft_review_list(p_draft_id uuid)
returns table(
  revision integer, status text, submitted_at timestamptz,
  reviewed_at timestamptz, review_note text, is_latest boolean,
  can_current_user_review boolean
)
language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_review_access();
begin
  return query
    select r.revision, r.status, r.submitted_at, r.reviewed_at, r.review_note,
      r.revision = (select max(d.revision) from lc_admin.case_draft_revisions d where d.draft_id = r.draft_id),
      r.status = 'pending'
        and r.submitted_by <> v_actor
        and d.author_id <> v_actor
        and exists (
          select 1 from lc_admin.grants g where g.account_id = v_actor
            and g.module_slug = 'case-management'
            and g.role_name in ('owner', 'legal-expert')
            and g.expires_at > now()
        )
        and r.revision = (select max(latest.revision) from lc_admin.case_draft_revisions latest where latest.draft_id = r.draft_id)
    from lc_admin.case_draft_reviews r
    join lc_admin.case_draft_revisions d on d.draft_id = r.draft_id and d.revision = r.revision
    where r.draft_id = p_draft_id
    order by r.revision desc
    limit 50;
end;
$$;

create function public.lc_admin_case_draft_review_submit(p_draft_id uuid, p_revision integer)
returns table(draft_id uuid, revision integer, status text)
language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := lc_admin.require_case_draft_review_access();
  v_latest integer;
  v_state text;
begin
  if not exists (
    select 1 from lc_admin.grants g where g.account_id = v_actor
      and g.module_slug = 'case-management'
      and g.role_name in ('owner', 'content-admin', 'education-admin')
      and g.expires_at > now()
  ) then raise insufficient_privilege; end if;
  perform pg_advisory_xact_lock(hashtextextended('case-draft:' || p_draft_id::text, 0));
  select max(r.revision) into v_latest from lc_admin.case_draft_revisions r where r.draft_id = p_draft_id;
  select r.state into v_state from lc_admin.case_draft_revisions r
    where r.draft_id = p_draft_id and r.revision = p_revision;
  if p_revision is null or p_revision <> v_latest or v_state is distinct from 'draft' then
    raise exception 'Only the latest active draft revision can be submitted' using errcode = '40001';
  end if;
  insert into lc_admin.case_draft_reviews(draft_id, revision, status, submitted_by)
    values (p_draft_id, p_revision, 'pending', v_actor);
  insert into lc_admin.audit_events(actor_id, action, resource_key, locale, revision)
    values (v_actor, 'case.review_submitted', 'case.' || p_draft_id::text, 'ru', p_revision);
  return query select p_draft_id, p_revision, 'pending'::text;
end;
$$;

create function public.lc_admin_case_draft_review_decide(
  p_draft_id uuid, p_revision integer, p_decision text, p_review_note text default null
)
returns table(draft_id uuid, revision integer, status text)
language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := lc_admin.require_case_draft_review_access();
  v_review lc_admin.case_draft_reviews%rowtype;
  v_author uuid;
  v_latest integer;
begin
  if p_decision not in ('approved', 'changes_requested')
    or (p_review_note is not null and (
      length(p_review_note) > 1000
      or p_review_note ~ '(^|[^0-9])[0-9]([[:space:]-]*[0-9]){11}([^0-9]|$)'
    ))
    or (p_decision = 'changes_requested' and (p_review_note is null or length(btrim(p_review_note)) not between 10 and 1000))
    or (p_decision = 'approved' and p_review_note is not null and length(btrim(p_review_note)) = 0)
  then raise invalid_parameter_value using message = 'Invalid review decision'; end if;
  if not exists (
    select 1 from lc_admin.grants g where g.account_id = v_actor
      and g.module_slug = 'case-management'
      and g.role_name in ('owner', 'legal-expert')
      and g.expires_at > now()
  ) then raise insufficient_privilege; end if;

  perform pg_advisory_xact_lock(hashtextextended('case-draft:' || p_draft_id::text, 0));
  select r.* into v_review from lc_admin.case_draft_reviews r
    where r.draft_id = p_draft_id and r.revision = p_revision for update;
  if not found or v_review.status <> 'pending' then
    raise invalid_parameter_value using message = 'Review is not pending';
  end if;
  select d.author_id into v_author from lc_admin.case_draft_revisions d
    where d.draft_id = p_draft_id and d.revision = p_revision;
  select max(d.revision) into v_latest from lc_admin.case_draft_revisions d where d.draft_id = p_draft_id;
  if v_actor = v_review.submitted_by or v_actor = v_author then
    raise insufficient_privilege using message = 'A draft submitter or author cannot review their own revision';
  end if;
  if v_latest is distinct from p_revision then
    raise exception 'Only the latest draft revision can be reviewed' using errcode = '40001';
  end if;

  update lc_admin.case_draft_reviews r set status = p_decision,
    reviewer_id = v_actor, reviewed_at = clock_timestamp(), review_note = p_review_note
    where r.draft_id = p_draft_id and r.revision = p_revision and r.status = 'pending';
  insert into lc_admin.audit_events(actor_id, action, resource_key, locale, revision)
    values (v_actor,
      case when p_decision = 'approved' then 'case.review_approved' else 'case.review_changes_requested' end,
      'case.' || p_draft_id::text, 'ru', p_revision);
  return query select p_draft_id, p_revision, p_decision;
end;
$$;

revoke all on function public.lc_admin_case_draft_review_capabilities() from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_review_list(uuid) from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_review_submit(uuid, integer) from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_review_decide(uuid, integer, text, text) from public, anon, authenticated;
grant execute on function public.lc_admin_case_draft_review_capabilities() to authenticated;
grant execute on function public.lc_admin_case_draft_review_list(uuid) to authenticated;
grant execute on function public.lc_admin_case_draft_review_submit(uuid, integer) to authenticated;
grant execute on function public.lc_admin_case_draft_review_decide(uuid, integer, text, text) to authenticated;
