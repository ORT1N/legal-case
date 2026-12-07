-- Restore any paused modules before removing availability enforcement.
-- Keep module_availability_events as an immutable history.
begin;

update lc_admin.modules set is_enabled = true where not is_enabled;
insert into lc_admin.grants(account_id, role_name, module_slug, expires_at)
  select s.account_id, s.role_name, s.module_slug, s.expires_at
  from lc_admin.module_grant_snapshots s
  on conflict (account_id, role_name, module_slug)
  do update set expires_at = excluded.expires_at;
delete from lc_admin.module_grant_snapshots;

drop trigger if exists admin_grant_requires_enabled_module on lc_admin.grants;
drop function if exists lc_admin.guard_module_grant_availability();
drop function if exists public.lc_admin_set_feature_module(text, boolean);
drop function if exists public.lc_admin_feature_module_events(integer);
drop function if exists public.lc_admin_feature_module_states();
drop function if exists legal_case_private.can_manage_module_availability();
drop table lc_admin.module_grant_snapshots;
alter table lc_admin.modules drop column is_enabled;

commit;
