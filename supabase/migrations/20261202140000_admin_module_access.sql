create schema lc_admin;
revoke all on schema lc_admin from public, anon, authenticated;

create table lc_admin.modules (slug text primary key, title text not null);
insert into lc_admin.modules values
  ('admin-dashboard', 'ADMIN DASHBOARD'),
  ('user-management', 'USER MANAGEMENT'),
  ('role-management', 'ROLE MANAGEMENT'),
  ('access-center', 'ACCESS CENTER'),
  ('case-management', 'CASE MANAGEMENT'),
  ('academy-management', 'ACADEMY MANAGEMENT'),
  ('campus-management', 'CAMPUS MANAGEMENT'),
  ('university-management', 'UNIVERSITY MANAGEMENT'),
  ('exam-management', 'EXAM MANAGEMENT'),
  ('certificate-center', 'CERTIFICATE CENTER'),
  ('arena-management', 'ARENA MANAGEMENT'),
  ('legal-code-center', 'LEGAL CODE CENTER'),
  ('legal-ai-control', 'LEGAL AI CONTROL'),
  ('legal-shield-control', 'LEGAL SHIELD CONTROL'),
  ('legal-help-center', 'LEGAL HELP CENTER'),
  ('legal-index-control', 'LEGAL INDEX CONTROL'),
  ('responsibility-control', 'RESPONSIBILITY CONTROL'),
  ('case-pro-management', 'CASE PRO MANAGEMENT'),
  ('news-center', 'NEWS CENTER'),
  ('media-library', 'MEDIA LIBRARY'),
  ('translation-center', 'TRANSLATION CENTER'),
  ('design-control', 'DESIGN CONTROL'),
  ('navigation-control', 'NAVIGATION CONTROL'),
  ('homepage-control', 'HOMEPAGE CONTROL'),
  ('notification-center', 'NOTIFICATION CENTER'),
  ('support-center', 'SUPPORT CENTER'),
  ('moderation-center', 'MODERATION CENTER'),
  ('security-center', 'SECURITY CENTER'),
  ('audit-center', 'AUDIT CENTER'),
  ('session-control', 'SESSION CONTROL'),
  ('privacy-center', 'PRIVACY CENTER'),
  ('analytics-center', 'ANALYTICS CENTER'),
  ('report-center', 'REPORT CENTER'),
  ('system-health', 'SYSTEM HEALTH'),
  ('backup-center', 'BACKUP CENTER'),
  ('release-center', 'RELEASE CENTER'),
  ('feature-control', 'FEATURE CONTROL'),
  ('maintenance-center', 'MAINTENANCE CENTER'),
  ('resource-control', 'RESOURCE CONTROL'),
  ('platform-settings', 'PLATFORM SETTINGS');

create table lc_admin.grants (
  account_id uuid not null references auth.users(id) on delete cascade,
  role_name text not null check (role_name in ('owner', 'super-admin', 'system-admin', 'security-admin', 'content-admin', 'education-admin', 'legal-expert', 'ai-admin', 'moderator', 'support-admin', 'analyst', 'auditor')),
  module_slug text not null references lc_admin.modules(slug),
  expires_at timestamptz not null,
  primary key (account_id, role_name, module_slug)
);

alter table lc_admin.grants enable row level security;
alter table lc_admin.modules enable row level security;
revoke all on all tables in schema lc_admin from public, anon, authenticated;

create function public.lc_my_admin_modules()
returns table (slug text, title text)
language sql stable security definer set search_path = ''
as $$
  select distinct m.slug, m.title from lc_admin.modules m
  join lc_admin.grants g on g.module_slug = m.slug
  where g.account_id = auth.uid() and g.expires_at > now()
    and auth.jwt()->>'aal' = 'aal2'
  order by m.title
$$;
revoke all on function public.lc_my_admin_modules() from public, anon;
grant execute on function public.lc_my_admin_modules() to authenticated;
