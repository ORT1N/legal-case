-- Two-person admin access changes. All browser-facing mutations pass through
-- MFA/session-checked RPCs; direct table access remains unavailable.
create table lc_admin.access_requests (
  id uuid primary key default gen_random_uuid(),
  target_account_id uuid not null,
  role_name text not null check (role_name in (
    'owner', 'super-admin', 'system-admin', 'security-admin', 'content-admin',
    'education-admin', 'legal-expert', 'ai-admin', 'moderator', 'support-admin',
    'analyst', 'auditor'
  )),
  module_slug text not null references lc_admin.modules(slug),
  action text not null check (action in ('grant', 'revoke')),
  expires_at timestamptz,
  reason_code text not null check (reason_code in (
    'role_delegation', 'temporary_access', 'role_change'
  )),
  identity_confirmed_by_admin boolean not null check (identity_confirmed_by_admin),
  requested_by uuid not null,
  requested_at timestamptz not null default clock_timestamp(),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'cancelled')),
  decided_by uuid,
  decided_at timestamptz,
  constraint access_request_expiry_matches_action check (
    (action = 'grant' and expires_at is not null and expires_at > requested_at)
    or (action = 'revoke' and expires_at is null)
  ),
  constraint access_request_decision_fields_match_status check (
    (status = 'pending' and decided_by is null and decided_at is null)
    or (status <> 'pending' and decided_by is not null and decided_at is not null)
  )
);

create unique index access_requests_one_pending_change
  on lc_admin.access_requests(target_account_id, role_name, module_slug, action)
  where status = 'pending';
create index access_requests_recent_by_status
  on lc_admin.access_requests(status, requested_at desc);

create table lc_admin.access_events (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default clock_timestamp(),
  actor_id uuid not null,
  target_account_id uuid not null,
  request_id uuid not null references lc_admin.access_requests(id),
  event text not null check (event in (
    'access.requested', 'access.approved', 'access.rejected',
    'access.cancelled', 'access.granted', 'access.revoked'
  )),
  role_name text not null,
  module_slug text not null,
  expires_at timestamptz,
  reason_code text not null
);

alter table lc_admin.access_requests enable row level security;
alter table lc_admin.access_events enable row level security;
revoke all on lc_admin.access_requests, lc_admin.access_events from public, anon, authenticated;
revoke all on sequence lc_admin.access_events_id_seq from public, anon, authenticated;

create function public.lc_role_access_grants()
returns table (
  target_account_id uuid,
  role_name text,
  module_slug text,
  expires_at timestamptz,
  is_active boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = auth.uid() and (u.banned_until is null or u.banned_until <= now())
    )
    or not exists (
      select 1 from lc_admin.grants g
      where g.account_id = auth.uid() and g.role_name = 'owner'
        and g.module_slug = 'role-management' and g.expires_at > now()
    ) then
    raise insufficient_privilege;
  end if;

  return query
    select g.account_id, g.role_name, g.module_slug, g.expires_at, g.expires_at > now()
    from lc_admin.grants g
    order by g.account_id, g.role_name, g.module_slug
    limit 500;
end;
$$;

create function public.lc_role_access_requests(p_limit integer default 50)
returns table (
  request_id uuid,
  target_account_id uuid,
  role_name text,
  module_slug text,
  action text,
  expires_at timestamptz,
  reason_code text,
  requested_by uuid,
  requested_at timestamptz,
  status text,
  decided_by uuid,
  decided_at timestamptz,
  can_approve boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  actor_id uuid := auth.uid();
  can_manage boolean;
  can_approve boolean;
begin
  if actor_id is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = actor_id and (u.banned_until is null or u.banned_until <= now())
    ) then
    raise insufficient_privilege;
  end if;

  select exists (
    select 1 from lc_admin.grants g
    where g.account_id = actor_id and g.module_slug = 'role-management'
      and g.role_name in ('owner', 'super-admin', 'security-admin') and g.expires_at > now()
  ) into can_manage;
  select exists (
    select 1 from lc_admin.grants g
    where g.account_id = actor_id and g.role_name = 'owner'
      and g.module_slug = 'role-management' and g.expires_at > now()
  ) into can_approve;
  if not can_manage then raise insufficient_privilege; end if;

  return query
    select r.id, r.target_account_id, r.role_name, r.module_slug, r.action,
      r.expires_at, r.reason_code, r.requested_by, r.requested_at, r.status,
      r.decided_by, r.decided_at, can_approve
    from lc_admin.access_requests r
    where r.requested_by = actor_id or (can_manage and r.status = 'pending')
      or (exists (
        select 1 from lc_admin.grants owner_grant
        where owner_grant.account_id = actor_id and owner_grant.role_name = 'owner'
          and owner_grant.module_slug = 'role-management' and owner_grant.expires_at > now()
      ) and r.status <> 'pending')
    order by r.requested_at desc
    limit greatest(1, least(coalesce(p_limit, 50), 100));
