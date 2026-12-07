-- STAGING ONLY. STAGING already had this least-privilege grant set before
-- the migration; keep it unchanged when reverting application code.
revoke all on table public.v1_learning_position from public, anon, authenticated;
grant select, insert, update on table public.v1_learning_position to authenticated;
