-- Retire the public SECURITY DEFINER account-metrics endpoint.
-- Its replacement performs exact-ID account lookup inside a JWT-verified Edge Function.
-- Rollback: reapply the definition from 20261204224500_admin_user_metrics.sql.
drop function public.lc_admin_user_metrics();
