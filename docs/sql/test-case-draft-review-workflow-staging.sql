-- Synthetic review-flow exercise for LEGAL CASE STAGING only.
-- The whole script is transactional and ends with ROLLBACK; no synthetic account,
-- session, grant, draft, review, or audit row should remain.
begin;
do $$
declare
  v_author uuid := gen_random_uuid();
  v_author_session uuid := gen_random_uuid();
  v_reviewer uuid := gen_random_uuid();
  v_reviewer_session uuid := gen_random_uuid();
  v_draft uuid;
  v_payload jsonb := '{
    "category":"labor","law":"Labor Code",
    "title":{"kk":"Еңбек шарты","ru":"Трудовой договор","en":"Employment contract"},
    "desc":{"kk":"Оқу жағдайы","ru":"Учебная ситуация","en":"Learning scenario"},
    "options":{"kk":["A","B","C","D"],"ru":["А","Б","В","Г"],"en":["A","B","C","D"]},
    "formats":["multiple-choice"],"correct":0,
    "explanation":{"kk":"Түсіндірме","ru":"Пояснение","en":"Explanation"}
  }'::jsonb;
  v_can_submit boolean;
  v_can_review boolean;
  v_can_act boolean;
  v_queue_count integer;
  v_queue_revision integer;
  v_queue_category text;
  v_queue_title jsonb;
  v_status text;
begin
  insert into auth.users(id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
    values(v_author, 'case-review-author-' || v_author::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb);
  insert into auth.users(id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
    values(v_reviewer, 'case-review-expert-' || v_reviewer::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb);
  insert into auth.sessions(id, user_id, created_at, updated_at, aal)
    values(v_author_session, v_author, now(), now(), 'aal2');
  insert into auth.sessions(id, user_id, created_at, updated_at, aal)
    values(v_reviewer_session, v_reviewer, now(), now(), 'aal2');
  insert into lc_admin.grants(account_id, role_name, module_slug, expires_at)
    values(v_author, 'owner', 'case-management', now() + interval '1 hour'),
          (v_reviewer, 'legal-expert', 'case-management', now() + interval '1 hour');

  perform set_config('request.jwt.claims', json_build_object('sub',v_author::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_author_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_author::text,true);
  select draft_id into v_draft from public.lc_admin_case_draft_save(null,0,null,v_payload);
  perform * from public.lc_admin_case_draft_review_submit(v_draft,1);

  select count(*) into v_queue_count from public.lc_admin_case_draft_review_queue();
  if v_queue_count <> 0 then raise exception 'A reviewer queue exposed the submitter’s own draft'; end if;

  begin
    perform * from public.lc_admin_case_draft_review_decide(v_draft,1,'approved',null);
    raise exception 'Self-approval was unexpectedly allowed';
  exception when insufficient_privilege then null;
  end;

  perform set_config('request.jwt.claims', json_build_object('sub',v_reviewer::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_reviewer_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_reviewer::text,true);
  select can_submit,can_review into v_can_submit,v_can_review
    from public.lc_admin_case_draft_review_capabilities();
  if v_can_submit or not v_can_review then raise exception 'Reviewer capability boundary failed'; end if;
  select count(*), max(revision), max(category), jsonb_agg(title)->0 into v_queue_count,v_queue_revision,v_queue_category,v_queue_title
    from public.lc_admin_case_draft_review_queue() where draft_id=v_draft;
  if v_queue_count <> 1 or v_queue_revision <> 1 or v_queue_category <> 'labor' or v_queue_title->>'ru' <> 'Трудовой договор' then
    raise exception 'Independent reviewer queue did not expose safe metadata for the current pending revision';
  end if;
  select can_current_user_review into v_can_act
    from public.lc_admin_case_draft_review_list(v_draft) where revision=1;
  if not v_can_act then raise exception 'A current revision was not available to an independent reviewer'; end if;

  perform set_config('request.jwt.claims', json_build_object('sub',v_author::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_author_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_author::text,true);
  v_payload := jsonb_set(v_payload,'{title,ru}','"Трудовой договор — редакция 2"'::jsonb);
  perform * from public.lc_admin_case_draft_save(v_draft,1,null,v_payload);
  perform * from public.lc_admin_case_draft_review_submit(v_draft,2);

  perform set_config('request.jwt.claims', json_build_object('sub',v_reviewer::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_reviewer_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_reviewer::text,true);
  select can_current_user_review into v_can_act
    from public.lc_admin_case_draft_review_list(v_draft) where revision=1;
  if v_can_act then raise exception 'A superseded revision appeared reviewable'; end if;
  begin
    perform * from public.lc_admin_case_draft_review_decide(v_draft,1,'approved',null);
    raise exception 'Stale revision was unexpectedly reviewable';
  exception when sqlstate '40001' then null;
  end;
  perform * from public.lc_admin_case_draft_review_decide(v_draft,2,'changes_requested','Please clarify the legal reasoning.');

  perform set_config('request.jwt.claims', json_build_object('sub',v_author::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_author_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_author::text,true);
  v_payload := jsonb_set(v_payload,'{title,ru}','"Трудовой договор — редакция 3"'::jsonb);
  perform * from public.lc_admin_case_draft_save(v_draft,2,null,v_payload);
  perform * from public.lc_admin_case_draft_review_submit(v_draft,3);

  perform set_config('request.jwt.claims', json_build_object('sub',v_reviewer::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_reviewer_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_reviewer::text,true);
  select count(*), max(revision) into v_queue_count,v_queue_revision
    from public.lc_admin_case_draft_review_queue() where draft_id=v_draft;
  if v_queue_count <> 1 or v_queue_revision <> 3 then raise exception 'Queue did not replace stale revisions with the latest pending revision'; end if;
  perform * from public.lc_admin_case_draft_review_decide(v_draft,3,'approved',null);
  select count(*) into v_queue_count from public.lc_admin_case_draft_review_queue();
  if v_queue_count <> 0 then raise exception 'An approved revision remained in the pending queue'; end if;
  select status into v_status from public.lc_admin_case_draft_review_list(v_draft) where revision=3;
  if v_status <> 'approved' then raise exception 'Approval state was not recorded'; end if;

  perform set_config('request.jwt.claims', json_build_object('sub',v_author::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_author_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_author::text,true);
  v_payload := jsonb_set(v_payload,'{title,ru}','"Трудовой договор — редакция 4"'::jsonb);
  perform * from public.lc_admin_case_draft_save(v_draft,3,null,v_payload);
  perform * from public.lc_admin_case_draft_review_submit(v_draft,4);
  perform set_config('request.jwt.claims', json_build_object('sub',v_reviewer::text,'role','authenticated','aud','authenticated','aal','aal2','session_id',v_reviewer_session::text)::text, true);
  perform set_config('request.jwt.claim.sub',v_reviewer::text,true);
  begin
    perform * from public.lc_admin_case_draft_review_decide(v_draft,4,'changes_requested','IIN 123456789012');
    raise exception 'IIN-like review note was unexpectedly accepted';
  exception when invalid_parameter_value then null;
  end;
end;
$$;
rollback;
select 'case_draft_review_flow_passed_rolled_back' as result;
