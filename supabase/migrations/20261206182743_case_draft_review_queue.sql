-- Give independent reviewers a minimal, private inbox of actionable latest revisions.
create index case_draft_reviews_pending_queue_idx
  on lc_admin.case_draft_reviews(submitted_at, draft_id, revision)
  where status = 'pending';

create function public.lc_admin_case_draft_review_queue()
returns table(
  draft_id uuid,
  revision integer,
  source_case_id text,
  category text,
  title jsonb,
  submitted_at timestamptz
)
language plpgsql stable security definer set search_path = '' as $$
declare
  v_actor uuid := lc_admin.require_case_draft_review_access();
begin
  if not exists (
    select 1 from lc_admin.grants g where g.account_id = v_actor
      and g.module_slug = 'case-management'
      and g.role_name in ('owner', 'legal-expert')
      and g.expires_at > now()
  ) then
    raise insufficient_privilege;
  end if;

  return query
    select r.draft_id, r.revision, d.source_case_id,
      d.payload ->> 'category', d.payload -> 'title', r.submitted_at
    from lc_admin.case_draft_reviews r
    join lc_admin.case_draft_revisions d
      on d.draft_id = r.draft_id and d.revision = r.revision
    where r.status = 'pending'
      and d.state = 'draft'
      and r.submitted_by <> v_actor
      and d.author_id <> v_actor
      and r.revision = (
        select max(latest.revision)
        from lc_admin.case_draft_revisions latest
        where latest.draft_id = r.draft_id
      )
    order by r.submitted_at, r.draft_id
    limit 100;
end;
$$;

revoke all on function public.lc_admin_case_draft_review_queue() from public, anon, authenticated;
grant execute on function public.lc_admin_case_draft_review_queue() to authenticated;
