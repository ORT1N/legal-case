-- STAGING ONLY. Run only together with rollback of the staging client feature.
-- Existing learner positions remain; only the additive timestamp/index are removed.
drop index if exists public.v1_learning_position_updated_at_idx;
alter table public.v1_learning_position drop column if exists updated_at;
