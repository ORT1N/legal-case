-- Synthetic two-account RLS and active-ban exercise for LEGAL CASE STAGING only.
-- The transaction rolls back both test accounts, sessions, and learner rows.
-- Never run against PRODUCTION.
begin;

insert into auth.users(id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
values
  ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'progress-owner-a@example.invalid', now(), '{}'::jsonb, '{}'::jsonb),
  ('b8c97fd8-07e6-475b-aada-cbe427c533ad', 'progress-owner-b@example.invalid', now(), '{}'::jsonb, '{}'::jsonb);

insert into auth.sessions(id, user_id, created_at, updated_at, aal)
values
  ('faaf2f39-3ce5-49cf-b316-2e64a73854a4', '9af157eb-c5c7-4f66-a477-0c5dd887f7c1', now(), now(), 'aal2'),
  ('311b725f-4af5-40fa-83d1-4b963d33c823', 'b8c97fd8-07e6-475b-aada-cbe427c533ad', now(), now(), 'aal2');

select set_config('request.jwt.claims', '{"sub":"9af157eb-c5c7-4f66-a477-0c5dd887f7c1","role":"authenticated","aud":"authenticated","aal":"aal2","session_id":"faaf2f39-3ce5-49cf-b316-2e64a73854a4"}', true);
select set_config('request.jwt.claim.sub', '9af157eb-c5c7-4f66-a477-0c5dd887f7c1', true);
set local role authenticated;
do $$
begin
  insert into public.v1_case_progress(user_id, case_id, selected_option)
    values ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'isolation-case-a', 1);
  insert into public.v1_learning_position(user_id, module, item, position)
    values ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'academy', 'isolation-lesson-a', 7);
  insert into public.v1_academy_exam_result(user_id, attempt_id, category, score, completed_at)
    values ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'ea0cc085-6347-45eb-8f9c-c706f7ab94c9', 'isolation-a', 80, now());
end;
$$;
reset role;

select set_config('request.jwt.claims', '{"sub":"b8c97fd8-07e6-475b-aada-cbe427c533ad","role":"authenticated","aud":"authenticated","aal":"aal2","session_id":"311b725f-4af5-40fa-83d1-4b963d33c823"}', true);
select set_config('request.jwt.claim.sub', 'b8c97fd8-07e6-475b-aada-cbe427c533ad', true);
set local role authenticated;
do $$
declare
  v_count integer;
  v_affected integer;
begin
  select count(*) into v_count from public.v1_case_progress where user_id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1';
  if v_count <> 0 then raise exception 'Account B read account A case progress'; end if;
  select count(*) into v_count from public.v1_learning_position where user_id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1';
  if v_count <> 0 then raise exception 'Account B read account A learning position'; end if;
  select count(*) into v_count from public.v1_academy_exam_result where user_id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1';
  if v_count <> 0 then raise exception 'Account B read account A exam result'; end if;

  insert into public.v1_case_progress(user_id, case_id, selected_option)
    values ('b8c97fd8-07e6-475b-aada-cbe427c533ad', 'isolation-case-b', 2);
  insert into public.v1_learning_position(user_id, module, item, position)
    values ('b8c97fd8-07e6-475b-aada-cbe427c533ad', 'academy', 'isolation-lesson-b', 9);
  insert into public.v1_academy_exam_result(user_id, attempt_id, category, score, completed_at)
    values ('b8c97fd8-07e6-475b-aada-cbe427c533ad', 'c2382989-a6c5-45bf-a950-0a9949db71fb', 'isolation-b', 90, now());

  select count(*) into v_count from public.v1_case_progress where user_id = 'b8c97fd8-07e6-475b-aada-cbe427c533ad';
  if v_count <> 1 then raise exception 'Account B cannot read its own case progress'; end if;
  select count(*) into v_count from public.v1_learning_position where user_id = 'b8c97fd8-07e6-475b-aada-cbe427c533ad';
  if v_count <> 1 then raise exception 'Account B cannot read its own learning position'; end if;
  select count(*) into v_count from public.v1_academy_exam_result where user_id = 'b8c97fd8-07e6-475b-aada-cbe427c533ad';
  if v_count <> 1 then raise exception 'Account B cannot read its own exam result'; end if;

  update public.v1_case_progress set selected_option = 3
    where user_id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1' and case_id = 'isolation-case-a';
  get diagnostics v_affected = row_count;
  if v_affected <> 0 then raise exception 'Account B changed account A case progress'; end if;
  delete from public.v1_academy_exam_result
    where user_id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1' and attempt_id = 'ea0cc085-6347-45eb-8f9c-c706f7ab94c9';
  get diagnostics v_affected = row_count;
  if v_affected <> 0 then raise exception 'Account B deleted account A exam result'; end if;
end;
$$;
reset role;

-- Simulate an active Auth restriction while account A still has the same session.
update auth.users set banned_until = now() + interval '1 hour'
  where id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1';
select set_config('request.jwt.claims', '{"sub":"9af157eb-c5c7-4f66-a477-0c5dd887f7c1","role":"authenticated","aud":"authenticated","aal":"aal2","session_id":"faaf2f39-3ce5-49cf-b316-2e64a73854a4"}', true);
select set_config('request.jwt.claim.sub', '9af157eb-c5c7-4f66-a477-0c5dd887f7c1', true);
set local role authenticated;
do $$
declare
  v_count integer;
begin
  select count(*) into v_count from public.v1_case_progress where user_id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1';
  if v_count <> 0 then raise exception 'Banned account retained case-progress access through its existing session'; end if;
  select count(*) into v_count from public.v1_learning_position where user_id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1';
  if v_count <> 0 then raise exception 'Banned account retained learning-position access through its existing session'; end if;
  select count(*) into v_count from public.v1_academy_exam_result where user_id = '9af157eb-c5c7-4f66-a477-0c5dd887f7c1';
  if v_count <> 0 then raise exception 'Banned account retained exam-result access through its existing session'; end if;
  begin
    insert into public.v1_case_progress(user_id, case_id, selected_option)
      values ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'isolation-case-blocked', 0);
    raise exception 'Banned account wrote progress through its existing session';
  exception when insufficient_privilege then null;
  end;
end;
$$;
reset role;

rollback;

select
  (select count(*) from auth.users where id in ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'b8c97fd8-07e6-475b-aada-cbe427c533ad')) as synthetic_users_remaining,
  (select count(*) from public.v1_case_progress where user_id in ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'b8c97fd8-07e6-475b-aada-cbe427c533ad')) as progress_rows_remaining,
  (select count(*) from public.v1_learning_position where user_id in ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'b8c97fd8-07e6-475b-aada-cbe427c533ad')) as learning_rows_remaining,
  (select count(*) from public.v1_academy_exam_result where user_id in ('9af157eb-c5c7-4f66-a477-0c5dd887f7c1', 'b8c97fd8-07e6-475b-aada-cbe427c533ad')) as exam_rows_remaining;
