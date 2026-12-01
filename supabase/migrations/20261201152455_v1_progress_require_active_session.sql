-- LEGAL CASE STAGING. Requires the alpha.18 v1_learning_position table and policies.
create schema legal_case_private;
revoke all on schema legal_case_private from public, anon, authenticated;
grant usage on schema legal_case_private to authenticated;

-- A signed access token can outlive logout. Check the backing session and account
-- on every statement, including direct Data API calls.
create function legal_case_private.has_active_learner_session()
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

alter policy own_read on public.v1_learning_position
  using ((select auth.uid()) = user_id and (select legal_case_private.has_active_learner_session()));

alter policy own_insert on public.v1_learning_position
  with check ((select auth.uid()) = user_id and (select legal_case_private.has_active_learner_session()));

alter policy own_update on public.v1_learning_position
  using ((select auth.uid()) = user_id and (select legal_case_private.has_active_learner_session()))
  with check ((select auth.uid()) = user_id and (select legal_case_private.has_active_learner_session()));
