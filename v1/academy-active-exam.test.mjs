import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { clearActiveAcademyExam, normalizeActiveAcademyExam, readActiveAcademyExam, writeActiveAcademyExam } from '../academy-active-exam-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const now = Date.parse('2026-12-07T12:00:00.000Z');
const catalog = [
  { id:'lc-1', category:'labor', status:'published', options:['a','b','c','d'] },
  { id:'lc-2', category:'labor', status:'published', options:['a','b','c','d'] },
  { id:'lc-draft', category:'labor', status:'draft', options:['a','b','c','d'] },
  { id:'lc-3', category:'civil', status:'published', options:['a','b','c','d'] }
];
const attempt = {
  version:1, category:'labor', caseIds:['lc-1','lc-2'], orders:[[0,1,2,3],[3,2,1,0]],
  answers:[2], startedAt:now-60_000, deadline:now+540_000, pass:70
};

class MemoryStorage {
  values = new Map();
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { this.values.set(key, String(value)); }
  removeItem(key) { this.values.delete(key); }
}

test('active Academy exam validation restores only bounded published-case attempts', () => {
  assert.deepEqual(normalizeActiveAcademyExam(attempt, catalog, now), attempt);
  assert.equal(normalizeActiveAcademyExam({ ...attempt, caseIds:['lc-draft','lc-2'] }, catalog, now), null);
  assert.equal(normalizeActiveAcademyExam({ ...attempt, category:'civil' }, catalog, now), null);
  assert.equal(normalizeActiveAcademyExam({ ...attempt, answers:[2,1] }, catalog, now), null);
  assert.equal(normalizeActiveAcademyExam({ ...attempt, orders:[[0,0,2,3],[3,2,1,0]] }, catalog, now), null);
  assert.equal(normalizeActiveAcademyExam({ ...attempt, pass:101 }, catalog, now), null);
  assert.equal(normalizeActiveAcademyExam({ ...attempt, startedAt:now-25*60*60*1000, deadline:now-24*60*60*1000 }, catalog, now), null);
});

test('active attempt save and clear stay in the supplied session storage only', () => {
  const storage = new MemoryStorage();
  assert.equal(writeActiveAcademyExam(storage, 'profile:active_exam', attempt, catalog, now), true);
  assert.deepEqual(readActiveAcademyExam(storage, 'profile:active_exam', catalog, now), attempt);
  assert.equal(clearActiveAcademyExam(storage, 'profile:active_exam'), true);
  assert.equal(readActiveAcademyExam(storage, 'profile:active_exam', catalog, now), null);
});

test('Academy restores the in-progress exam from session storage and excludes it from cloud result sync', () => {
  const script = read('academy-preview-v1.5.3.mjs');
  const sync = read('academy-cloud-progress.mjs');
  const html = read('academy-preview.html');
  const worker = read('sw.js');
  assert.match(script, /readActiveAcademyExam\(activeAttemptStorage\(\),activeExamKey,allCases\)/);
  assert.match(script, /answers=\[\.\.\.saved\.answers\];examIndex=answers\.length/);
  assert.match(script, /clearActiveAcademyExam\(activeAttemptStorage\(\),activeExamKey\)/);
  assert.match(script, /lastExamResult=\{cases:finishedCases,answers:finishedAnswers,correct,score,pass\}/);
  assert.match(script, /result\.cases\.forEach\(\(c,index\)=>/);
  assert.match(script, /getExamResults\(\)\{const values=progress\.exams/);
  assert.match(html, /academy-preview-v1\.5\.3\.mjs\?v=v1\.5\.3/);
  assert.match(worker, /legal-case-learning-shell-v169/);
  assert.match(worker, /academy-active-exam-core\.mjs/);
  assert.doesNotMatch(sync, /active_exam|activeExam/i);
});
