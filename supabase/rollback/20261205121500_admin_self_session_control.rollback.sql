-- Remove the protected session-control audit entry point. Keep recorded events
-- and the expanded audit action constraint so rollback never loses history.
drop function if exists public.lc_admin_session_control_audit(text);
