-- Enforce the same resource, locale, and text limits at the RPC boundary.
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
  if p_key is null or p_key !~ '^[a-z][a-z0-9_.-]{0,119}$'
    or p_locale is null or p_locale not in ('kk','ru','en')
    or p_expected is null or p_expected < 0
    or p_body is null or length(trim(p_body)) not between 1 and 4000 then
    raise invalid_parameter_value using message='Invalid translation draft input';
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
