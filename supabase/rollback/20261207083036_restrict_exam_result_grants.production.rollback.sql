-- PRODUCTION ONLY. Emergency restoration of the pre-migration ACL reintroduces
-- TRUNCATE, which bypasses RLS. Do not run for a normal application rollback.
-- Requires explicit opt-in in this transaction:
-- SET LOCAL legal_case.allow_unsafe_exam_grants_rollback = 'true';
do $$
begin
  if current_setting('legal_case.allow_unsafe_exam_grants_rollback', true) is distinct from 'true' then
    raise exception 'Rollback stopped: review the TRUNCATE risk and explicitly enable legal_case.allow_unsafe_exam_grants_rollback';
  end if;
  execute 'grant all privileges on table public.v1_academy_exam_result to authenticated';
end
$$;
