revoke all on function public.lc_consume_legal_ai_quota(uuid) from service_role;
drop function public.lc_consume_legal_ai_quota(uuid);
drop table lc_ai.daily_user_usage;
drop table lc_ai.daily_global_usage;
drop schema lc_ai;
