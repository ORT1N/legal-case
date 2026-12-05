-- Allow an administrator to revoke their own other refresh-token sessions.
-- The current sign-in is retained; this does not expose session data or tokens.
alter table lc_admin.audit_events
  drop constraint audit_events_action_check;
alter table lc_admin.audit_events
  add constraint audit_events_action_check
  check (action in ('translation.draft_saved', 'session.others_revoke_requested'));

create or replace function public.lc_admin_session_control_audit(p_locale text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid := auth.uid();
begin
  if v_actor is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = v_actor and (u.banned_until is null or u.banned_until <= now())
    )
    or not exists (
      select 1 from public.lc_my_admin_modules() m where m.slug = 'session-control'
    ) then
    raise insufficient_privilege;
  end if;

  if p_locale not in ('kk', 'ru', 'en') then
    raise invalid_parameter_value using message = 'Invalid locale';
  end if;

  insert into lc_admin.audit_events(actor_id, action, resource_key, locale, revision)
  values (v_actor, 'session.others_revoke_requested', 'self', p_locale, 1);
end;
$$;

revoke all on function public.lc_admin_session_control_audit(text) from public, anon;
grant execute on function public.lc_admin_session_control_audit(text) to authenticated;
