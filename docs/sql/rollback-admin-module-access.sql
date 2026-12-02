-- Refuse rollback if any real grants have been issued.
begin;
lock table lc_admin.grants in access exclusive mode;
do $$ begin
  if exists (select 1 from lc_admin.grants) then
    raise exception 'Archive and revoke active grants before rollback';
  end if;
end $$;
drop function public.lc_my_admin_modules();
drop table lc_admin.grants;
drop table lc_admin.modules;
drop schema lc_admin;
commit;
