-- Read-only, aggregate account metrics for the protected USER MANAGEMENT module.
-- Rollback: drop function public.lc_admin_user_metrics();
create function public.lc_admin_user_metrics()
returns table (
  total_accounts bigint,
  confirmed_emails bigint,
  unconfirmed_emails bigint,
  active_restrictions bigint,
  registered_last_30_days bigint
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
      where u.id = actor_id_current
        and (u.banned_until is null or u.banned_until <= now())
    )
    or not exists (
      select 1 from lc_admin.grants g
      where g.account_id = actor_id_current
        and g.role_name = 'owner'
        and g.module_slug = 'user-management'
        and g.expires_at > now()
    ) then
    raise insufficient_privilege;
  end if;

  return query
    select count(*)::bigint,
      count(*) filter (where u.email_confirmed_at is not null)::bigint,
      count(*) filter (where u.email_confirmed_at is null)::bigint,
      count(*) filter (where u.banned_until is not null and u.banned_until > now())::bigint,
      count(*) filter (where u.created_at >= now() - interval '30 days')::bigint
    from auth.users u;
end;
$$;

revoke all on function public.lc_admin_user_metrics() from public, anon;
grant execute on function public.lc_admin_user_metrics() to authenticated;
