-- Safe rollback: stops if published snapshots or new Adilet links exist, so publication data is not erased.
do $$ begin
  if exists (select 1 from public.lc_published_case_releases) then
    raise exception 'Rollback stopped: export or intentionally archive publication history before removing this feature';
  end if;
  if exists (select 1 from lc_admin.case_draft_revisions where payload ? 'lawUrl' and coalesce(payload->>'lawUrl','') <> '') then
    raise exception 'Rollback stopped: case draft Adilet links are in use';
  end if;
end $$;

drop function if exists public.lc_admin_case_publication_list(uuid);
drop function if exists public.lc_admin_case_publication_cancel(uuid);
drop function if exists public.lc_admin_case_draft_archive_release(uuid, integer);
drop function if exists public.lc_admin_case_draft_publish(uuid, integer, timestamptz);
drop function if exists lc_admin.require_case_publication_access();
drop table public.lc_published_case_releases;

drop function public.lc_admin_case_draft_review_capabilities();
create function public.lc_admin_case_draft_review_capabilities()
returns table(can_submit boolean, can_review boolean)
language plpgsql stable security definer set search_path = '' as $$
declare v_actor uuid := lc_admin.require_case_draft_review_access();
begin
  return query select
    exists (select 1 from lc_admin.grants g where g.account_id = v_actor and g.module_slug = 'case-management'
      and g.role_name in ('owner','content-admin','education-admin') and g.expires_at > now()),
    exists (select 1 from lc_admin.grants g where g.account_id = v_actor and g.module_slug = 'case-management'
      and g.role_name in ('owner','legal-expert') and g.expires_at > now());
end;
$$;
revoke all on function public.lc_admin_case_draft_review_capabilities() from public, anon, authenticated;
grant execute on function public.lc_admin_case_draft_review_capabilities() to authenticated;

create or replace function lc_admin.valid_case_draft_payload(p_payload jsonb)
returns boolean language plpgsql immutable set search_path = '' as $$
declare v_field text; v_locale text; v_item jsonb; v_formats jsonb;
begin
  if jsonb_typeof(p_payload) is distinct from 'object'
    or (p_payload - array['category','law','title','desc','options','formats','correct','explanation']) <> '{}'::jsonb
    or jsonb_typeof(p_payload->'category') is distinct from 'string'
    or coalesce(p_payload->>'category','') !~ '^[a-z][a-z0-9_-]{0,59}$'
    or jsonb_typeof(p_payload->'law') is distinct from 'string'
    or length(p_payload->>'law') > 1000
    or jsonb_typeof(p_payload->'correct') is distinct from 'number'
    or coalesce(p_payload->>'correct','') !~ '^[0-3]$'
    or jsonb_typeof(p_payload->'formats') is distinct from 'array'
    or jsonb_array_length(p_payload->'formats') not between 1 and 4
    or jsonb_typeof(p_payload->'options') is distinct from 'object'
    or ((p_payload->'options') - array['kk','ru','en']) <> '{}'::jsonb
    or p_payload::text ~ '(^|[^0-9])[0-9]([[:space:]-]*[0-9]){11}([^0-9]|$)' then return false; end if;
  v_formats := p_payload->'formats';
  if exists (select 1 from jsonb_array_elements_text(v_formats) f(value)
    where f.value not in ('multiple-choice','guided-analysis','document','branching')) then return false; end if;
  foreach v_field in array array['title','desc','explanation'] loop
    if jsonb_typeof(p_payload->v_field) is distinct from 'object'
      or ((p_payload->v_field) - array['kk','ru','en']) <> '{}'::jsonb then return false; end if;
    foreach v_locale in array array['kk','ru','en'] loop
      if (p_payload->v_field) ? v_locale and (jsonb_typeof(p_payload->v_field->v_locale) is distinct from 'string'
        or length(p_payload->v_field->>v_locale) > 5000) then return false; end if;
    end loop;
  end loop;
  foreach v_locale in array array['kk','ru','en'] loop
    if p_payload->'options' ? v_locale then
      if jsonb_typeof(p_payload->'options'->v_locale) is distinct from 'array'
        or jsonb_array_length(p_payload->'options'->v_locale) <> 4 then return false; end if;
      for v_item in select value from jsonb_array_elements(p_payload->'options'->v_locale) loop
        if jsonb_typeof(v_item) is distinct from 'string' or length(v_item #>> '{}') > 2000 then return false; end if;
      end loop;
    end if;
  end loop;
  return true;
exception when others then return false;
end;
$$;
revoke all on function lc_admin.valid_case_draft_payload(jsonb) from public, anon, authenticated;

alter table lc_admin.audit_events drop constraint audit_events_action_check;
alter table lc_admin.audit_events add constraint audit_events_action_check check (action in (
  'translation.draft_saved', 'session.others_revoke_requested',
  'support.ticket_created', 'support.requester_replied', 'support.requester_closed',
  'support.ticket_deleted', 'support.agent_replied', 'support.status_changed',
  'case.draft_saved', 'case.draft_archived', 'case.review_submitted',
  'case.review_approved', 'case.review_changes_requested'
));
