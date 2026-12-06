-- Export only the current, expert-approved case draft revision.
-- This returns a local release artifact and does not publish or modify the catalog.
create function public.lc_admin_case_draft_approved_export(p_draft_id uuid, p_revision integer)
returns table(draft_id uuid, revision integer, source_case_id text, payload jsonb, reviewed_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
declare
  v_actor uuid := lc_admin.require_case_draft_access();
begin
  if not exists (
    select 1 from lc_admin.grants g
    where g.account_id = v_actor
      and g.module_slug = 'case-management'
      and g.role_name in ('owner', 'content-admin', 'education-admin', 'legal-expert')
      and g.expires_at > now()
  ) then
    raise insufficient_privilege;
  end if;

  return query
    select d.draft_id, d.revision, d.source_case_id, d.payload, r.reviewed_at
    from lc_admin.case_draft_revisions d
    join lc_admin.case_draft_reviews r
      on r.draft_id = d.draft_id and r.revision = d.revision
    where d.draft_id = p_draft_id
      and d.revision = p_revision
      and d.revision = (
        select max(latest.revision)
        from lc_admin.case_draft_revisions latest
        where latest.draft_id = d.draft_id
      )
      and d.state = 'draft'
      and r.status = 'approved';
end;
$$;

revoke all on function public.lc_admin_case_draft_approved_export(uuid, integer) from public, anon, authenticated;
grant execute on function public.lc_admin_case_draft_approved_export(uuid, integer) to authenticated;
