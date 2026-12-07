-- Synthetic two-person admin access workflow exercise for LEGAL CASE STAGING only.
-- The transaction rolls back all synthetic Auth users, sessions, grants,
-- requests, and audit events. Never run against PRODUCTION.
begin;
do $$
declare
  v_requester uuid := gen_random_uuid();
  v_requester_session uuid := gen_random_uuid();
  v_approver uuid := gen_random_uuid();
  v_approver_session uuid := gen_random_uuid();
  v_operator uuid := gen_random_uuid();
  v_operator_session uuid := gen_random_uuid();
  v_target uuid := gen_random_uuid();
  v_target_session uuid := gen_random_uuid();
  v_request uuid;
  v_expiry timestamptz := now() + interval '2 days';
  v_grant_count integer;
  v_event_count integer;
  v_status text;
begin
  insert into auth.users(id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
    values (v_requester, 'access-requester-' || v_requester::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb),
           (v_approver, 'access-approver-' || v_approver::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb),
           (v_operator, 'access-operator-' || v_operator::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb),
           (v_target, 'access-target-' || v_target::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb);
  insert into auth.sessions(id, user_id, created_at, updated_at, aal)
    values (v_requester_session, v_requester, now(), now(), 'aal2'),
           (v_approver_session, v_approver, now(), now(), 'aal2'),
           (v_operator_session, v_operator, now(), now(), 'aal2'),
           (v_target_session, v_target, now(), now(), 'aal2');
  insert into lc_admin.grants(account_id, role_name, module_slug, expires_at)
    values (v_requester, 'owner', 'access-center', now() + interval '1 day'),
           (v_requester, 'owner', 'role-management', now() + interval '1 day'),
           (v_requester, 'owner', 'support-center', now() + interval '1 day'),
           (v_approver, 'owner', 'access-center', now() + interval '1 day'),
           (v_approver, 'owner', 'role-management', now() + interval '1 day'),
           (v_target, 'owner', 'access-center', now() + interval '1 day'),
           (v_target, 'owner', 'role-management', now() + interval '1 day'),
           (v_operator, 'super-admin', 'access-center', now() + interval '1 day');

  perform set_config('request.jwt.claims', json_build_object('sub',v_requester::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_requester_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_requester::text,true);
  v_request := public.lc_role_access_submit(v_target, 'grant', 'support-admin', 'support-center', v_expiry, 'temporary_access', true);

  select count(*) into v_grant_count from lc_admin.grants
    where account_id=v_target and role_name='support-admin' and module_slug='support-center' and expires_at > now();
  if v_grant_count <> 0 then raise exception 'Access became active before independent approval'; end if;

  begin
    perform public.lc_role_access_decide(v_request, true);
    raise exception 'Requester was unexpectedly allowed to approve their own request';
  exception when invalid_parameter_value then null;
  end;

  perform set_config('request.jwt.claims', json_build_object('sub',v_target::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_target_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_target::text,true);
  begin
    perform public.lc_role_access_decide(v_request, true);
    raise exception 'The target OWNER was unexpectedly allowed to approve their own access request';
  exception when invalid_parameter_value then null;
  end;

  perform set_config('request.jwt.claims', json_build_object('sub',v_operator::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_operator_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_operator::text,true);
  begin
    perform public.lc_role_access_decide(v_request, true);
    raise exception 'A non-OWNER operator was unexpectedly allowed to approve access';
  exception when insufficient_privilege then null;
  end;

  perform set_config('request.jwt.claims', json_build_object('sub',v_approver::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_approver_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_approver::text,true);
  perform public.lc_role_access_decide(v_request, true);
  select count(*) into v_grant_count from lc_admin.grants
    where account_id=v_target and role_name='support-admin' and module_slug='support-center' and expires_at > now();
  if v_grant_count <> 1 then raise exception 'Independent OWNER approval did not grant access'; end if;
  select status into v_status from lc_admin.access_requests where id=v_request;
  if v_status <> 'approved' then raise exception 'Approved request status was not recorded'; end if;

  perform set_config('request.jwt.claims', json_build_object('sub',v_requester::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_requester_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_requester::text,true);
  v_request := public.lc_role_access_submit(v_target, 'revoke', 'support-admin', 'support-center', null, 'role_change', true);
  select count(*) into v_grant_count from lc_admin.grants
    where account_id=v_target and role_name='support-admin' and module_slug='support-center' and expires_at > now();
  if v_grant_count <> 1 then raise exception 'Revocation took effect before independent approval'; end if;

  perform set_config('request.jwt.claims', json_build_object('sub',v_approver::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_approver_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_approver::text,true);
  perform public.lc_role_access_decide(v_request, true);
  select count(*) into v_grant_count from lc_admin.grants
    where account_id=v_target and role_name='support-admin' and module_slug='support-center';
  if v_grant_count <> 0 then raise exception 'Independently approved revocation left the grant active'; end if;

  select count(*) into v_event_count from lc_admin.access_events
    where request_id=v_request and actor_id in (v_requester,v_approver);
  if v_event_count <> 3 then raise exception 'Request, revoke, and independent approval events were not all recorded'; end if;
end;
$$;
rollback;
select 'admin_access_workflow_passed_rolled_back' as result;
