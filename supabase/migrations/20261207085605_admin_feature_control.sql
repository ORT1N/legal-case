-- Persisted, server-enforced module availability. Existing modules remain enabled
-- by default; user grants are archived and restored exactly when a module is paused.
alter table lc_admin.modules
  add column is_enabled boolean not null default true;

create table lc_admin.module_grant_snapshots (
  module_slug text not null references lc_admin.modules(slug),
  account_id uuid not null references auth.users(id) on delete cascade,
  role_name text not null check (role_name in (
    'owner', 'super-admin', 'system-admin', 'security-admin', 'content-admin',
    'education-admin', 'legal-expert', 'ai-admin', 'moderator', 'support-admin', 'analyst', 'auditor'
  )),
  expires_at timestamptz not null,
  archived_at timestamptz not null default clock_timestamp(),
  primary key (module_slug, account_id, role_name)
);
create index module_grant_snapshots_module_expiry_idx
  on lc_admin.module_grant_snapshots(module_slug, expires_at);
alter table lc_admin.module_grant_snapshots enable row level security;
revoke all on lc_admin.module_grant_snapshots from public, anon, authenticated;

create table lc_admin.module_availability_events (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default clock_timestamp(),
  actor_id uuid not null,
  module_slug text not null,
  enabled boolean not null,
  affected_grants integer not null check (affected_grants >= 0)
);
create index module_availability_events_recent_idx
  on lc_admin.module_availability_events(id desc);
alter table lc_admin.module_availability_events enable row level security;
revoke all on lc_admin.module_availability_events from public, anon, authenticated;
revoke all on sequence lc_admin.module_availability_events_id_seq from public, anon, authenticated;

-- All public feature-control RPCs call this private authorization guard.
create function legal_case_private.can_manage_module_availability()
returns boolean
language sql stable
set search_path = ''
as $$
  select auth.uid() is not null
    and auth.jwt()->>'aal' = 'aal2'
    and legal_case_private.has_active_learner_session()
    and exists (
      select 1 from auth.users u
      where u.id = auth.uid() and (u.banned_until is null or u.banned_until <= now())
    )
    and exists (
      select 1 from lc_admin.grants g
      where g.account_id = auth.uid() and g.role_name = 'owner'
        and g.module_slug = 'feature-control' and g.expires_at > now()
    )
$$;
revoke all on function legal_case_private.can_manage_module_availability() from public, anon, authenticated;

create function public.lc_admin_feature_module_states()
returns table (
  slug text,
  title text,
  is_enabled boolean,
  active_grants bigint,
  archived_grants bigint
)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not legal_case_private.can_manage_module_availability() then
    raise insufficient_privilege;
  end if;

  return query
    select m.slug, m.title, m.is_enabled,
      (select count(*) from lc_admin.grants g
        where g.module_slug = m.slug and g.expires_at > now()),
      (select count(*) from lc_admin.module_grant_snapshots s
        where s.module_slug = m.slug)
    from lc_admin.modules m
    order by m.title;
end;
$$;

create function public.lc_admin_feature_module_events(p_limit integer default 20)
returns table (
  module_slug text,
  enabled boolean,
  affected_grants integer,
  occurred_at timestamptz
)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not legal_case_private.can_manage_module_availability() then
    raise insufficient_privilege;
  end if;

  return query
    select e.module_slug, e.enabled, e.affected_grants, e.occurred_at
    from lc_admin.module_availability_events e
    order by e.id desc
    limit greatest(1, least(coalesce(p_limit, 20), 50));
end;
$$;

create function public.lc_admin_set_feature_module(p_module_slug text, p_enabled boolean)
returns table (slug text, is_enabled boolean, affected_grants integer)
language plpgsql security definer set search_path = ''
as $$
declare
  current_enabled boolean;
  affected integer := 0;
begin
  if not legal_case_private.can_manage_module_availability() then
    raise insufficient_privilege;
  end if;
  if p_module_slug is null or p_module_slug !~ '^[a-z][a-z0-9-]{0,79}$' or p_enabled is null then
    raise invalid_parameter_value using message = 'Invalid module state';
  end if;
  if p_module_slug in ('admin-dashboard', 'feature-control') and not p_enabled then
    raise insufficient_privilege using message = 'Core administration modules cannot be disabled';
  end if;

  select m.is_enabled into current_enabled
  from lc_admin.modules m
  where m.slug = p_module_slug
  for update;
  if not found then
    raise invalid_parameter_value using message = 'Unknown module';
  end if;
  if current_enabled = p_enabled then
    return query select p_module_slug, current_enabled, 0;
    return;
  end if;

  if p_enabled then
    update lc_admin.modules m set is_enabled = true where m.slug = p_module_slug;
    insert into lc_admin.grants(account_id, role_name, module_slug, expires_at)
      select s.account_id, s.role_name, s.module_slug, s.expires_at
      from lc_admin.module_grant_snapshots s
      where s.module_slug = p_module_slug;
    get diagnostics affected = row_count;
    delete from lc_admin.module_grant_snapshots s where s.module_slug = p_module_slug;
  else
    update lc_admin.modules m set is_enabled = false where m.slug = p_module_slug;
    insert into lc_admin.module_grant_snapshots(module_slug, account_id, role_name, expires_at)
      select g.module_slug, g.account_id, g.role_name, g.expires_at
      from lc_admin.grants g
      where g.module_slug = p_module_slug;
    get diagnostics affected = row_count;
    delete from lc_admin.grants g where g.module_slug = p_module_slug;
  end if;

  insert into lc_admin.module_availability_events(actor_id, module_slug, enabled, affected_grants)
  values (auth.uid(), p_module_slug, p_enabled, affected);
  return query select p_module_slug, p_enabled, affected;
end;
$$;

-- Guard grant creation and edits as a final server-side barrier. This also covers
-- existing access-management RPCs that query the grant table directly.
create function lc_admin.guard_module_grant_availability()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  module_is_enabled boolean;
begin
  select m.is_enabled into module_is_enabled
  from lc_admin.modules m
  where m.slug = new.module_slug
  for share;
  if module_is_enabled is distinct from true then
    raise insufficient_privilege using message = 'Administrative module is disabled';
  end if;
  return new;
end;
$$;
revoke all on function lc_admin.guard_module_grant_availability() from public, anon, authenticated;
create trigger admin_grant_requires_enabled_module
before insert or update on lc_admin.grants
for each row execute function lc_admin.guard_module_grant_availability();

-- Module listings and direct grant-based RPCs now agree: disabled-module grants
-- are moved out of the active grant table until the owner restores the module.
create or replace function public.lc_my_admin_modules()
returns table (slug text, title text)
language sql stable security definer set search_path = ''
as $$
  select distinct m.slug, m.title
  from lc_admin.modules m join lc_admin.grants g on g.module_slug = m.slug
  where m.is_enabled
    and g.account_id = auth.uid() and g.expires_at > now()
    and auth.jwt()->>'aal' = 'aal2'
    and legal_case_private.has_active_learner_session()
    and exists (select 1 from auth.users u where u.id = g.account_id
      and (u.banned_until is null or u.banned_until <= now()))
  order by m.title
$$;

revoke all on function public.lc_admin_feature_module_states() from public, anon;
revoke all on function public.lc_admin_feature_module_events(integer) from public, anon;
revoke all on function public.lc_admin_set_feature_module(text, boolean) from public, anon;
grant execute on function public.lc_admin_feature_module_states() to authenticated;
grant execute on function public.lc_admin_feature_module_events(integer) to authenticated;
grant execute on function public.lc_admin_set_feature_module(text, boolean) to authenticated;
