-- Preserve support history and audit entries during rollback. Disable RPCs first;
-- ticket tables can only be removed later after explicit export/retention review.
drop function if exists public.lc_support_ticket_create(text,text,text,text);
drop function if exists public.lc_support_ticket_list_mine();
drop function if exists public.lc_support_ticket_messages_mine(uuid);
drop function if exists public.lc_support_ticket_reply_mine(uuid,text,text);
drop function if exists public.lc_support_ticket_close_mine(uuid,text);
drop function if exists public.lc_support_ticket_delete_mine(uuid,text);
drop function if exists public.lc_admin_support_ticket_list();
drop function if exists public.lc_admin_support_ticket_messages(uuid);
drop function if exists public.lc_admin_support_ticket_reply(uuid,text,text);
drop function if exists public.lc_admin_support_ticket_set_status(uuid,text,text);
drop function if exists lc_admin.require_support_access();
