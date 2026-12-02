-- Restores the preceding versioned-draft RPC. Table constraints continue to enforce valid keys, locales, and body size.
create or replace function public.lc_save_translation_draft(p_key text, p_locale text, p_expected integer, p_body text)
returns integer language plpgsql security definer set search_path = ''
as $$
declare current_revision integer;
begin
  if not exists(select 1 from public.lc_my_admin_modules() where slug='translation-center')
    or not exists(select 1 from lc_admin.grants where account_id=auth.uid()
      and module_slug='translation-center' and role_name in ('owner','content-admin') and expires_at>now()) then
    raise insufficient_privilege;
  end if;
  perform pg_advisory_xact_lock(hashtext(p_key), hashtext(p_locale));
  select coalesce(max(revision),0) into current_revision from lc_admin.translation_revisions
  where resource_key=p_key and locale=p_locale;
  if current_revision is distinct from p_expected then
    raise exception 'Translation changed; reload before saving' using errcode='40001';
  end if;
  insert into lc_admin.translation_revisions(resource_key,locale,revision,body,author)
    values(p_key,p_locale,current_revision+1,p_body,auth.uid());
  return current_revision+1;
end $$;
revoke all on function public.lc_save_translation_draft(text,text,integer,text) from public, anon;
grant execute on function public.lc_save_translation_draft(text,text,integer,text) to authenticated;
