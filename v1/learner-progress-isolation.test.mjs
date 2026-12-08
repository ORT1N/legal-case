import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const sql = readFileSync(new URL('../docs/sql/test-learner-progress-isolation-staging.sql', import.meta.url), 'utf8');

test('staging progress isolation exercise is synthetic, scoped, and rollback-only', () => {
  assert.match(sql, /LEGAL CASE STAGING only/i);
  assert.match(sql, /Never run against PRODUCTION/i);
  assert.match(sql, /^begin;/im);
  assert.match(sql, /^rollback;/im);
  assert.doesNotMatch(sql, /^commit;/im);
  assert.doesNotMatch(sql, /\b(?:truncate|drop table|delete from auth\.users)\b/i);
  assert.match(sql, /example\.invalid/);
});

test('staging progress isolation exercise checks owner data for two distinct accounts', () => {
  for (const relation of ['v1_case_progress', 'v1_learning_position', 'v1_academy_exam_result']) {
    assert.match(sql, new RegExp(`public\\.${relation}`));
  }
  assert.match(sql, /Account B read account A case progress/);
  assert.match(sql, /Account B read account A learning position/);
  assert.match(sql, /Account B read account A exam result/);
  assert.match(sql, /Account B changed account A case progress/);
  assert.match(sql, /Account B deleted account A exam result/);
});

test('staging progress isolation exercise checks the existing-session ban guard and rollback counts', () => {
  assert.match(sql, /banned_until = now\(\) \+ interval '1 hour'/);
  assert.match(sql, /Banned account retained case-progress access through its existing session/);
  assert.match(sql, /Banned account retained learning-position access through its existing session/);
  assert.match(sql, /Banned account retained exam-result access through its existing session/);
  assert.match(sql, /Banned account wrote progress through its existing session/);
  assert.match(sql, /synthetic_users_remaining/);
  assert.match(sql, /progress_rows_remaining/);
  assert.match(sql, /learning_rows_remaining/);
  assert.match(sql, /exam_rows_remaining/);
});
