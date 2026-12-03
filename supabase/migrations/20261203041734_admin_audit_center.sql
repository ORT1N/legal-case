-- Private, append-only event history for the first live admin mutation surface.
create table if not exists lc_admin.audit_events (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default clock_timestamp(),
  actor_id uuid not null,
  action text not null check (action = 'translation.draft_saved'),
  resource_key text not null check (resource_key ~ '^[a-z][a-z0-9_.-]{0,119}$'),
  locale text not null check (locale in ('kk', 'ru', 'en')),
  revision integer not null check (revision > 0)
);

alter table lc_admin.audit_events enable row level security;
revoke all on lc_admin.audit_events from public, anon, authenticated;
revoke all on sequence lc_admin.audit_events_id_seq from public, anon, authenticated;

create or replace function lc_admin.record_translation_revision_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into lc_admin.audit_events(actor_id, action, resource_key, locale, revision)
  values (new.author, 'translation.draft_saved', new.resource_key, new.locale, new.revision);
  return new;
end;
$$;

revoke all on function lc_admin.record_translation_revision_event() from public, anon, authenticated;

drop trigger if exists translation_revision_audit_insert on lc_admin.translation_revisions;
create trigger translation_revision_audit_insert
after insert on lc_admin.translation_revisions
for each row execute function lc_admin.record_translation_revision_event();

create or replace function public.lc_admin_audit_history(p_limit integer default 50, p_before_id text default null)
returns table(id text, occurred_at timestamptz, actor_id uuid, action text, resource_key text, locale text, revision integer)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_before_id is not null and p_before_id !~ '^[1-9][0-9]{0,18}$' then
    raise invalid_parameter_value using message = 'Invalid audit cursor';
  end if;

  if auth.uid() is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (
      select 1 from auth.users u
      where u.id = auth.uid() and (u.banned_until is null or u.banned_until <= now())
    )
    or not exists (
      select 1 from public.lc_my_admin_modules() m where m.slug = 'audit-center'
    ) then
    raise insufficient_privilege;
  end if;

  return query
    select e.id::text, e.occurred_at, e.actor_id, e.action, e.resource_key, e.locale, e.revision
    from lc_admin.audit_events e
    where p_before_id is null or e.id::numeric < p_before_id::numeric
    order by e.id desc
    limit greatest(1, least(coalesce(p_limit, 50), 100));
end;
$$;

revoke all on function public.lc_admin_audit_history(integer, text) from public, anon;
grant execute on function public.lc_admin_audit_history(integer, text) to authenticated;
