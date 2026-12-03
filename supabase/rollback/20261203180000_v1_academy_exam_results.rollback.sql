drop policy if exists v1_academy_exam_result_delete_own on public.v1_academy_exam_result;
drop policy if exists v1_academy_exam_result_insert_own on public.v1_academy_exam_result;
drop policy if exists v1_academy_exam_result_select_own on public.v1_academy_exam_result;
revoke all on public.v1_academy_exam_result from authenticated;

-- Keep learner records and the table. Reapply the forward migration to restore access.
