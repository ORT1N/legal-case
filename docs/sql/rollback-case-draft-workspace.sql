-- Safe feature rollback: revoke every client RPC but retain drafts, revisions,
-- the private table, and accepted audit history. This avoids losing authored work.
revoke all on function public.lc_admin_case_draft_list() from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_history(uuid) from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_save(uuid, integer, text, jsonb) from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_archive(uuid, integer) from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_restore(uuid, integer, integer) from public, anon, authenticated;
revoke all on lc_admin.case_draft_revisions from public, anon, authenticated;

-- Do not drop case.draft_saved / case.draft_archived from the audit constraint:
-- audit rows may already exist and must remain valid after the UI is rolled back.
