import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { availableAcademySources, buildLocalLearningExport } from '../local-learning-export.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

function storage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return {
    get length() { return values.size; },
    getItem(key) { return values.get(key) ?? null; },
    setItem(key, value) { values.set(key, String(value)); },
    key(index) { return [...values.keys()][index] ?? null; }
  };
}

test('local export contains only the selected profile learning data and excludes identifiers', () => {
  const localStorage = storage({
    lc_guest_progress_v4_competition5: JSON.stringify({ 'lc-1': 2, 'bad id': 1, 'lc-2': '<script>' }),
    'lc_bookmarks_v4_competition5:guest': JSON.stringify(['lc-1', 'lc-1', '../private']),
    'lc_academy_progress_v2:guest': JSON.stringify({
      courses: { labor: { done: ['lc-1', '../private'], lastIndex: 2, attempts: 4, correct: 3, email: 'private@example.com' } },
      exams: [{ at: '2026-12-01T00:00:00Z', category: 'labor', score: 75, email: 'private@example.com' }]
    }),
    'lc_case_draft_v1:guest:lc-1': 'My case notes',
    'lc_case_draft_v1:guest:bad%20id': 'Ignore this',
    lc_current_user_v2_competition5: JSON.stringify({ iin: '123456789012', fio: 'Private Learner', email: 'private@example.com', pass: 'do-not-export' }),
    lc_users_v2_competition5: JSON.stringify([{ iin: '999999999999', fio: 'Other Learner' }]),
    lc_certificates_v3_competition5: JSON.stringify([{ iin: '123456789012', name: 'Private Learner' }])
  });
  const result = buildLocalLearningExport({ localStorage, sessionStorage: storage(), exportedAt: '2026-12-03T00:00:00Z' });
  const serialized = JSON.stringify(result);
  assert.deepEqual(result.learning.caseProgress, [{ caseId: 'lc-1', selectedOption: 2 }]);
  assert.deepEqual(result.learning.bookmarks, ['lc-1']);
  assert.deepEqual(result.learning.caseDrafts, [{ caseId: 'lc-1', text: 'My case notes' }]);
  assert.deepEqual(result.learning.academy.courses.labor.done, ['lc-1']);
  assert.deepEqual(result.learning.academy.exams, [{ at: '2026-12-01T00:00:00Z', category: 'labor', score: 75 }]);
  for (const privateValue of ['123456789012', '999999999999', 'Private Learner', 'Other Learner', 'private@example.com', 'do-not-export', 'user_id', '<script>']) {
    assert.doesNotMatch(serialized, new RegExp(privateValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
  assert.match(serialized, /other local profiles/);
});

test('local export selects only the current profile or active demo and never exports the full profile map', () => {
  const localStorage = storage({
    lc_current_user_v2_competition5: JSON.stringify({ iin: '123456789012', fio: 'Private Learner', caseDraftScope: 'u_abcdefghijklmnop' }),
    lc_user_progress_map_v3_competition5: JSON.stringify({
      '123456789012': { 'lc-1': 1 }, '999999999999': { 'lc-2': 2 }
    }),
    'lc_bookmarks_v4_competition5:123456789012': JSON.stringify(['lc-1']),
    'lc_bookmarks_v4_competition5:999999999999': JSON.stringify(['lc-2']),
    'lc_case_draft_v1:u_abcdefghijklmnop:lc-1': 'Current notes',
    'lc_case_draft_v1:u_otherprofile12345:lc-2': 'Other notes'
  });
  const result = buildLocalLearningExport({ localStorage, sessionStorage: storage(), source: 'profile' });
  assert.deepEqual(result.learning.caseProgress, [{ caseId: 'lc-1', selectedOption: 1 }]);
  assert.deepEqual(result.learning.bookmarks, ['lc-1']);
  assert.deepEqual(result.learning.caseDrafts, [{ caseId: 'lc-1', text: 'Current notes' }]);
  assert.doesNotMatch(JSON.stringify(result), /123456789012|999999999999|Other notes/);

  const demo = buildLocalLearningExport({ localStorage: storage(), sessionStorage: storage({ lc_demo5: 'active', lc_demo_progress5: JSON.stringify({ 'lc-3': 0 }) }), source: 'demo' });
  assert.deepEqual(demo.learning.caseProgress, [{ caseId: 'lc-3', selectedOption: 0 }]);
  assert.throws(() => buildLocalLearningExport({ localStorage, sessionStorage: storage(), source: 'demo' }));
  assert.throws(() => buildLocalLearningExport({ localStorage, sessionStorage: storage(), source: 'unknown' }));
});

test('the old shared Academy record can be exported only as an explicit source', () => {
  const localStorage = storage({
    lc_academy_progress_v1: JSON.stringify({ courses: { labor: { done: ['lesson-old'], lastIndex: 2, attempts: 1, correct: 1 } }, exams: [] })
  });
  assert.deepEqual(availableAcademySources(localStorage), ['same', 'active', 'legacy']);
  const current = buildLocalLearningExport({ localStorage, sessionStorage: storage() });
  assert.deepEqual(current.learning.academy, { courses: {}, exams: [] });
  const legacy = buildLocalLearningExport({ localStorage, sessionStorage: storage(), academySource: 'legacy' });
  assert.deepEqual(legacy.learning.academy.courses.labor.done, ['lesson-old']);
  assert.equal(localStorage.getItem('lc_academy_progress_v1') !== null, true);
});

test('local export UI is available without sign-in, describes exclusions, and stays offline', () => {
  const html = read('cloud-auth.html');
  const script = read('local-learning-export.mjs');
  const worker = read('sw.js');
  assert.match(html, /id="localDataExport"/);
  assert.match(html, /id="localExportSource"/);
  assert.match(html, /id="exportLocalData"/);
  assert.match(html, /local-learning-export\.mjs\?v=1/);
  assert.match(script, /ИИН, ФИО, контакты, пароли, сертификаты и записи других кейс-профилей не включаются/);
  assert.match(script, /Nothing is sent to a server/);
  assert.match(script, /Object\.hasOwn\(COPY, language\)/);
  assert.doesNotMatch(script, /supabase|fetch\(|service_role|secret_key/i);
  assert.match(worker, /local-learning-export\.mjs\?v=1/);
  assert.match(worker, /legal-case-learning-shell-v131/);
});
