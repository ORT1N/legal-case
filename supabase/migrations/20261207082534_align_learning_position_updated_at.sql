-- STAGING historically missed this column although the verified production
-- schema and browser client use it for safe conflict-aware position sync.
-- IF NOT EXISTS keeps this migration safe in PRODUCTION, where it is present.
alter table public.v1_learning_position
  add column if not exists updated_at timestamptz not null default now();

create index if not exists v1_learning_position_updated_at_idx
  on public.v1_learning_position (updated_at);
