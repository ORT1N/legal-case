-- Synthetic homepage control exercise for LEGAL CASE STAGING only.
-- Never run against PRODUCTION. The transaction rolls back all test users,
-- sessions, grants, layout revisions, and audit rows.
begin;

insert into auth.users(id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
values
  ('a87bf038-a1a4-4e8a-ae67-3d1c8646cfe1', 'home-layout-owner@example.invalid', now(), '{}'::jsonb, '{}'::jsonb),
  ('3e3b93fb-c783-41eb-a6ec-47266a82cb80', 'home-layout-ungranted@example.invalid', now(), '{}'::jsonb, '{}'::jsonb);

insert into auth.sessions(id, user_id, created_at, updated_at, aal)
values
  ('a5144e5d-4916-44c5-8dfb-1c313c82dbbe', 'a87bf038-a1a4-4e8a-ae67-3d1c8646cfe1', now(), now(), 'aal2'),
  ('4bc0ea59-48a5-446c-a433-65a0a87d44a6', '3e3b93fb-c783-41eb-a6ec-47266a82cb80', now(), now(), 'aal2');

insert into lc_admin.grants(account_id, role_name, module_slug, expires_at)
values ('a87bf038-a1a4-4e8a-ae67-3d1c8646cfe1', 'owner', 'homepage-control', now() + interval '1 day');

set local role anon;
do $$
declare v_layout jsonb;
begin
  select layout into v_layout from public.site_home_layout;
  if jsonb_array_length(v_layout->'order') <> 24 then raise exception 'Anonymous public view did not return the complete default layout'; end if;
end;
$$;
reset role;

select set_config('request.jwt.claims', '{"sub":"3e3b93fb-c783-41eb-a6ec-47266a82cb80","role":"authenticated","aud":"authenticated","aal":"aal2","session_id":"4bc0ea59-48a5-446c-a433-65a0a87d44a6"}', true);
select set_config('request.jwt.claim.sub', '3e3b93fb-c783-41eb-a6ec-47266a82cb80', true);
set local role authenticated;
do $$
begin
  begin
    perform * from public.lc_admin_homepage_layout_get();
    raise exception 'Unauthorized user was allowed to read protected homepage controls';
  exception when insufficient_privilege then null;
  end;
end;
$$;
reset role;

select set_config('request.jwt.claims', '{"sub":"a87bf038-a1a4-4e8a-ae67-3d1c8646cfe1","role":"authenticated","aud":"authenticated","aal":"aal2","session_id":"a5144e5d-4916-44c5-8dfb-1c313c82dbbe"}', true);
select set_config('request.jwt.claim.sub', 'a87bf038-a1a4-4e8a-ae67-3d1c8646cfe1', true);
set local role authenticated;
do $$
declare
  v_layout jsonb;
  v_revision integer;
  v_saved_revision integer;
begin
  select layout, revision into v_layout, v_revision from public.lc_admin_homepage_layout_get();
  if v_revision <> 1 or jsonb_array_length(v_layout->'order') <> 24 then raise exception 'Unexpected initial homepage revision'; end if;

  begin
    perform * from public.lc_admin_homepage_layout_save(
      v_layout || jsonb_build_object('hidden', jsonb_build_array('legal-case')), v_revision
    );
    raise exception 'Required case-library block was hidden';
  exception when check_violation then null;
  end;

  v_layout := jsonb_set(v_layout, '{order}', jsonb_build_array(
    'stats','progress','legal-case','legal-ai','academy','legal-code','legal-shield','legal-help',
    'campus','case-pro','legal-index','arena','university','responsibility','quick-actions',
    'favorites','recommendations','case-day','question-day','news','certificates','feedback','about','updates'
  ));
  v_layout := jsonb_set(v_layout, '{hidden}', jsonb_build_array('legal-ai'));
  select revision into v_saved_revision from public.lc_admin_homepage_layout_save(v_layout, v_revision);
  if v_saved_revision <> 2 then raise exception 'Valid homepage configuration did not advance its revision'; end if;

  begin
    perform * from public.lc_admin_homepage_layout_save(v_layout, v_revision);
    raise exception 'Stale homepage revision was accepted';
  exception when serialization_failure then null;
  end;

  if not exists (select 1 from public.site_home_layout where revision = 2 and layout->'hidden' ? 'legal-ai') then
    raise exception 'Public homepage config did not reflect the saved revision';
  end if;
end;
$$;
reset role;

do $$
begin
  if (select count(*) from lc_admin.homepage_layout_events) <> 1 then raise exception 'Homepage change audit event was not recorded'; end if;
end;
$$;

rollback;
select 'homepage_layout_control_passed_rolled_back' as result;
