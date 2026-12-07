-- RLS and explicit owner policies still govern row access. Authenticated
-- learners require SELECT/INSERT/DELETE; table-wide UPDATE/REFERENCES/TRUNCATE
-- and trigger privileges are not required by the client.
revoke all on table public.v1_academy_exam_result from public, anon, authenticated;
grant select, insert, delete on table public.v1_academy_exam_result to authenticated;
