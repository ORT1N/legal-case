-- Tighten the pending review note invariant and remove an index unused by the current scoped review query.
alter table lc_admin.case_draft_reviews
  drop constraint if exists case_draft_reviews_changes_note_required;
alter table lc_admin.case_draft_reviews
  add constraint case_draft_reviews_changes_note_required
  check (status <> 'changes_requested' or (review_note is not null and length(btrim(review_note)) between 10 and 1000));

drop index if exists lc_admin.case_draft_reviews_pending_idx;
