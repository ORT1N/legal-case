import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const migration = read('../supabase/migrations/20261207083036_restrict_exam_result_grants.sql');
const stagingRollback = read('../supabase/rollback/20261207083036_restrict_exam_result_grants.staging.rollback.sql');
const productionRollback = read('../supabase/rollback/20261207083036_restrict_exam_result_grants.production.rollback.sql');
const client = read('../academy-cloud-progress.mjs');

test('cloud exam-result sync retains only the authenticated operations it uses', () => {
  assert.match(migration, /revoke all on table public\.v1_academy_exam_result from public, anon, authenticated/i);
  assert.match(migration, /grant select, insert, delete on table public\.v1_academy_exam_result to authenticated/i);
  assert.doesNotMatch(migration, /grant\s+(all|update|truncate|references|trigger)\b/i);
  assert.match(client, /\.from\('v1_academy_exam_result'\)[\s\S]{0,180}\.upsert/);
  assert.match(client, /\.from\('v1_academy_exam_result'\)[\s\S]{0,120}\.select/);
  assert.match(client, /\.from\('v1_academy_exam_result'\)[\s\S]{0,120}\.delete/);
  assert.doesNotMatch(migration, /drop table|delete from public\.v1_academy_exam_result|truncate\s+public\.v1_academy_exam_result/i);
});

test('exam-result rollbacks are explicit and guarded against accidental TRUNCATE reintroduction', () => {
  for (const [rollback, environment] of [[stagingRollback,'STAGING ONLY'],[productionRollback,'PRODUCTION ONLY']]) {
    assert.match(rollback, new RegExp(environment));
    assert.match(rollback, /allow_unsafe_exam_grants_rollback/);
    assert.match(rollback, /raise exception/i);
    assert.match(rollback, /execute 'grant all privileges on table public\.v1_academy_exam_result to authenticated'/i);
  }
});
