-- Keep production admin authorization consistent with the staged active-session check.
create or replace function public.lc_my_admin_modules()
returns table (slug text, title text)
language sql stable security definer set search_path = ''
as $$
  select distinct m.slug, m.title
  from lc_admin.modules m join lc_admin.grants g on g.module_slug = m.slug
  where g.account_id = auth.uid() and g.expires_at > now()
    and auth.jwt()->>'aal' = 'aal2'
    and legal_case_private.has_active_learner_session()
    and exists (select 1 from auth.users u where u.id = g.account_id
      and (u.banned_until is null or u.banned_until <= now()))
  order by m.title
$$;
