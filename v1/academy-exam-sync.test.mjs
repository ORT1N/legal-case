import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mergeAcademyProgress, sanitizeAcademyProgress } from '../academy-local-progress-core.mjs';
import { examResultFromCloud, examResultPayload } from '../academy-cloud-progress-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const attemptId = 'a0000000-0000-4000-8000-000000000001';

test('Academy exam sync uses a narrow allowlist and rejects malformed values', () => {
  assert.deepEqual(examResultPayload('account-a', {
    attemptId, category:'labor', score:80, at:'2026-12-03T10:00:00Z',
    answers:[1,2], iin:'123456789012', email:'private@example.test',
  }), {
    user_id:'account-a', attempt_id:attemptId, category:'labor', score:80,
    completed_at:'2026-12-03T10:00:00.000Z',
  });
  assert.throws(() => examResultPayload('account-a', { attemptId, category:'labor', score:101, at:'2026-12-03' }), TypeError);
  assert.throws(() => examResultPayload('account-a', { attemptId:'bad', category:'labor', score:80, at:'2026-12-03' }), TypeError);
  assert.deepEqual(examResultFromCloud({ attempt_id:attemptId, category:'labor', score:80, completed_at:'2026-12-03T10:00:00Z' }), {
    attemptId, category:'labor', score:80, at:'2026-12-03T10:00:00.000Z',
  });
  assert.equal(examResultFromCloud({ attempt_id:attemptId, category:'labor', score:101, completed_at:'2026-12-03T10:00:00Z' }), null);
});

test('restoring cloud exam results merges without removing existing local records', () => {
  const local = { courses:{labor:{done:['lc-1'],lastIndex:2,attempts:4,correct:3}}, exams:[
    { attemptId, category:'labor', score:70, at:'2026-12-02T10:00:00Z' },
  ] };
  const merged = mergeAcademyProgress(local, { courses:{}, exams:[
    { attemptId, category:'labor', score:20, at:'2026-12-02T10:00:00Z' },
    { attemptId:'a0000000-0000-4000-8000-000000000002', category:'civil', score:90, at:'2026-12-03T10:00:00Z' },
  ] });
  assert.equal(merged.exams.length, 2, 'same attempt identifier does not duplicate or replace local data');
  assert.ok(merged.exams.some((exam) => exam.score === 70));
  assert.ok(merged.exams.some((exam) => exam.score === 90));
  assert.deepEqual(merged.courses, local.courses);
  const priorRecord = sanitizeAcademyProgress({ exams:[{ category:'labor', score:60, at:'2026-12-01T10:00:00Z' }] });
  assert.equal(priorRecord.exams[0].score, 60, 'older results without sync IDs remain readable');
});

test('cloud results are opt-in and the RLS table stores only minimal result fields', () => {
  const html = read('academy-preview.html');
  const script = read('academy-cloud-progress.mjs');
  const page = read('academy-preview-v1.5.3.mjs');
  const migration = read('supabase/migrations/20261203180000_v1_academy_exam_results.sql');
  const rollback = read('supabase/rollback/20261203180000_v1_academy_exam_results.rollback.sql');
  assert.match(html, /id="academyExamSyncSave"/);
  assert.match(html, /id="academyExamSyncRestore"/);
  assert.match(html, /id="academyExamSyncDelete"/);
  assert.match(page, /examSyncNote:.*Сынақ нәтижелерін аккаунтқа өзіңіз жіберіп/);
  assert.match(page, /examSyncNote:.*сами сохранить результаты пробных экзаменов/);
  assert.match(page, /examSyncNote:.*choose to save practice exam results/);
  assert.match(page, /notice:.*stay in this browser by default/);
  assert.match(script, /auth\.getUser\(\)/);
  assert.match(script, /\.upsert\(rows, \{ onConflict: 'user_id,attempt_id', ignoreDuplicates: true \}\)/);
  assert.match(script, /\.eq\('user_id', user\.id\)/);
  assert.match(script, /confirm\(message\('examSyncDeleteConfirm'\)\)/);
  assert.match(migration, /enable row level security/i);
  assert.match(migration, /has_active_learner_session\(\)/);
  assert.match(migration, /primary key \(user_id, attempt_id\)/i);
  assert.match(migration, /grant select, insert, delete/i);
  assert.doesNotMatch(migration, /grant[^;]*update/i);
  assert.doesNotMatch(migration, /answers|email|iin|contact/i);
  assert.match(rollback, /revoke all on public\.v1_academy_exam_result from authenticated/i);
  assert.doesNotMatch(rollback, /drop table/i, 'rollback preserves learner records');
});
