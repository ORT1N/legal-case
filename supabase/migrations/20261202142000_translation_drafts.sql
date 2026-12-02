create table lc_admin.translation_revisions (
  resource_key text not null check (resource_key ~ '^[a-z][a-z0-9_.-]{0,119}$'),
  locale text not null check (locale in ('kk','ru','en')),
  revision integer not null check (revision > 0),
  body text not null check (length(trim(body)) between 1 and 4000),
  author uuid not null,
  created_at timestamptz not null default now(),
  primary key (resource_key, locale, revision)
);
alter table lc_admin.translation_revisions enable row level security;
revoke all on lc_admin.translation_revisions from public, anon, authenticated;

create function public.lc_save_translation_draft(p_key text, p_locale text, p_expected integer, p_body text)
returns integer language plpgsql security definer set search_path = ''
as $$
declare current_revision integer;
begin
  if not exists(select 1 from public.lc_my_admin_modules() where slug='translation-center')
    or not exists(select 1 from lc_admin.grants where account_id=auth.uid() and
      module_slug='translation-center' and role_name='content-admin' and expires_at>now()) then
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

create function public.lc_translation_history(p_key text,p_locale text)
returns table(revision integer,body text,created_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  select t.revision,t.body,t.created_at from lc_admin.translation_revisions t
  where t.resource_key=p_key and t.locale=p_locale and exists(
    select 1 from public.lc_my_admin_modules() where slug='translation-center')
  order by t.revision desc limit 50
$$;
revoke all on function public.lc_translation_history(text,text) from public, anon;
grant execute on function public.lc_translation_history(text,text) to authenticated;
