import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const migration = read('../supabase/migrations/20261207082534_align_learning_position_updated_at.sql');
const stagingRollback = read('../supabase/rollback/20261207082534_align_learning_position_updated_at.staging.rollback.sql');
const productionRollback = read('../supabase/rollback/20261207082534_align_learning_position_updated_at.production.rollback.sql');
const client = read('../academy-cloud-progress.mjs');

test('learning-position schema provides the revision column and index required by the client', () => {
  assert.match(migration, /add column if not exists updated_at timestamptz not null default now\(\)/i);
  assert.match(migration, /create index if not exists v1_learning_position_updated_at_idx/i);
  assert.match(client, /\.select\('position,updated_at'\)/);
  assert.match(client, /\.eq\('updated_at',\s*existing\.updated_at\)/);
  assert.doesNotMatch(migration, /delete from|update public\.v1_learning_position|drop table/i);
});

test('environment rollbacks preserve data and do not remove production schema that predated alignment', () => {
  assert.match(stagingRollback, /STAGING ONLY/i);
  assert.match(stagingRollback, /drop index if exists public\.v1_learning_position_updated_at_idx/i);
  assert.match(stagingRollback, /drop column if exists updated_at/i);
  assert.doesNotMatch(stagingRollback, /drop table|delete from|truncate/i);
  assert.match(productionRollback, /PRODUCTION ONLY/i);
  assert.doesNotMatch(productionRollback, /drop index|drop column|drop table|delete from|truncate/i);
});
