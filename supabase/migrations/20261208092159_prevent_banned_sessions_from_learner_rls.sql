-- Close access to account-owned learner records as soon as an Auth ban is active.
-- Supabase bans stop new sign-ins and refreshes, but existing JWTs remain valid
-- until expiry, so every learner RLS policy must also reject banned accounts.
-- Rollback: restore the original function body from
-- 20261201152455_v1_progress_require_active_session.sql.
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
      and (learner.banned_until is null or learner.banned_until <= statement_timestamp())
  );
$$;

revoke execute on function legal_case_private.has_active_learner_session()
  from public, anon, authenticated;
grant execute on function legal_case_private.has_active_learner_session()
  to authenticated;
