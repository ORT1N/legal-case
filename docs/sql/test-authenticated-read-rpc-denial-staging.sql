-- STAGING only. Exercise authenticated-executable SECURITY DEFINER read routines
-- under a synthetic AAL1 JWT with a nonexistent session. No Auth account or
-- user row is created, enumerated, or returned. Routine results are reduced to
-- status/counts only. The transaction is rolled back at the end.
begin;

create temporary table lc_aal1_rpc_probe (
  routine_signature text not null,
  outcome text not null,
  returned_rows bigint
) on commit drop;
grant select, insert on table pg_temp.lc_aal1_rpc_probe to authenticated;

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
  row_count bigint;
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
      and p.provolatile = 's'
      and pg_catalog.has_function_privilege('authenticated', p.oid, 'EXECUTE')
    order by p.proname, p.oid
  loop
    select coalesce(string_agg(format('NULL::%s', pg_catalog.format_type(a.type_oid, null)), ', ' order by a.ordinality), '')
      into call_arguments
    from unnest(routine.proargtypes::oid[]) with ordinality as a(type_oid, ordinality);

    call_expression := format('%I.%I(%s)', routine.nspname, routine.proname, call_arguments);
    row_count := null;
    result_is_null := null;
    begin
      if routine.proretset then
        execute format('select count(*) from %s', call_expression) into row_count;
        result_outcome := case when row_count = 0 then 'returned_empty' else 'returned_rows' end;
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

    insert into pg_temp.lc_aal1_rpc_probe(routine_signature, outcome, returned_rows)
    values (routine.oid::regprocedure::text, result_outcome, row_count);
  end loop;
end;
$probe$;

select outcome, count(*)::integer as routines,
       coalesce(sum(returned_rows), 0)::bigint as returned_rows
from pg_temp.lc_aal1_rpc_probe
group by outcome
order by outcome;

select routine_signature, outcome
from pg_temp.lc_aal1_rpc_probe
where outcome like 'error_%' or outcome = 'returned_rows'
order by routine_signature;

rollback;
