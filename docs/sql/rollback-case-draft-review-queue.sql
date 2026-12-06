-- Roll back the review inbox while retaining every draft, review decision, and audit event.
revoke all on function public.lc_admin_case_draft_review_queue() from public, anon, authenticated;
drop index if exists lc_admin.case_draft_reviews_pending_queue_idx;
