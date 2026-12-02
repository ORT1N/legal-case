begin;
lock table lc_admin.translation_revisions in access exclusive mode;
do $$ begin
  if exists (select 1 from lc_admin.translation_revisions) then
    raise exception 'Archive translation history before rollback';
  end if;
end $$;
drop function public.lc_translation_history(text,text);
drop function public.lc_save_translation_draft(text,text,integer,text);
drop table lc_admin.translation_revisions;
commit;
