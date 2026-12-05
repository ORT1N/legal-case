-- Remove only this performance index; retain all ticket and message data.
drop index if exists lc_admin.support_messages_author_id_idx;
