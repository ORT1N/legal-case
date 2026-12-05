-- Schedule and publish reversible notices about planned work without taking
-- the static site offline or changing user data.
alter table lc_admin.site_notifications
  add column kind text not null default 'site'
  check (kind in ('site', 'maintenance'));

alter table lc_admin.notification_events
  drop constraint notification_events_action_check;
alter table lc_admin.notification_events
  add constraint notification_events_action_check
  check (action in (
    'notification.draft_saved', 'notification.published',
    'notification.archived', 'notification.restored',
    'maintenance.draft_saved', 'maintenance.published',
    'maintenance.archived', 'maintenance.restored'
  ));

create or replace function lc_admin.require_maintenance_access()
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := auth.uid();
begin
  if v_actor is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (select 1 from auth.users u where u.id = v_actor and (u.banned_until is null or u.banned_until <= now()))
    or not exists (select 1 from public.lc_my_admin_modules() m where m.slug = 'maintenance-center') then
    raise insufficient_privilege;
  end if;
  return v_actor;
end;
$$;
revoke all on function lc_admin.require_maintenance_access() from public, anon, authenticated;

create or replace function public.lc_admin_maintenance_notice_list()
returns table(id uuid,title_kk text,title_ru text,title_en text,body_kk text,body_ru text,body_en text,severity text,link_path text,starts_at timestamptz,ends_at timestamptz,status text,revision integer,updated_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform lc_admin.require_maintenance_access();
  return query select n.id,n.title_kk,n.title_ru,n.title_en,n.body_kk,n.body_ru,n.body_en,n.severity,n.link_path,n.starts_at,n.ends_at,n.status,n.revision,n.updated_at
    from lc_admin.site_notifications n where n.kind = 'maintenance' order by n.updated_at desc limit 100;
end;
$$;
revoke all on function public.lc_admin_maintenance_notice_list() from public, anon;
grant execute on function public.lc_admin_maintenance_notice_list() to authenticated;

create or replace function public.lc_admin_maintenance_notice_save(
  p_id uuid, p_expected_revision integer, p_title_kk text, p_title_ru text, p_title_en text,
  p_body_kk text, p_body_ru text, p_body_en text, p_severity text, p_link_path text,
  p_starts_at timestamptz, p_ends_at timestamptz, p_action text
)
returns table(id uuid,revision integer,status text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_maintenance_access(); v_id uuid := coalesce(p_id, gen_random_uuid()); v_revision integer;
begin
  if p_action is null or p_action not in ('draft', 'publish', 'archive', 'restore') or (p_action in ('archive','restore') and p_id is null) then raise invalid_parameter_value; end if;
  if p_title_kk is null or p_title_ru is null or p_title_en is null or p_body_kk is null or p_body_ru is null or p_body_en is null
    or length(trim(p_title_kk)) not between 1 and 120 or length(trim(p_title_ru)) not between 1 and 120 or length(trim(p_title_en)) not between 1 and 120
    or length(trim(p_body_kk)) not between 1 and 2000 or length(trim(p_body_ru)) not between 1 and 2000 or length(trim(p_body_en)) not between 1 and 2000
    or p_severity not in ('info', 'warning', 'critical')
    or (p_link_path is not null and p_link_path !~ '^/[A-Za-z0-9/_-]*(\?[A-Za-z0-9_=&%-]*)?(#[A-Za-z0-9_-]*)?$')
    or p_starts_at is null or p_ends_at is null or p_ends_at <= p_starts_at
    or (p_action = 'publish' and p_ends_at <= now()) then raise check_violation using message = 'Invalid maintenance notice fields'; end if;

  if p_id is null then
    insert into lc_admin.site_notifications(id,kind,title_kk,title_ru,title_en,body_kk,body_ru,body_en,severity,link_path,starts_at,ends_at,status,created_by,updated_by)
      values(v_id,'maintenance',trim(p_title_kk),trim(p_title_ru),trim(p_title_en),trim(p_body_kk),trim(p_body_ru),trim(p_body_en),p_severity,p_link_path,p_starts_at,p_ends_at,case when p_action='publish' then 'published' else 'draft' end,v_actor,v_actor)
      returning site_notifications.revision into v_revision;
  else
    update lc_admin.site_notifications n set title_kk=trim(p_title_kk),title_ru=trim(p_title_ru),title_en=trim(p_title_en),body_kk=trim(p_body_kk),body_ru=trim(p_body_ru),body_en=trim(p_body_en),severity=p_severity,link_path=p_link_path,starts_at=p_starts_at,ends_at=p_ends_at,status=case when p_action='archive' then 'archived' when p_action='publish' then 'published' else 'draft' end,revision=n.revision+1,updated_by=v_actor,updated_at=now()
      where n.id=p_id and n.kind='maintenance' and n.revision=p_expected_revision and (n.status <> 'archived' or p_action='restore') returning n.revision into v_revision;
    if v_revision is null then raise serialization_failure using message = 'Maintenance notice changed or is unavailable'; end if;
  end if;
  insert into lc_admin.notification_events(notification_id,actor_id,action,revision)
    values(v_id,v_actor,case p_action when 'publish' then 'maintenance.published' when 'archive' then 'maintenance.archived' when 'restore' then 'maintenance.restored' else 'maintenance.draft_saved' end,v_revision);
  return query select v_id,v_revision,case when p_action='publish' then 'published' when p_action='archive' then 'archived' else 'draft' end;
end;
$$;
revoke all on function public.lc_admin_maintenance_notice_save(uuid,integer,text,text,text,text,text,text,text,text,timestamptz,timestamptz,text) from public, anon;
grant execute on function public.lc_admin_maintenance_notice_save(uuid,integer,text,text,text,text,text,text,text,text,timestamptz,timestamptz,text) to authenticated;

-- Forward rollback: drop the two functions, restore the event check constraint,
-- and drop the kind column only after any maintenance notices are archived/exported.
