create table public.v1_learning_position (
  user_id uuid not null references auth.users(id) on delete cascade,
  module text not null check (module in ('academy','cases','simulator','exam','study')),
  item text not null check (item ~ '^[a-zA-Z0-9_-]{1,80}$'),
  position integer not null check (position between 0 and 100000),
  updated_at timestamptz not null default now(),
  primary key (user_id,module,item)
);
alter table public.v1_learning_position enable row level security;
revoke all on public.v1_learning_position from public, anon;
grant select,insert,update on public.v1_learning_position to authenticated;
create policy own_read on public.v1_learning_position for select to authenticated using ((select auth.uid())=user_id);
create policy own_insert on public.v1_learning_position for insert to authenticated with check ((select auth.uid())=user_id);
create policy own_update on public.v1_learning_position for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create index v1_learning_position_updated_at_idx on public.v1_learning_position(updated_at);
