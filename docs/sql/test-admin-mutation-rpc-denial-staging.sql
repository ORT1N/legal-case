-- STAGING only. The 19 listed administrative SECURITY DEFINER write RPCs
-- were source-reviewed to call an OWNER/MFA/active-session/module guard before
-- their first DML statement. This verifies denial for a synthetic AAL1 subject
-- with a nonexistent session. Personal support-ticket write RPCs are excluded.
-- Results contain only function signatures and status; the transaction rolls back.
begin;

create temporary table lc_admin_aal1_rpc_probe (
  routine_signature text not null,
  outcome text not null
) on commit drop;
grant select, insert on table pg_temp.lc_admin_aal1_rpc_probe to authenticated;

set local role authenticated;
select set_config(
  'request.jwt.claims',
  '{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated","aud":"authenticated","aal":"aal1","session_id":"00000000-0000-4000-8000-000000000002","is_anonymous":false}',
  true
);
select set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-000000000001', true);

do $probe$
declare
  routine record;
  call_arguments text;
  call_expression text;
  result_is_null boolean;
  result_outcome text;
begin
  for routine in
    select p.oid, n.nspname, p.proname, p.proargtypes, p.prorettype,
           p.proretset, p.prokind
    from pg_catalog.pg_proc p
    join pg_catalog.pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.prokind = 'f'
      and p.prosecdef
      and p.provolatile = 'v'
      and p.proname = any (array[
        'lc_admin_case_draft_archive',
        'lc_admin_case_draft_archive_release',
        'lc_admin_case_draft_publish',
        'lc_admin_case_draft_restore',
        'lc_admin_case_draft_review_decide',
        'lc_admin_case_draft_review_submit',
        'lc_admin_case_draft_save',
        'lc_admin_case_publication_cancel',
        'lc_admin_homepage_layout_save',
        'lc_admin_maintenance_notice_save',
        'lc_admin_notification_save',
        'lc_admin_session_control_audit',
        'lc_admin_set_feature_module',
        'lc_admin_support_ticket_reply',
        'lc_admin_support_ticket_set_status',
        'lc_role_access_cancel',
        'lc_role_access_decide',
        'lc_role_access_submit',
        'lc_save_translation_draft'
      ])
      and pg_catalog.has_function_privilege('authenticated', p.oid, 'EXECUTE')
    order by p.proname, p.oid
  loop
    select coalesce(string_agg(format('NULL::%s', pg_catalog.format_type(a.type_oid, null)), ', ' order by a.ordinality), '')
      into call_arguments
    from unnest(routine.proargtypes::oid[]) with ordinality as a(type_oid, ordinality);

    call_expression := format('%I.%I(%s)', routine.nspname, routine.proname, call_arguments);
    begin
      if routine.proretset then
        execute format('select count(*) > 0 from %s', call_expression) into result_is_null;
        result_outcome := case when result_is_null then 'returned_rows' else 'returned_empty' end;
      elsif routine.prorettype = 'void'::regtype then
        execute format('select %s', call_expression);
        result_outcome := 'returned_void';
      else
        execute format('select %s is null', call_expression) into result_is_null;
        result_outcome := case when result_is_null then 'returned_null' else 'returned_scalar' end;
      end if;
    exception
      when insufficient_privilege then
        result_outcome := 'insufficient_privilege';
      when others then
        result_outcome := 'error_' || sqlstate;
    end;

    insert into pg_temp.lc_admin_aal1_rpc_probe(routine_signature, outcome)
    values (routine.oid::regprocedure::text, result_outcome);
  end loop;
end;
$probe$;

select outcome, count(*)::integer as routines
from pg_temp.lc_admin_aal1_rpc_probe
group by outcome
order by outcome;

select routine_signature, outcome
from pg_temp.lc_admin_aal1_rpc_probe
where outcome <> 'insufficient_privilege'
order by routine_signature;

rollback;
