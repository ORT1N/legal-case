create table public.v1_academy_exam_result (
  user_id uuid not null references auth.users(id) on delete cascade,
  attempt_id uuid not null,
  category text not null check (category ~ '^[A-Za-z0-9_-]{1,64}$'),
  score smallint not null check (score between 0 and 100),
  completed_at timestamptz not null,
  primary key (user_id, attempt_id)
);

alter table public.v1_academy_exam_result enable row level security;
revoke all on public.v1_academy_exam_result from public, anon;
grant select, insert, delete on public.v1_academy_exam_result to authenticated;

create policy v1_academy_exam_result_select_own
  on public.v1_academy_exam_result for select to authenticated
  using ((select auth.uid()) = user_id and (select legal_case_private.has_active_learner_session()));
create policy v1_academy_exam_result_insert_own
  on public.v1_academy_exam_result for insert to authenticated
  with check ((select auth.uid()) = user_id and (select legal_case_private.has_active_learner_session()));
create policy v1_academy_exam_result_delete_own
  on public.v1_academy_exam_result for delete to authenticated
  using ((select auth.uid()) = user_id and (select legal_case_private.has_active_learner_session()));

create index v1_academy_exam_result_recent_idx
  on public.v1_academy_exam_result(user_id, completed_at desc);
