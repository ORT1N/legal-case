-- Rollback-only isolation test for LEGAL CASE STAGING.
-- Uses synthetic Auth users and positions; never run against PRODUCTION.
begin;

create temporary table lc_v1_position_test_ids on commit drop as
select gen_random_uuid() as user_a, gen_random_uuid() as user_b,
       gen_random_uuid() as session_a, gen_random_uuid() as session_b;
grant select on lc_v1_position_test_ids to authenticated;

insert into auth.users(id, email, email_confirmed_at, raw_app_meta_data, raw_user_meta_data)
select user_a, 'lc-v1-rls-a-' || user_a::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb
from lc_v1_position_test_ids
union all
select user_b, 'lc-v1-rls-b-' || user_b::text || '@example.invalid', now(), '{}'::jsonb, '{}'::jsonb
from lc_v1_position_test_ids;

insert into auth.sessions(id, user_id, created_at, updated_at, aal)
select session_a, user_a, now(), now(), 'aal2'::auth.aal_level from lc_v1_position_test_ids
union all
select session_b, user_b, now(), now(), 'aal2'::auth.aal_level from lc_v1_position_test_ids;

set local role authenticated;
select set_config('request.jwt.claims', json_build_object(
  'sub', user_a::text, 'role', 'authenticated', 'aud', 'authenticated',
  'aal', 'aal2', 'session_id', session_a::text
)::text, true),
set_config('request.jwt.claim.sub', user_a::text, true)
from lc_v1_position_test_ids;

insert into public.v1_learning_position(user_id, module, item, position)
select user_a, 'academy', 'rls-test-a', 3 from lc_v1_position_test_ids;

do $$
begin
  if (select count(*) from public.v1_learning_position where item = 'rls-test-a') <> 1 then
    raise exception 'User A could not read their own learning position';
  end if;
end $$;

select set_config('request.jwt.claims', json_build_object(
  'sub', user_b::text, 'role', 'authenticated', 'aud', 'authenticated',
  'aal', 'aal2', 'session_id', session_b::text
)::text, true),
set_config('request.jwt.claim.sub', user_b::text, true)
from lc_v1_position_test_ids;

do $$
declare
  v_rows integer;
  v_user_a uuid;
  v_user_b uuid;
begin
  select user_a, user_b into v_user_a, v_user_b from lc_v1_position_test_ids;

  if exists (select 1 from public.v1_learning_position where item = 'rls-test-a') then
    raise exception 'User B can read User A learning progress';
  end if;

  update public.v1_learning_position set position = 9
    where user_id = v_user_a and module = 'academy' and item = 'rls-test-a';
  get diagnostics v_rows = row_count;
  if v_rows <> 0 then
    raise exception 'User B changed User A learning progress';
  end if;

  begin
    insert into public.v1_learning_position(user_id, module, item, position)
      values (v_user_a, 'academy', 'rls-test-forged', 1);
    raise exception 'RLS accepted a row owned by another user';
  exception when insufficient_privilege then
    null;
  end;

  insert into public.v1_learning_position(user_id, module, item, position)
    values (v_user_b, 'academy', 'rls-test-b', 5);

  if (select count(*) from public.v1_learning_position where item = 'rls-test-b') <> 1 then
    raise exception 'User B could not create or read their own learning position';
  end if;

  begin
    update public.v1_learning_position set user_id = v_user_a
      where user_id = v_user_b and module = 'academy' and item = 'rls-test-b';
    raise exception 'RLS accepted reassignment of a learning position';
  exception when insufficient_privilege then
    null;
  end;
end $$;

rollback;
select 'learning_position_rls_passed_rolled_back' as result;
