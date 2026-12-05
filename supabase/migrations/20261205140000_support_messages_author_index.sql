-- Index the auth.users foreign-key column used by account-deletion cleanup.
create index support_messages_author_id_idx on lc_admin.support_messages(author_id);
