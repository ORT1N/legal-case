-- Private, authenticated help tickets for platform use, unrelated to CAMPUS.
create table lc_admin.support_tickets (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references auth.users(id) on delete cascade,
  category text not null check (category in ('technical', 'account', 'accessibility', 'content')),
  subject text not null check (length(trim(subject)) between 5 and 120),
  status text not null default 'open' check (status in ('open', 'answered', 'closed')),
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp()
);
create index support_tickets_requester_updated_idx on lc_admin.support_tickets(requester_id, updated_at desc);
create index support_tickets_queue_idx on lc_admin.support_tickets(status, updated_at desc);

create table lc_admin.support_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references lc_admin.support_tickets(id) on delete cascade,
  author_id uuid references auth.users(id) on delete set null,
  author_kind text not null check (author_kind in ('requester', 'support')),
  body text not null check (length(trim(body)) between 20 and 2000),
  created_at timestamptz not null default clock_timestamp()
);
create index support_messages_ticket_created_idx on lc_admin.support_messages(ticket_id, created_at);

alter table lc_admin.support_tickets enable row level security;
alter table lc_admin.support_messages enable row level security;
revoke all on lc_admin.support_tickets, lc_admin.support_messages from public, anon, authenticated;

alter table lc_admin.audit_events
  drop constraint audit_events_action_check;
alter table lc_admin.audit_events
  add constraint audit_events_action_check check (action in (
    'translation.draft_saved', 'session.others_revoke_requested',
    'support.ticket_created', 'support.requester_replied', 'support.requester_closed',
    'support.ticket_deleted', 'support.agent_replied', 'support.status_changed'
  ));

create or replace function lc_admin.require_support_access()
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := auth.uid();
begin
  if v_actor is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (select 1 from auth.users u where u.id=v_actor and (u.banned_until is null or u.banned_until<=now()))
    or not exists (select 1 from public.lc_my_admin_modules() m where m.slug='support-center') then
    raise insufficient_privilege;
  end if;
  return v_actor;
end;
$$;
revoke all on function lc_admin.require_support_access() from public, anon, authenticated;

create or replace function public.lc_support_ticket_create(p_locale text,p_category text,p_subject text,p_body text)
returns table(ticket_id uuid,status text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid:=auth.uid(); v_id uuid:=gen_random_uuid(); v_count integer;
begin
  if v_actor is null or auth.jwt()->>'is_anonymous'='true' then raise insufficient_privilege; end if;
  if p_locale not in ('kk','ru','en') or p_category not in ('technical','account','accessibility','content')
    or length(trim(coalesce(p_subject,''))) not between 5 and 120
    or length(trim(coalesce(p_body,''))) not between 20 and 2000
    or length(regexp_replace(coalesce(p_subject,'')||' '||coalesce(p_body,''),'[^0-9]','','g'))>=12 then
    raise check_violation using message='Invalid support request';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(v_actor::text,0));
  select count(*) into v_count from lc_admin.support_tickets t where t.requester_id=v_actor and t.created_at>now()-interval '24 hours';
  if v_count>=5 or (select count(*) from lc_admin.support_tickets t where t.requester_id=v_actor and t.status<>'closed')>=3 then
    raise insufficient_privilege using message='Support request limit reached';
  end if;
  insert into lc_admin.support_tickets(id,requester_id,category,subject) values(v_id,v_actor,p_category,trim(p_subject));
  insert into lc_admin.support_messages(ticket_id,author_id,author_kind,body) values(v_id,v_actor,'requester',trim(p_body));
  insert into lc_admin.audit_events(actor_id,action,resource_key,locale,revision)
    values(v_actor,'support.ticket_created','support.'||v_id::text,p_locale,1);
  return query select v_id,'open'::text;
end;
$$;

