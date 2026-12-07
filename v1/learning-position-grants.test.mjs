import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const migration = read('../supabase/migrations/20261207081813_restrict_learning_position_grants.sql');
const productionRollback = read('../supabase/rollback/20261207081813_restrict_learning_position_grants.production.rollback.sql');
const stagingRollback = read('../supabase/rollback/20261207081813_restrict_learning_position_grants.staging.rollback.sql');

test('learning-position browser grants exclude destructive privileges while retaining owner-scoped practice', () => {
  assert.match(migration, /revoke all on table public\.v1_learning_position from public, anon, authenticated/i);
  assert.match(migration, /grant select, insert, update on table public\.v1_learning_position to authenticated/i);
  assert.doesNotMatch(migration, /grant\s+(all|delete|truncate|references|trigger)\b/i);
  assert.doesNotMatch(migration, /drop table|delete from|truncate\s+public\.v1_learning_position/i);
});

test('production privilege rollback is explicit and guarded because it restores pre-existing TRUNCATE access', () => {
  assert.match(productionRollback, /PRODUCTION ONLY/i);
  assert.match(productionRollback, /allow_unsafe_learning_grants_rollback/);
  assert.match(productionRollback, /raise exception/i);
  assert.match(productionRollback, /execute 'grant all privileges on table public\.v1_learning_position to authenticated'/i);
});

test('staging rollback keeps its already-minimal grants and preserves all learner rows', () => {
  assert.match(stagingRollback, /STAGING ONLY/i);
  assert.match(stagingRollback, /revoke all on table public\.v1_learning_position/i);
  assert.match(stagingRollback, /grant select, insert, update on table public\.v1_learning_position/i);
  assert.doesNotMatch(stagingRollback, /drop table|delete from|truncate/i);
});
