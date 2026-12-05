-- Reversible in place: archive messages instead of deleting them.
create table lc_admin.site_notifications (
  id uuid primary key default gen_random_uuid(),
  title_kk text not null,
  title_ru text not null,
  title_en text not null,
  body_kk text not null,
  body_ru text not null,
  body_en text not null,
  severity text not null default 'info' check (severity in ('info', 'warning', 'critical')),
  link_path text check (link_path is null or link_path ~ '^/[A-Za-z0-9/_-]*(\?[A-Za-z0-9_=&%-]*)?(#[A-Za-z0-9_-]*)?$'),
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  revision integer not null default 1 check (revision > 0),
  created_by uuid not null,
  updated_by uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (length(trim(title_kk)) between 1 and 120 and length(trim(title_ru)) between 1 and 120 and length(trim(title_en)) between 1 and 120),
  check (length(trim(body_kk)) between 1 and 2000 and length(trim(body_ru)) between 1 and 2000 and length(trim(body_en)) between 1 and 2000),
  check (ends_at is null or ends_at > starts_at),
  check (status <> 'published' or ends_at is not null)
);

alter table lc_admin.site_notifications enable row level security;
revoke all on lc_admin.site_notifications from public, anon, authenticated;
grant usage on schema lc_admin to anon, authenticated;
grant select (id,title_kk,title_ru,title_en,body_kk,body_ru,body_en,severity,link_path,starts_at,ends_at,status) on lc_admin.site_notifications to anon, authenticated;
create policy public_reads_live_notifications on lc_admin.site_notifications
  for select to anon, authenticated
  using (status='published' and starts_at <= now() and ends_at > now());

create table lc_admin.notification_events (
  id bigint generated always as identity primary key,
  notification_id uuid not null,
  actor_id uuid not null,
  action text not null check (action in ('notification.draft_saved', 'notification.published', 'notification.archived', 'notification.restored')),
  revision integer not null check (revision > 0),
  occurred_at timestamptz not null default clock_timestamp()
);
alter table lc_admin.notification_events enable row level security;
revoke all on lc_admin.notification_events from public, anon, authenticated;
revoke all on sequence lc_admin.notification_events_id_seq from public, anon, authenticated;

create or replace function lc_admin.require_notification_access()
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := auth.uid();
begin
  if v_actor is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (select 1 from auth.users u where u.id = v_actor and (u.banned_until is null or u.banned_until <= now()))
    or not exists (select 1 from public.lc_my_admin_modules() m where m.slug = 'notification-center') then
    raise insufficient_privilege;
  end if;
  return v_actor;
end;
$$;
revoke all on function lc_admin.require_notification_access() from public, anon, authenticated;

create or replace function public.lc_admin_notification_list()
returns table(id uuid,title_kk text,title_ru text,title_en text,body_kk text,body_ru text,body_en text,severity text,link_path text,starts_at timestamptz,ends_at timestamptz,status text,revision integer,updated_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform lc_admin.require_notification_access();
  return query select n.id,n.title_kk,n.title_ru,n.title_en,n.body_kk,n.body_ru,n.body_en,n.severity,n.link_path,n.starts_at,n.ends_at,n.status,n.revision,n.updated_at
    from lc_admin.site_notifications n order by n.updated_at desc limit 100;
end;
$$;
revoke all on function public.lc_admin_notification_list() from public, anon;
grant execute on function public.lc_admin_notification_list() to authenticated;

create or replace function public.lc_admin_notification_save(
  p_id uuid, p_expected_revision integer, p_title_kk text, p_title_ru text, p_title_en text,
  p_body_kk text, p_body_ru text, p_body_en text, p_severity text, p_link_path text,
  p_starts_at timestamptz, p_ends_at timestamptz, p_action text
)
returns table(id uuid,revision integer,status text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_notification_access(); v_id uuid := coalesce(p_id, gen_random_uuid()); v_revision integer;
begin
  if p_action is null or p_action not in ('draft', 'publish', 'archive', 'restore') or (p_action in ('archive','restore') and p_id is null) then raise invalid_parameter_value; end if;
  if p_title_kk is null or p_title_ru is null or p_title_en is null or p_body_kk is null or p_body_ru is null or p_body_en is null
    or length(trim(p_title_kk)) not between 1 and 120 or length(trim(p_title_ru)) not between 1 and 120 or length(trim(p_title_en)) not between 1 and 120
    or length(trim(p_body_kk)) not between 1 and 2000 or length(trim(p_body_ru)) not between 1 and 2000 or length(trim(p_body_en)) not between 1 and 2000
    or p_severity not in ('info', 'warning', 'critical')
    or (p_link_path is not null and p_link_path !~ '^/[A-Za-z0-9/_-]*(\?[A-Za-z0-9_=&%-]*)?(#[A-Za-z0-9_-]*)?$')
    or p_starts_at is null or (p_ends_at is not null and p_ends_at <= p_starts_at)
    or (p_action = 'publish' and (p_ends_at is null or p_ends_at <= now())) then raise check_violation using message = 'Invalid notification fields'; end if;

  if p_id is null then
    insert into lc_admin.site_notifications(id,title_kk,title_ru,title_en,body_kk,body_ru,body_en,severity,link_path,starts_at,ends_at,status,created_by,updated_by)
      values(v_id,trim(p_title_kk),trim(p_title_ru),trim(p_title_en),trim(p_body_kk),trim(p_body_ru),trim(p_body_en),p_severity,p_link_path,p_starts_at,p_ends_at,case when p_action='publish' then 'published' else 'draft' end,v_actor,v_actor)
      returning site_notifications.revision into v_revision;
  else
    update lc_admin.site_notifications n set title_kk=trim(p_title_kk),title_ru=trim(p_title_ru),title_en=trim(p_title_en),body_kk=trim(p_body_kk),body_ru=trim(p_body_ru),body_en=trim(p_body_en),severity=p_severity,link_path=p_link_path,starts_at=p_starts_at,ends_at=p_ends_at,status=case when p_action='archive' then 'archived' when p_action='publish' then 'published' else 'draft' end,revision=n.revision+1,updated_by=v_actor,updated_at=now()
      where n.id=p_id and n.revision=p_expected_revision and (n.status <> 'archived' or p_action='restore') returning n.revision into v_revision;
    if v_revision is null then raise serialization_failure using message = 'Notification changed or is unavailable'; end if;
  end if;
  insert into lc_admin.notification_events(notification_id,actor_id,action,revision)
    values(v_id,v_actor,case p_action when 'publish' then 'notification.published' when 'archive' then 'notification.archived' when 'restore' then 'notification.restored' else 'notification.draft_saved' end,v_revision);
  return query select v_id,v_revision,case when p_action='publish' then 'published' when p_action='archive' then 'archived' else 'draft' end;
end;
$$;
revoke all on function public.lc_admin_notification_save(uuid,integer,text,text,text,text,text,text,text,text,timestamptz,timestamptz,text) from public, anon;
grant execute on function public.lc_admin_notification_save(uuid,integer,text,text,text,text,text,text,text,text,timestamptz,timestamptz,text) to authenticated;

create or replace view public.site_notifications with (security_barrier = true, security_invoker = true) as
select id,title_kk,title_ru,title_en,body_kk,body_ru,body_en,severity,link_path,starts_at,ends_at
from lc_admin.site_notifications where status='published' and starts_at <= now() and ends_at > now();
grant select on public.site_notifications to anon, authenticated;
