-- Disable Maintenance Center without deleting any planned-work notices.
drop function if exists public.lc_admin_maintenance_notice_save(uuid, integer, text, text, text, text, text, text, text, text, timestamptz, timestamptz, text);
drop function if exists public.lc_admin_maintenance_notice_list();
drop function if exists lc_admin.require_maintenance_access();

-- Keep the additive `kind` column and expanded event check constraint so any
-- archived or published notices remain intact and can be restored later.
