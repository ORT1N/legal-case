import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('admin foreign-key index migration covers each reported private-schema lookup and is reversible', () => {
  const sql = read('supabase/migrations/20261204232000_admin_foreign_key_indexes.sql');
  const checks = [
    ['lc_admin.access_events', 'request_id', 'access_events_request_id_idx'],
    ['lc_admin.access_requests', 'module_slug', 'access_requests_module_slug_idx'],
    ['lc_admin.grants', 'module_slug', 'grants_module_slug_idx']
  ];
  for (const [table, column, index] of checks) {
    assert.match(sql, new RegExp(`create index if not exists ${index}\\s+on ${table} \\(${column}\\)`, 'i'));
    assert.match(sql, new RegExp(`drop index if exists lc_admin\\.${index}`, 'i'));
  }
  assert.doesNotMatch(sql, /drop table|truncate|delete from|update\s+lc_admin/i);
});
