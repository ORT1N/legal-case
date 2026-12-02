-- Stores only a case identifier and the selected answer index for a signed-in
-- learner. Legacy local profiles, IIN, email and names are never copied here.
create table if not exists public.v1_case_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  case_id text not null check (case_id ~ '^[A-Za-z0-9_-]{1,80}$'),
  selected_option smallint not null check (selected_option between 0 and 19),
  updated_at timestamptz not null default now(),
  primary key (user_id, case_id)
);

alter table public.v1_case_progress enable row level security;
revoke all on public.v1_case_progress from public, anon, authenticated;
grant select, insert, update on public.v1_case_progress to authenticated;

drop policy if exists v1_case_progress_select_own on public.v1_case_progress;
create policy v1_case_progress_select_own
  on public.v1_case_progress for select to authenticated
  using (
    (select auth.uid()) = user_id
    and (select legal_case_private.has_active_learner_session())
  );

drop policy if exists v1_case_progress_insert_own on public.v1_case_progress;
create policy v1_case_progress_insert_own
  on public.v1_case_progress for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and (select legal_case_private.has_active_learner_session())
  );

drop policy if exists v1_case_progress_update_own on public.v1_case_progress;
create policy v1_case_progress_update_own
  on public.v1_case_progress for update to authenticated
  using (
    (select auth.uid()) = user_id
    and (select legal_case_private.has_active_learner_session())
  )
  with check (
    (select auth.uid()) = user_id
    and (select legal_case_private.has_active_learner_session())
  );

