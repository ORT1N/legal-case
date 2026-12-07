-- PRODUCTION ONLY. This restores the pre-migration broad grant, including
-- TRUNCATE, which bypasses RLS. Do not run for a normal application rollback.
-- Set this transaction-local flag only after deciding the temporary risk is
-- necessary: SET LOCAL legal_case.allow_unsafe_learning_grants_rollback = 'true';
do $$
begin
  if current_setting('legal_case.allow_unsafe_learning_grants_rollback', true) is distinct from 'true' then
    raise exception 'Rollback stopped: explicitly enable legal_case.allow_unsafe_learning_grants_rollback only after reviewing the TRUNCATE risk';
  end if;
  execute 'grant all privileges on table public.v1_learning_position to authenticated';
end
$$;
