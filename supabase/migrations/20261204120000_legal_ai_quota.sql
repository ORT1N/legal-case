create schema lc_ai;
revoke all on schema lc_ai from public, anon, authenticated;

create table lc_ai.daily_user_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  usage_date date not null,
  requests smallint not null default 0 check (requests >= 0 and requests <= 5),
  primary key (user_id, usage_date)
);

create table lc_ai.daily_global_usage (
  usage_date date primary key,
  requests smallint not null default 0 check (requests >= 0 and requests <= 50)
);

alter table lc_ai.daily_user_usage enable row level security;
alter table lc_ai.daily_global_usage enable row level security;
revoke all on all tables in schema lc_ai from public, anon, authenticated;

create function public.lc_consume_legal_ai_quota(p_user_id uuid)
returns table (allowed boolean, user_remaining smallint, daily_remaining smallint)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_today date := (pg_catalog.now() at time zone 'utc')::date;
  v_user_requests smallint;
  v_daily_requests smallint;
begin
  if p_user_id is null then
    return query select false, 0::smallint, 0::smallint;
    return;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_today::text, 0));

  delete from lc_ai.daily_user_usage where usage_date < v_today;
  delete from lc_ai.daily_global_usage where usage_date < v_today;

  insert into lc_ai.daily_user_usage (user_id, usage_date)
  values (p_user_id, v_today)
  on conflict (user_id, usage_date) do nothing;
  insert into lc_ai.daily_global_usage (usage_date)
  values (v_today)
  on conflict (usage_date) do nothing;

  select requests into v_user_requests
    from lc_ai.daily_user_usage
    where user_id = p_user_id and usage_date = v_today
    for update;
  select requests into v_daily_requests
    from lc_ai.daily_global_usage
    where usage_date = v_today
    for update;

  if v_user_requests >= 5 or v_daily_requests >= 50 then
    return query select false, greatest(0, 5 - v_user_requests)::smallint, greatest(0, 50 - v_daily_requests)::smallint;
    return;
  end if;

  update lc_ai.daily_user_usage
    set requests = v_user_requests + 1
    where user_id = p_user_id and usage_date = v_today;
  update lc_ai.daily_global_usage
    set requests = v_daily_requests + 1
    where usage_date = v_today;

  return query select true, (4 - v_user_requests)::smallint, (49 - v_daily_requests)::smallint;
end;
$$;

revoke all on function public.lc_consume_legal_ai_quota(uuid) from public, anon, authenticated;
grant execute on function public.lc_consume_legal_ai_quota(uuid) to service_role;
