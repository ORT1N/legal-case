-- Non-destructive application rollback: prevent further Data API access while
-- keeping learner answers intact. Do not drop the table unless its data has
-- been separately exported and the owner explicitly approves deletion.
revoke all on public.v1_case_progress from public, anon, authenticated;
