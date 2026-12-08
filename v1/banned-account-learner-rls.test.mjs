import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('learner RLS session guard rejects accounts with an active Supabase Auth ban', () => {
  const migration = read('supabase/migrations/20261208092159_prevent_banned_sessions_from_learner_rls.sql');
  const rollback = read('supabase/rollback/20261208092159_prevent_banned_sessions_from_learner_rls.rollback.sql');
  const original = read('supabase/migrations/20261201152455_v1_progress_require_active_session.sql');

  assert.match(migration, /create or replace function legal_case_private\.has_active_learner_session\(\)/i);
  assert.match(migration, /learner\.banned_until is null or learner\.banned_until <= statement_timestamp\(\)/i);
  assert.match(migration, /security definer[\s\S]*set search_path = ''/i);
  assert.match(migration, /revoke execute[\s\S]*from public, anon, authenticated/i);
  assert.match(migration, /grant execute[\s\S]*to authenticated/i);
  assert.doesNotMatch(migration, /drop table|truncate|delete from|update\s+auth\./i);
  assert.match(original, /create function legal_case_private\.has_active_learner_session\(\)/i);
  assert.match(rollback, /create or replace function legal_case_private\.has_active_learner_session\(\)/i);
  assert.doesNotMatch(rollback, /learner\.banned_until/);
});
