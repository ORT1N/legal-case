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
    or p_payload::text ~ '(^|[^0-9])[0-9]([[:space:]-]*[0-9]){11}([^0-9]|$)' then
    return false;
  end if;

  v_formats := p_payload->'formats';
  if exists (
    select 1 from jsonb_array_elements_text(v_formats) f(value)
    where f.value not in ('multiple-choice','guided-analysis','document','branching')
  ) then return false; end if;

  foreach v_field in array array['title','desc','explanation'] loop
    if jsonb_typeof(p_payload->v_field) is distinct from 'object'
      or ((p_payload->v_field) - array['kk','ru','en']) <> '{}'::jsonb then return false; end if;
    foreach v_locale in array array['kk','ru','en'] loop
      if (p_payload->v_field) ? v_locale and (
        jsonb_typeof(p_payload->v_field->v_locale) is distinct from 'string'
        or length(p_payload->v_field->>v_locale) > 5000
      ) then return false; end if;
    end loop;
  end loop;

  foreach v_locale in array array['kk','ru','en'] loop
    if (p_payload->'options') ? v_locale then
      if jsonb_typeof(p_payload->'options'->v_locale) is distinct from 'array'
        or jsonb_array_length(p_payload->'options'->v_locale) <> 4 then return false; end if;
      for v_item in select value from jsonb_array_elements(p_payload->'options'->v_locale) loop
        if jsonb_typeof(v_item) is distinct from 'string' or length(v_item #>> '{}') > 2000 then
          return false;
        end if;
      end loop;
    end if;
  end loop;
  return true;
exception when others then
  return false;
end;
$$;
revoke all on function lc_admin.valid_case_draft_payload(jsonb) from public, anon, authenticated;