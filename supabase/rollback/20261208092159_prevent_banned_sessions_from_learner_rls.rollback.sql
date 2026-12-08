-- Restore the prior active-session guard. This rollback is intentionally manual.
create or replace function legal_case_private.has_active_learner_session()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.sessions as session
    join auth.users as learner on learner.id = session.user_id
    where session.id = ((select auth.jwt()) ->> 'session_id')::uuid
      and session.user_id = (select auth.uid())
      and (session.not_after is null or session.not_after > now())
      and learner.email_confirmed_at is not null
      and not learner.is_anonymous
  );
$$;

revoke execute on function legal_case_private.has_active_learner_session()
  from public, anon, authenticated;
grant execute on function legal_case_private.has_active_learner_session()
  to authenticated;