end;
$$;

create function public.lc_role_access_submit(
  p_target_account_id uuid,
  p_action text,
  p_role_name text,
  p_module_slug text,
  p_expires_at timestamptz,
  p_reason_code text,
  p_identity_confirmed_by_admin boolean
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := auth.uid();
  request_id uuid;
begin
  if actor_id is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = actor_id and (u.banned_until is null or u.banned_until <= now())
    )
    or not exists (
      select 1 from lc_admin.grants g
      where g.account_id = actor_id and g.module_slug = 'role-management'
        and g.role_name in ('owner', 'super-admin', 'security-admin') and g.expires_at > now()
    ) then
    raise insufficient_privilege;
  end if;

  if p_target_account_id is null or p_target_account_id = actor_id
    or p_action is null or p_action not in ('grant', 'revoke')
    or p_role_name is null or p_role_name not in (
      'owner', 'super-admin', 'system-admin', 'security-admin', 'content-admin',
      'education-admin', 'legal-expert', 'ai-admin', 'moderator', 'support-admin',
      'analyst', 'auditor'
    )
    or p_reason_code is null or p_reason_code not in ('role_delegation', 'temporary_access', 'role_change')
    or p_identity_confirmed_by_admin is distinct from true
    or (p_action = 'grant' and (p_expires_at is null or p_expires_at <= now()))
    or (p_action = 'revoke' and p_expires_at is not null)
    or not exists (select 1 from lc_admin.modules m where m.slug = p_module_slug)
    or not exists (
      select 1 from lc_admin.grants g
      where g.account_id = actor_id and g.module_slug = p_module_slug
        and g.role_name in ('owner', 'super-admin', 'security-admin') and g.expires_at > now()
    )
    or not exists (
      select 1 from auth.users target_user
      where target_user.id = p_target_account_id
        and (target_user.banned_until is null or target_user.banned_until <= now())
    ) then
    raise invalid_parameter_value using message = 'Invalid account or access request';
  end if;

  if p_action = 'revoke' and not exists (
    select 1 from lc_admin.grants g
    where g.account_id = p_target_account_id and g.role_name = p_role_name
      and g.module_slug = p_module_slug and g.expires_at > now()
  ) then
    raise invalid_parameter_value using message = 'No matching active permission';
  end if;

  insert into lc_admin.access_requests(
    target_account_id, role_name, module_slug, action, expires_at,
    reason_code, identity_confirmed_by_admin, requested_by
  ) values (
    p_target_account_id, p_role_name, p_module_slug, p_action, p_expires_at,
    p_reason_code, p_identity_confirmed_by_admin, actor_id
  ) returning id into request_id;

  insert into lc_admin.access_events(
    actor_id, target_account_id, request_id, event, role_name, module_slug, expires_at, reason_code
  ) values (
    actor_id, p_target_account_id, request_id, 'access.requested', p_role_name,
    p_module_slug, p_expires_at, p_reason_code
  );
  return request_id;
end;
$$;

create function public.lc_role_access_decide(p_request_id uuid, p_approve boolean)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := auth.uid();
  request_row lc_admin.access_requests%rowtype;
