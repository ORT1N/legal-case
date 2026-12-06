-- Safe code rollback: apply only after rolling the client back to a version that does not call these RPCs.
-- Review records and audit events stay in place so reviewer decisions are preserved.
revoke all on function public.lc_admin_case_draft_review_capabilities() from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_review_list(uuid) from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_review_submit(uuid, integer) from public, anon, authenticated;
revoke all on function public.lc_admin_case_draft_review_decide(uuid, integer, text, text) from public, anon, authenticated;
revoke all on lc_admin.case_draft_reviews from public, anon, authenticated;

-- Do not drop the private review table or remove case.review_* audit actions:
-- accepted decisions and their history must remain recoverable after code rollback.
