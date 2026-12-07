import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mergeAcademyProgress, sanitizeAcademyProgress } from '../academy-local-progress-core.mjs';
import { academyAnswerPayload, mergeAcademyAnswers, planAcademyAnswerSync } from '../academy-answer-sync-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('Academy answer payload contains only owner, case ID, and selected option', () => {
  assert.deepEqual(academyAnswerPayload('user-a', [
    { case_id:'lc-1',selected_option:2,iin:'123456789012',answerText:'private text' },
  ]), [{ user_id:'user-a',case_id:'lc-1',selected_option:2 }]);
  assert.throws(() => academyAnswerPayload('user-a', [{ case_id:'../bad',selected_option:1 }]), TypeError);
  assert.throws(() => academyAnswerPayload('user-a', [{ case_id:'lc-1',selected_option:20 }]), TypeError);
});

test('answer sync separates new answers from conflicts and requires a cloud revision', () => {
  const plan = planAcademyAnswerSync([
    { case_id:'lc-1',selected_option:1 },
    { case_id:'lc-2',selected_option:2 },
    { case_id:'lc-3',selected_option:3 },
  ], [
    { case_id:'lc-1',selected_option:1,updated_at:'2026-12-03T00:00:00Z' },
    { case_id:'lc-2',selected_option:0,updated_at:'2026-12-03T00:00:00Z' },
  ]);
  assert.deepEqual(plan.matching, ['lc-1']);
  assert.deepEqual(plan.localOnly, [{ case_id:'lc-3',selected_option:3 }]);
  assert.deepEqual(plan.conflicts, [{ case_id:'lc-2',selected_option:2,updated_at:'2026-12-03T00:00:00Z' }]);
  assert.throws(() => planAcademyAnswerSync([{ case_id:'lc-2',selected_option:2 }], [
    { case_id:'lc-2',selected_option:0 },
  ]), TypeError);
});

test('restore adds missing answers and preserves different answers already on this device', () => {
  const merged = mergeAcademyAnswers({ 'lc-1':1 }, [
    { case_id:'lc-1',selected_option:0 },
    { case_id:'lc-2',selected_option:2 },
  ]);
  assert.equal(merged.answers['lc-1'], 1);
  assert.equal(merged.answers['lc-2'], 2);
  assert.equal(merged.restored, 1);
  assert.deepEqual(merged.conflicts, ['lc-1']);
});

test('local Academy records validate, merge, and retain answer indexes without answer text', () => {
  const local = sanitizeAcademyProgress({ courses:{labor:{done:['lc-1'],answers:{'lc-1':1,bad:25,'__proto__':4}}} });
  assert.deepEqual(local.courses.labor.answers, { 'lc-1':1 });
  const merged = mergeAcademyProgress(local, { courses:{labor:{answers:{'lc-1':3,'lc-2':2}}} });
  assert.deepEqual(merged.courses.labor.answers, { 'lc-1':1,'lc-2':2 });
  assert.doesNotMatch(JSON.stringify(merged), /answerText|123456789012|private text/);
});

test('Academy answer controls use confirmed Auth, RLS owner filters, and conditional replacements', () => {
  const html = read('academy-preview.html');
  const page = read('academy-preview-v1.5.3.mjs');
  const cloud = read('academy-cloud-progress.mjs');
  const shell = read('sw.js');
  assert.match(html, /id="academyAnswerSyncSave"/);
  assert.match(html, /id="academyAnswerSyncRestore"/);
  assert.match(page, /academyAnswerSyncNote:.*только код кейса и номер выбранного варианта/);
  assert.match(page, /academyAnswerSyncNote:.*Only the case ID and selected option number/);
  assert.match(cloud, /auth\.getUser\(\)/);
  assert.match(cloud, /\.from\('v1_case_progress'\)/);
  assert.match(cloud, /\.eq\('user_id', user\.id\)/);
  assert.match(cloud, /\.eq\('updated_at', row\.updated_at\)/);
  assert.match(cloud, /window\.confirm\(prompt\)/);
  assert.doesNotMatch(cloud, /service[_-]?role|secret[_-]?key/i);
  assert.match(cloud, /async function saveAcademyAnswers\(\)/);
  assert.match(cloud, /async function restoreAcademyAnswers\(\)/);
  assert.doesNotMatch(cloud.slice(cloud.indexOf('async function saveAcademyAnswers'), cloud.indexOf("answerSaveButton.addEventListener")), /\.delete\(/i);
  assert.match(shell, /academy-answer-sync-core\.mjs/);
});

test('Academy answer sync leaves database policies and existing learner rows unchanged', () => {
  const sql = read('supabase/migrations/20261202144220_v1_case_progress.sql');
  assert.match(sql, /auth\.uid\(\)\)\s*=\s*user_id/);
  assert.match(sql, /has_active_learner_session\(\)/);
  assert.match(sql, /for update/);
  assert.doesNotMatch(sql, /for delete/i);
});