begin
  if actor_id is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = actor_id and (u.banned_until is null or u.banned_until <= now())
    )
    or not exists (
      select 1 from lc_admin.grants g
      where g.account_id = actor_id and g.role_name = 'owner'
        and g.module_slug = 'role-management' and g.expires_at > now()
    ) then
    raise insufficient_privilege;
  end if;

  select * into request_row
  from lc_admin.access_requests r
  where r.id = p_request_id and r.status = 'pending'
  for update;
  if not found or request_row.requested_by = actor_id or request_row.target_account_id = actor_id then
    raise invalid_parameter_value using message = 'Request cannot be reviewed by this account';
  end if;

  if p_approve then
    if not exists (
      select 1 from auth.users u
      where u.id = request_row.target_account_id and (u.banned_until is null or u.banned_until <= now())
    ) then
      raise invalid_parameter_value using message = 'Target account is unavailable';
    end if;

    if request_row.action = 'grant' then
      insert into lc_admin.grants(account_id, role_name, module_slug, expires_at)
      values (request_row.target_account_id, request_row.role_name, request_row.module_slug, request_row.expires_at)
      on conflict (account_id, role_name, module_slug)
      do update set expires_at = excluded.expires_at;
    else
      if request_row.role_name = 'owner' and request_row.module_slug = 'role-management'
        -- Serialize final-owner revocations so concurrent approvals cannot
        -- each observe the other owner and remove both grants.
        then perform pg_advisory_xact_lock(704202612, 1);
      end if;
      if request_row.role_name = 'owner' and request_row.module_slug = 'role-management'
        and not exists (
          select 1 from lc_admin.grants g
          where g.account_id <> request_row.target_account_id and g.role_name = 'owner'
            and g.module_slug = 'role-management' and g.expires_at > now()
        ) then
        raise insufficient_privilege using message = 'Cannot revoke the final owner access';
      end if;
      delete from lc_admin.grants g
      where g.account_id = request_row.target_account_id
        and g.role_name = request_row.role_name and g.module_slug = request_row.module_slug;
      if not found then raise invalid_parameter_value using message = 'Permission no longer exists'; end if;
    end if;

    insert into lc_admin.access_events(
      actor_id, target_account_id, request_id, event, role_name, module_slug, expires_at, reason_code
    ) values (
      actor_id, request_row.target_account_id, request_row.id,
      case when request_row.action = 'grant' then 'access.granted' else 'access.revoked' end,
      request_row.role_name, request_row.module_slug,
      case when request_row.action = 'grant' then request_row.expires_at else null end,
      request_row.reason_code
    );
  end if;

  update lc_admin.access_requests r
  set status = case when p_approve then 'approved' else 'rejected' end,
      decided_by = actor_id, decided_at = clock_timestamp()
  where r.id = request_row.id;

  insert into lc_admin.access_events(
    actor_id, target_account_id, request_id, event, role_name, module_slug, expires_at, reason_code
  ) values (
    actor_id, request_row.target_account_id, request_row.id,
    case when p_approve then 'access.approved' else 'access.rejected' end,
    request_row.role_name, request_row.module_slug, request_row.expires_at, request_row.reason_code
  );
  return true;
end;
$$;

create function public.lc_role_access_cancel(p_request_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid := auth.uid();
  request_row lc_admin.access_requests%rowtype;
begin
  if actor_id is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = actor_id and (u.banned_until is null or u.banned_until <= now())
    ) then
    raise insufficient_privilege;
  end if;

  select * into request_row from lc_admin.access_requests r
  where r.id = p_request_id and r.status = 'pending' and r.requested_by = actor_id
  for update;
  if not found then raise invalid_parameter_value using message = 'Pending request not found'; end if;

  update lc_admin.access_requests r
  set status = 'cancelled', decided_by = actor_id, decided_at = clock_timestamp()
  where r.id = request_row.id;
  insert into lc_admin.access_events(
    actor_id, target_account_id, request_id, event, role_name, module_slug, expires_at, reason_code
  ) values (
    actor_id, request_row.target_account_id, request_row.id, 'access.cancelled',
    request_row.role_name, request_row.module_slug, request_row.expires_at, request_row.reason_code
  );
  return true;
end;
$$;

create function public.lc_role_access_audit(p_limit integer default 50)
returns table (
  event_id text,
  occurred_at timestamptz,
  actor_id uuid,
  target_account_id uuid,
  request_id uuid,
  event text,
  role_name text,
  module_slug text,
  expires_at timestamptz,
  reason_code text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  actor_id_current uuid := auth.uid();
begin
  if actor_id_current is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = actor_id_current and (u.banned_until is null or u.banned_until <= now())
    )
    or not exists (
      select 1 from lc_admin.grants g
      where g.account_id = actor_id_current and g.role_name = 'owner'
        and g.module_slug = 'role-management' and g.expires_at > now()
    ) then
    raise insufficient_privilege;
  end if;

  return query
    select e.id::text, e.occurred_at, e.actor_id, e.target_account_id, e.request_id,
      e.event, e.role_name, e.module_slug, e.expires_at, e.reason_code
    from lc_admin.access_events e
    order by e.id desc
    limit greatest(1, least(coalesce(p_limit, 50), 100));
end;
$$;

revoke all on function public.lc_role_access_grants() from public, anon;
revoke all on function public.lc_role_access_requests(integer) from public, anon;
revoke all on function public.lc_role_access_submit(uuid, text, text, text, timestamptz, text, boolean) from public, anon;
revoke all on function public.lc_role_access_decide(uuid, boolean) from public, anon;
revoke all on function public.lc_role_access_cancel(uuid) from public, anon;
revoke all on function public.lc_role_access_audit(integer) from public, anon;
grant execute on function public.lc_role_access_grants() to authenticated;
grant execute on function public.lc_role_access_requests(integer) to authenticated;
grant execute on function public.lc_role_access_submit(uuid, text, text, text, timestamptz, text, boolean) to authenticated;
grant execute on function public.lc_role_access_decide(uuid, boolean) to authenticated;
grant execute on function public.lc_role_access_cancel(uuid) to authenticated;
grant execute on function public.lc_role_access_audit(integer) to authenticated;