create or replace function public.lc_support_ticket_list_mine()
returns table(ticket_id uuid,category text,subject text,status text,created_at timestamptz,updated_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null or auth.jwt()->>'is_anonymous'='true' then raise insufficient_privilege; end if;
  return query select t.id,t.category,t.subject,t.status,t.created_at,t.updated_at
    from lc_admin.support_tickets t where t.requester_id=auth.uid() order by t.updated_at desc limit 50;
end;
$$;

create or replace function public.lc_support_ticket_messages_mine(p_ticket_id uuid)
returns table(message_id uuid,author_kind text,body text,created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if auth.uid() is null or auth.jwt()->>'is_anonymous'='true' then raise insufficient_privilege; end if;
  if not exists(select 1 from lc_admin.support_tickets t where t.id=p_ticket_id and t.requester_id=auth.uid()) then raise insufficient_privilege; end if;
  return query select m.id,m.author_kind,m.body,m.created_at from lc_admin.support_messages m where m.ticket_id=p_ticket_id order by m.created_at limit 200;
end;
$$;

create or replace function public.lc_support_ticket_reply_mine(p_ticket_id uuid,p_locale text,p_body text)
returns table(ticket_id uuid,status text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid:=auth.uid(); v_status text; v_messages integer; v_recent integer;
begin
  if v_actor is null or auth.jwt()->>'is_anonymous'='true' then raise insufficient_privilege; end if;
  if p_locale not in ('kk','ru','en') or length(trim(coalesce(p_body,''))) not between 20 and 2000
    or length(regexp_replace(coalesce(p_body,''),'[^0-9]','','g'))>=12 then raise check_violation using message='Invalid support reply'; end if;
  update lc_admin.support_tickets t set status='open',updated_at=clock_timestamp()
    where t.id=p_ticket_id and t.requester_id=v_actor and t.status in ('open','answered') returning t.status into v_status;
  if v_status is null then raise insufficient_privilege using message='Ticket is unavailable'; end if;
  perform pg_advisory_xact_lock(hashtextextended(v_actor::text,0));
  select count(*) into v_messages from lc_admin.support_messages m where m.ticket_id=p_ticket_id;
  select count(*) into v_recent from lc_admin.support_messages m where m.author_id=v_actor and m.author_kind='requester' and m.created_at>now()-interval '24 hours';
  if v_messages>=200 or v_recent>=10 then raise insufficient_privilege using message='Support reply limit reached'; end if;
  insert into lc_admin.support_messages(ticket_id,author_id,author_kind,body) values(p_ticket_id,v_actor,'requester',trim(p_body));
  insert into lc_admin.audit_events(actor_id,action,resource_key,locale,revision)
    values(v_actor,'support.requester_replied','support.'||p_ticket_id::text,p_locale,1);
  return query select p_ticket_id,v_status;
end;
$$;

create or replace function public.lc_support_ticket_close_mine(p_ticket_id uuid,p_locale text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_actor uuid:=auth.uid();
begin
  if v_actor is null or auth.jwt()->>'is_anonymous'='true' or p_locale not in ('kk','ru','en') then raise insufficient_privilege; end if;
  update lc_admin.support_tickets t set status='closed',updated_at=clock_timestamp()
    where t.id=p_ticket_id and t.requester_id=v_actor and t.status in ('open','answered');
  if not found then raise insufficient_privilege using message='Ticket is unavailable'; end if;
  insert into lc_admin.audit_events(actor_id,action,resource_key,locale,revision)
    values(v_actor,'support.requester_closed','support.'||p_ticket_id::text,p_locale,1);
  return true;
end;
$$;

create or replace function public.lc_support_ticket_delete_mine(p_ticket_id uuid,p_locale text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_actor uuid:=auth.uid();
begin
  if v_actor is null or auth.jwt()->>'is_anonymous'='true' or p_locale not in ('kk','ru','en') then raise insufficient_privilege; end if;
  if not exists(select 1 from lc_admin.support_tickets t where t.id=p_ticket_id and t.requester_id=v_actor and t.status='closed') then
    raise insufficient_privilege using message='Only a closed ticket can be deleted';
  end if;
  insert into lc_admin.audit_events(actor_id,action,resource_key,locale,revision)
    values(v_actor,'support.ticket_deleted','support.'||p_ticket_id::text,p_locale,1);
  delete from lc_admin.support_tickets t where t.id=p_ticket_id and t.requester_id=v_actor and t.status='closed';
  if not found then raise serialization_failure using message='Ticket changed'; end if;
  return true;
end;
$$;

create or replace function public.lc_admin_support_ticket_list()
returns table(ticket_id uuid,requester_id uuid,category text,subject text,status text,created_at timestamptz,updated_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform lc_admin.require_support_access();
  return query select t.id,t.requester_id,t.category,t.subject,t.status,t.created_at,t.updated_at
    from lc_admin.support_tickets t order by (t.status='closed'),t.updated_at desc limit 100;
end;
$$;

create or replace function public.lc_admin_support_ticket_messages(p_ticket_id uuid)
returns table(message_id uuid,author_kind text,body text,created_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform lc_admin.require_support_access();
  if not exists(select 1 from lc_admin.support_tickets t where t.id=p_ticket_id) then raise no_data_found; end if;
  return query select m.id,m.author_kind,m.body,m.created_at from lc_admin.support_messages m where m.ticket_id=p_ticket_id order by m.created_at limit 200;
end;
$$;

create or replace function public.lc_admin_support_ticket_reply(p_ticket_id uuid,p_locale text,p_body text)
returns table(ticket_id uuid,status text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid:=lc_admin.require_support_access(); v_status text; v_messages integer;
begin
  if p_locale not in ('kk','ru','en') or length(trim(coalesce(p_body,''))) not between 20 and 2000
    or length(regexp_replace(coalesce(p_body,''),'[^0-9]','','g'))>=12 then raise check_violation using message='Invalid support reply'; end if;
  update lc_admin.support_tickets t set status='answered',updated_at=clock_timestamp()
    where t.id=p_ticket_id and t.status in ('open','answered') returning t.status into v_status;
  if v_status is null then raise insufficient_privilege using message='Ticket is unavailable'; end if;
  select count(*) into v_messages from lc_admin.support_messages m where m.ticket_id=p_ticket_id;
  if v_messages>=200 then raise insufficient_privilege using message='Support conversation limit reached'; end if;
  insert into lc_admin.support_messages(ticket_id,author_id,author_kind,body) values(p_ticket_id,v_actor,'support',trim(p_body));
  insert into lc_admin.audit_events(actor_id,action,resource_key,locale,revision)
    values(v_actor,'support.agent_replied','support.'||p_ticket_id::text,p_locale,1);
  return query select p_ticket_id,v_status;
end;
$$;

create or replace function public.lc_admin_support_ticket_set_status(p_ticket_id uuid,p_locale text,p_status text)
returns table(ticket_id uuid,status text)
language plpgsql security definer set search_path = '' as $$
declare v_actor uuid:=lc_admin.require_support_access(); v_status text;
begin
  if p_locale not in ('kk','ru','en') or p_status not in ('open','closed') then raise check_violation using message='Invalid support status'; end if;
  update lc_admin.support_tickets t set status=p_status,updated_at=clock_timestamp()
    where t.id=p_ticket_id and t.status is distinct from p_status returning t.status into v_status;
  if v_status is null then raise no_data_found; end if;
  insert into lc_admin.audit_events(actor_id,action,resource_key,locale,revision)
    values(v_actor,'support.status_changed','support.'||p_ticket_id::text,p_locale,1);
  return query select p_ticket_id,v_status;
end;
$$;

revoke all on function public.lc_support_ticket_create(text,text,text,text) from public,anon;
revoke all on function public.lc_support_ticket_list_mine() from public,anon;
revoke all on function public.lc_support_ticket_messages_mine(uuid) from public,anon;
revoke all on function public.lc_support_ticket_reply_mine(uuid,text,text) from public,anon;
revoke all on function public.lc_support_ticket_close_mine(uuid,text) from public,anon;
revoke all on function public.lc_support_ticket_delete_mine(uuid,text) from public,anon;
revoke all on function public.lc_admin_support_ticket_list() from public,anon;
revoke all on function public.lc_admin_support_ticket_messages(uuid) from public,anon;
revoke all on function public.lc_admin_support_ticket_reply(uuid,text,text) from public,anon;
revoke all on function public.lc_admin_support_ticket_set_status(uuid,text,text) from public,anon;
grant execute on function public.lc_support_ticket_create(text,text,text,text) to authenticated;
grant execute on function public.lc_support_ticket_list_mine() to authenticated;
grant execute on function public.lc_support_ticket_messages_mine(uuid) to authenticated;
grant execute on function public.lc_support_ticket_reply_mine(uuid,text,text) to authenticated;
grant execute on function public.lc_support_ticket_close_mine(uuid,text) to authenticated;
grant execute on function public.lc_support_ticket_delete_mine(uuid,text) to authenticated;
grant execute on function public.lc_admin_support_ticket_list() to authenticated;
grant execute on function public.lc_admin_support_ticket_messages(uuid) to authenticated;
grant execute on function public.lc_admin_support_ticket_reply(uuid,text,text) to authenticated;
grant execute on function public.lc_admin_support_ticket_set_status(uuid,text,text) to authenticated;
