-- Extend the existing protected analytics RPC with coarse current/previous windows.
-- Every period is independently suppressed below five distinct accounts.
-- No rows, accounts, RLS rules, or direct API grants are changed.
create or replace function public.lc_admin_analytics_summary()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_now timestamptz := pg_catalog.clock_timestamp();
  v_accounts bigint;
  v_accounts_7 bigint;
  v_accounts_prev_7 bigint;
  v_accounts_30 bigint;
  v_accounts_prev_30 bigint;
  v_active_7 bigint;
  v_active_prev_7 bigint;
  v_active_30 bigint;
  v_active_prev_30 bigint;
  v_case_rows bigint;
  v_case_accounts bigint;
  v_exam_attempts bigint;
  v_exam_accounts bigint;
  v_exam_average numeric;
  v_ai_accounts bigint;
  v_ai_requests bigint;
  v_top_cases jsonb;
begin
  select count(*),
         count(*) filter (where u.created_at >= v_now - interval '7 days' and u.created_at < v_now),
         count(*) filter (where u.created_at >= v_now - interval '14 days' and u.created_at < v_now - interval '7 days'),
         count(*) filter (where u.created_at >= v_now - interval '30 days' and u.created_at < v_now),
         count(*) filter (where u.created_at >= v_now - interval '60 days' and u.created_at < v_now - interval '30 days')
    into v_accounts, v_accounts_7, v_accounts_prev_7, v_accounts_30, v_accounts_prev_30
    from auth.users u
   where u.email_confirmed_at is not null
     and not u.is_anonymous;

  with activity(account_id, occurred_at) as (
    select p.user_id, p.updated_at from public.v1_case_progress p
    union all
    select e.user_id, e.completed_at from public.v1_academy_exam_result e
    union all
    select l.user_id, l.updated_at from public.v1_learning_position l
  )
  select count(distinct a.account_id) filter (where a.occurred_at >= v_now - interval '7 days' and a.occurred_at < v_now),
         count(distinct a.account_id) filter (where a.occurred_at >= v_now - interval '14 days' and a.occurred_at < v_now - interval '7 days'),
         count(distinct a.account_id) filter (where a.occurred_at >= v_now - interval '30 days' and a.occurred_at < v_now),
         count(distinct a.account_id) filter (where a.occurred_at >= v_now - interval '60 days' and a.occurred_at < v_now - interval '30 days')
    into v_active_7, v_active_prev_7, v_active_30, v_active_prev_30
    from activity a;

  select count(*), count(distinct p.user_id)
    into v_case_rows, v_case_accounts
    from public.v1_case_progress p;

  select count(*), count(distinct e.user_id), round(avg(e.score)::numeric, 1)
    into v_exam_attempts, v_exam_accounts, v_exam_average
    from public.v1_academy_exam_result e;

  select count(distinct u.user_id), coalesce(sum(u.requests), 0)
    into v_ai_accounts, v_ai_requests
    from lc_ai.daily_user_usage u
   where u.usage_date = (v_now at time zone 'UTC')::date;

  select coalesce(
    jsonb_agg(jsonb_build_object('caseId', ranked.case_id, 'learners', ranked.learners)
      order by ranked.learners desc, ranked.case_id asc),
    '[]'::jsonb
  )
    into v_top_cases
    from (
      select p.case_id, count(distinct p.user_id) as learners
        from public.v1_case_progress p
       group by p.case_id
      having count(distinct p.user_id) >= 5
       order by learners desc, p.case_id asc
       limit 5
    ) ranked;

  return jsonb_build_object(
    'asOf', v_now,
    'privacyThreshold', 5,
    'registrations', jsonb_build_object(
      'confirmedTotal', case when v_accounts >= 5 then v_accounts else null end,
      'new7Days', case when v_accounts_7 >= 5 then v_accounts_7 else null end,
      'previous7Days', case when v_accounts_prev_7 >= 5 then v_accounts_prev_7 else null end,
      'new30Days', case when v_accounts_30 >= 5 then v_accounts_30 else null end,
      'previous30Days', case when v_accounts_prev_30 >= 5 then v_accounts_prev_30 else null end
    ),
    'learning', jsonb_build_object(
      'accounts7Days', case when v_active_7 >= 5 then v_active_7 else null end,
      'previousAccounts7Days', case when v_active_prev_7 >= 5 then v_active_prev_7 else null end,
      'accounts30Days', case when v_active_30 >= 5 then v_active_30 else null end,
      'previousAccounts30Days', case when v_active_prev_30 >= 5 then v_active_prev_30 else null end,
      'caseAnswerRecords', case when v_case_accounts >= 5 then v_case_rows else null end,
      'examAttempts', case when v_exam_accounts >= 5 then v_exam_attempts else null end,
      'averageExamScore', case when v_exam_accounts >= 5 then v_exam_average else null end
    ),
    'ai', jsonb_build_object(
      'requestsToday', case when v_ai_accounts >= 5 then v_ai_requests else null end
    ),
    'popularCases', case when v_case_accounts >= 5 then v_top_cases else null end,
    'notCollected', jsonb_build_array(
      'Local and guest learning activity',
      'DAU/WAU/MAU visit events, device and language analytics',
      'Course and section popularity, certificate issuance, support and incident events',
      'AI provider costs, response quality and client performance metrics'
    )
  );
end;
$$;

revoke all on function public.lc_admin_analytics_summary() from public, anon, authenticated;
grant execute on function public.lc_admin_analytics_summary() to service_role;
