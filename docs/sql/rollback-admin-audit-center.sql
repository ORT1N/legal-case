-- Disable audit logging and the public API without deleting retained audit records.
drop trigger if exists translation_revision_audit_insert on lc_admin.translation_revisions;
drop function if exists public.lc_admin_audit_history(integer, text);
drop function if exists lc_admin.record_translation_revision_event();

-- lc_admin.audit_events remains RLS-enabled, has no policies, and grants no API access.
-- Keep its rows so rolling back the UI or trigger does not erase the audit history.
