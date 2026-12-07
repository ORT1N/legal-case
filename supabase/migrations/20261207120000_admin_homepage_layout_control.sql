-- Reversible global homepage defaults managed by the protected
-- HOMEPAGE CONTROL module. Existing local preferences remain separate.
create table lc_admin.homepage_layouts (
  id smallint primary key default 1 check (id = 1),
  layout jsonb not null,
  revision integer not null default 1 check (revision > 0),
  updated_by uuid,
  updated_at timestamptz not null default clock_timestamp()
);

insert into lc_admin.homepage_layouts(id, layout)
values (1, '{"version":2,"order":["progress","stats","legal-case","legal-ai","academy","legal-code","legal-shield","legal-help","campus","case-pro","legal-index","arena","university","responsibility","quick-actions","favorites","recommendations","case-day","question-day","news","certificates","feedback","about","updates"],"hidden":[]}');

create table lc_admin.homepage_layout_events (
  id bigint generated always as identity primary key,
  actor_id uuid not null,
  revision integer not null check (revision > 0),
  layout jsonb not null,
  occurred_at timestamptz not null default clock_timestamp()
);

alter table lc_admin.homepage_layouts enable row level security;
alter table lc_admin.homepage_layout_events enable row level security;
revoke all on lc_admin.homepage_layouts, lc_admin.homepage_layout_events from public, anon, authenticated;
revoke all on sequence lc_admin.homepage_layout_events_id_seq from public, anon, authenticated;

grant usage on schema lc_admin to anon, authenticated;
grant select (id, layout, revision, updated_at) on lc_admin.homepage_layouts to anon, authenticated;
create policy public_reads_homepage_layout on lc_admin.homepage_layouts
  for select to anon, authenticated using (id = 1);

create or replace function lc_admin.validate_homepage_layout(p_layout jsonb)
returns void language plpgsql immutable set search_path = '' as $$
declare
  v_count integer;
begin
  if jsonb_typeof(p_layout) is distinct from 'object'
    or p_layout->>'version' is distinct from '2'
    or jsonb_typeof(p_layout->'order') is distinct from 'array'
    or jsonb_typeof(p_layout->'hidden') is distinct from 'array'
    or jsonb_array_length(p_layout->'order') <> 24 then
    raise check_violation using message = 'Invalid homepage layout structure';
  end if;

  select count(distinct value) into v_count from jsonb_array_elements_text(p_layout->'order') as item(value);
  if v_count <> 24 or exists (
    select 1 from jsonb_array_elements_text(p_layout->'order') as item(value)
    where value not in (
      'progress','stats','legal-case','legal-ai','academy','legal-code','legal-shield','legal-help',
      'campus','case-pro','legal-index','arena','university','responsibility','quick-actions',
      'favorites','recommendations','case-day','question-day','news','certificates','feedback','about','updates'
    )
  ) then
    raise check_violation using message = 'Homepage layout must contain each known block once';
  end if;

  if exists (
    select 1 from jsonb_array_elements_text(p_layout->'hidden') as item(value)
    where value not in (
      'progress','stats','legal-case','legal-ai','academy','legal-code','legal-shield','legal-help',
      'campus','case-pro','legal-index','arena','university','responsibility','quick-actions',
      'favorites','recommendations','case-day','question-day','news','certificates','feedback','about','updates'
    ) or value in ('legal-case','academy')
  ) then
    raise check_violation using message = 'Unknown or required homepage block cannot be hidden';
  end if;
end;
$$;
revoke all on function lc_admin.validate_homepage_layout(jsonb) from public, anon, authenticated;

create or replace function lc_admin.require_homepage_control()
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := auth.uid();
begin
  if v_actor is null
    or auth.jwt()->>'aal' is distinct from 'aal2'
    or not legal_case_private.has_active_learner_session()
    or not exists (select 1 from auth.users u where u.id = v_actor and (u.banned_until is null or u.banned_until <= now()))
    or not exists (select 1 from public.lc_my_admin_modules() m where m.slug = 'homepage-control') then
    raise insufficient_privilege;
  end if;
  return v_actor;
end;
$$;
revoke all on function lc_admin.require_homepage_control() from public, anon, authenticated;

create or replace function public.lc_admin_homepage_layout_get()
returns table(layout jsonb, revision integer, updated_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  perform lc_admin.require_homepage_control();
  return query select h.layout, h.revision, h.updated_at from lc_admin.homepage_layouts h where h.id = 1;
end;
$$;
revoke all on function public.lc_admin_homepage_layout_get() from public, anon;
grant execute on function public.lc_admin_homepage_layout_get() to authenticated;

create or replace function public.lc_admin_homepage_layout_save(p_layout jsonb, p_expected_revision integer)
returns table(revision integer, updated_at timestamptz)
language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := lc_admin.require_homepage_control();
  v_current lc_admin.homepage_layouts%rowtype;
  v_revision integer;
  v_updated_at timestamptz;
begin
  perform lc_admin.validate_homepage_layout(p_layout);
  if p_expected_revision is null or p_expected_revision < 1 then
    raise invalid_parameter_value using message = 'Expected revision is required';
  end if;
  select * into v_current from lc_admin.homepage_layouts h where h.id = 1 for update;
  if not found or v_current.revision <> p_expected_revision then
    raise serialization_failure using message = 'Homepage settings changed; reload before saving';
  end if;
  update lc_admin.homepage_layouts h
  set layout = p_layout, revision = h.revision + 1, updated_by = v_actor, updated_at = clock_timestamp()
  where h.id = 1 returning h.revision, h.updated_at into v_revision, v_updated_at;
  insert into lc_admin.homepage_layout_events(actor_id, revision, layout)
  values (v_actor, v_revision, p_layout);
  return query select v_revision, v_updated_at;
end;
$$;
revoke all on function public.lc_admin_homepage_layout_save(jsonb, integer) from public, anon;
grant execute on function public.lc_admin_homepage_layout_save(jsonb, integer) to authenticated;

create or replace view public.site_home_layout with (security_barrier = true, security_invoker = true) as
select layout, revision, updated_at from lc_admin.homepage_layouts where id = 1;
grant select on public.site_home_layout to anon, authenticated;
