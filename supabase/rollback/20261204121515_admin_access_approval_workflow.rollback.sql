-- Reversible application rollback: disable the browser APIs but preserve every
-- request, audit event, and permission already granted through this workflow.
revoke all on function public.lc_role_access_grants() from public, anon, authenticated;
revoke all on function public.lc_role_access_requests(integer) from public, anon, authenticated;
revoke all on function public.lc_role_access_submit(uuid, text, text, text, timestamptz, text, boolean) from public, anon, authenticated;
revoke all on function public.lc_role_access_decide(uuid, boolean) from public, anon, authenticated;
revoke all on function public.lc_role_access_cancel(uuid) from public, anon, authenticated;
revoke all on function public.lc_role_access_audit(integer) from public, anon, authenticated;

drop function if exists public.lc_role_access_grants();
drop function if exists public.lc_role_access_requests(integer);
drop function if exists public.lc_role_access_submit(uuid, text, text, text, timestamptz, text, boolean);
drop function if exists public.lc_role_access_decide(uuid, boolean);
drop function if exists public.lc_role_access_cancel(uuid);
drop function if exists public.lc_role_access_audit(integer);

-- Keep lc_admin.access_requests, lc_admin.access_events and their records.
-- Removing those tables would destroy the audit trail. Permission changes
-- already applied remain in lc_admin.grants and must be reviewed separately.
