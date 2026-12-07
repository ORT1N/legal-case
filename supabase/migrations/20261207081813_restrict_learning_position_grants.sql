-- Browser learners need only the owner-scoped read/write operations used by
-- the client. RLS remains enabled and continues to enforce row ownership.
-- Revoke table-wide privileges because TRUNCATE and REFERENCES bypass RLS.
revoke all on table public.v1_learning_position from public, anon, authenticated;
grant select, insert, update on table public.v1_learning_position to authenticated;
