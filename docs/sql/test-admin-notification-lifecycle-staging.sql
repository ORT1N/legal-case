-- Rollback-only lifecycle test for LEGAL CASE STAGING.
-- Uses one synthetic OWNER session and test-only notice text; never run against PRODUCTION.
begin;

create temporary table lc_notification_test_ids on commit drop as
select gen_random_uuid() as actor_id, gen_random_uuid() as session_id, null::uuid as notice_id;
grant select, update on lc_notification_test_ids to authenticated;

insert into auth.users(id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
select actor_id, 'lc-notice-rls-' || actor_id::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb
from lc_notification_test_ids;
insert into auth.sessions(id, user_id, created_at, updated_at, aal)
select session_id, actor_id, now(), now(), 'aal2'::auth.aal_level from lc_notification_test_ids;
insert into lc_admin.grants(account_id, role_name, module_slug, expires_at)
select actor_id, 'owner', 'notification-center', now() + interval '1 hour' from lc_notification_test_ids;

set local role authenticated;
select set_config('request.jwt.claims', json_build_object(
  'sub', actor_id::text, 'role', 'authenticated', 'aud', 'authenticated',
  'aal', 'aal2', 'session_id', session_id::text
)::text, true),
set_config('request.jwt.claim.sub', actor_id::text, true)
from lc_notification_test_ids;

do $$
declare
  v_id uuid;
  v_revision integer;
  v_status text;
  v_visible integer;
begin
  select id, revision, status into v_id, v_revision, v_status
  from public.lc_admin_notification_save(
    null, null,
    'STAGING сынақ хабарламасы', 'STAGING тестовое уведомление', 'STAGING test notice',
    'Бұл тек STAGING сынағы.', 'Это только тест STAGING.', 'This is only a STAGING test.',
    'info', '/faq.html', now() - interval '1 minute', now() + interval '1 day', 'draft'
  );
  if v_status <> 'draft' or v_revision <> 1 then raise exception 'Draft creation failed'; end if;
  update lc_notification_test_ids set notice_id = v_id;
  if not exists (select 1 from public.lc_admin_notification_list() where id = v_id) then
    raise exception 'Authorized notification list did not return the new draft';
  end if;
  if exists (select 1 from public.site_notifications where id = v_id) then
    raise exception 'Draft became publicly visible';
  end if;

  select revision, status into v_revision, v_status
  from public.lc_admin_notification_save(
    v_id, v_revision,
    'STAGING сынақ хабарламасы', 'STAGING тестовое уведомление', 'STAGING test notice',
    'Бұл тек STAGING сынағы.', 'Это только тест STAGING.', 'This is only a STAGING test.',
    'info', '/faq.html', now() - interval '1 minute', now() + interval '1 day', 'publish'
  );
  if v_status <> 'published' or v_revision <> 2 then raise exception 'Publication failed'; end if;
  select count(*) into v_visible from public.site_notifications where id = v_id;
  if v_visible <> 1 then raise exception 'Published notice is not visible in the public view'; end if;

  begin
    perform * from public.lc_admin_notification_save(
      null, null,
      'STAGING сынақ хабарламасы', 'STAGING тестовое уведомление', 'STAGING test notice',
      'Бұл тек STAGING сынағы.', 'Это только тест STAGING.', 'This is only a STAGING test.',
      'info', '//external.example', now() - interval '1 minute', now() + interval '1 day', 'draft'
    );
    raise exception 'External URL form was accepted';
  exception when check_violation then null;
  end;
  begin
    perform * from public.lc_admin_notification_save(
      null, null,
      'STAGING сынақ хабарламасы', 'STAGING тестовое уведомление', 'STAGING test notice',
      'Бұл тек STAGING сынағы.', 'Это только тест STAGING.', 'This is only a STAGING test.',
      'info', '/../account', now() - interval '1 minute', now() + interval '1 day', 'draft'
    );
    raise exception 'Path traversal was accepted';
  exception when check_violation then null;
  end;

  begin
    perform * from public.lc_admin_notification_save(
      v_id, 1,
      'STAGING сынақ хабарламасы', 'STAGING тестовое уведомление', 'STAGING test notice',
      'Бұл тек STAGING сынағы.', 'Это только тест STAGING.', 'This is only a STAGING test.',
      'info', '/faq.html', now() - interval '1 minute', now() + interval '1 day', 'draft'
    );
    raise exception 'A stale revision was accepted';
  exception when serialization_failure then null;
  end;

  select revision, status into v_revision, v_status
  from public.lc_admin_notification_save(
    v_id, v_revision,
    'STAGING сынақ хабарламасы', 'STAGING тестовое уведомление', 'STAGING test notice',
    'Бұл тек STAGING сынағы.', 'Это только тест STAGING.', 'This is only a STAGING test.',
    'info', '/faq.html', now() - interval '1 minute', now() + interval '1 day', 'archive'
  );
  if v_status <> 'archived' or v_revision <> 3 then raise exception 'Archive failed'; end if;
  if exists (select 1 from public.site_notifications where id = v_id) then
    raise exception 'Archived notice remains publicly visible';
  end if;

  select revision, status into v_revision, v_status
  from public.lc_admin_notification_save(
    v_id, v_revision,
    'STAGING сынақ хабарламасы', 'STAGING тестовое уведомление', 'STAGING test notice',
    'Бұл тек STAGING сынағы.', 'Это только тест STAGING.', 'This is only a STAGING test.',
    'info', '/faq.html', now() - interval '1 minute', now() + interval '1 day', 'restore'
  );
  if v_status <> 'draft' or v_revision <> 4 then raise exception 'Restore did not return the notice to draft'; end if;
end;
$$;

reset role;
do $$
declare v_id uuid; v_event_count integer;
begin
  select notice_id into v_id from lc_notification_test_ids;
  select count(*) into v_event_count from lc_admin.notification_events where notification_id = v_id;
  if v_event_count <> 4 then raise exception 'Expected create, publish, archive, and restore audit events'; end if;
end;
$$;

rollback;
select 'notification_lifecycle_passed_rolled_back' as result;
