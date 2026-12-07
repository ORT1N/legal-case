-- Roll back the application surface but retain the administrator's last
-- published layout and its audit trail for review or a later re-enable.
revoke all on function public.lc_admin_homepage_layout_get() from public, anon, authenticated;
revoke all on function public.lc_admin_homepage_layout_save(jsonb, integer) from public, anon, authenticated;
drop function if exists public.lc_admin_homepage_layout_get();
drop function if exists public.lc_admin_homepage_layout_save(jsonb, integer);

revoke all on public.site_home_layout from public, anon, authenticated;
drop view if exists public.site_home_layout;
drop function if exists lc_admin.require_homepage_control();
drop function if exists lc_admin.validate_homepage_layout(jsonb);
drop policy if exists public_reads_homepage_layout on lc_admin.homepage_layouts;
revoke all on lc_admin.homepage_layouts from public, anon, authenticated;
revoke select (id, layout, revision, updated_at) on lc_admin.homepage_layouts from public, anon, authenticated;
revoke all on lc_admin.homepage_layout_events from public, anon, authenticated;
revoke all on sequence lc_admin.homepage_layout_events_id_seq from public, anon, authenticated;

-- Preserve lc_admin.homepage_layouts, lc_admin.homepage_layout_events and all
-- saved configuration/audit rows. No user, grant, case, or progress data is touched.
