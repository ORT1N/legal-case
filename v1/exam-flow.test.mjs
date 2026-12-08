import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('practice exam resumes its tab-scoped attempt and never renders answers before completion', () => {
  const app = read('app.js');
  const page = read('cases.html');
  const worker = read('sw.js');
  const drawExam = app.slice(app.indexOf('function drawExam()'), app.indexOf('function finishExam()'));
  const finishExam = app.slice(app.indexOf('function finishExam()'), app.indexOf('function renderCompetition()'));

  assert.match(app, /const EXAM_SESSION_KEY = 'lc_exam_attempt_v1'/);
  assert.match(app, /const EXAM_DURATION_MS = 10 \* 60 \* 1000/);
  assert.match(app, /sessionStorage\.setItem\(EXAM_SESSION_KEY, JSON\.stringify\(/);
  assert.match(app, /caseIds: exam\.items\.map\(\(item\) => item\.id\)/);
  assert.match(app, /restoreActiveExam\(\);[\s\S]{0,120}applyTranslations\(\);[\s\S]{0,80}if \(exam\) startExamTimer\(\)/);
  assert.match(app, /sessionStorage\.removeItem\(EXAM_SESSION_KEY\)/);
  assert.match(app, /Correct answers and explanations appear only after the attempt ends/);
  assert.match(drawExam, /localizeCase\(item\.title, item, 'title'\)/);
  assert.match(drawExam, /localizeCase\(item\.options, item, 'options'\)/);
  assert.doesNotMatch(drawExam, /item\.correct|item\.explanation/);
  assert.match(finishExam, /item\.correct/);
  assert.match(finishExam, /localizeCase\(item\.explanation, item, 'explanation'\)/);
  assert.match(app, /caseDraftStorageKey/);
  assert.match(page, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.match(worker, /legal-case-learning-shell-v166/);
  assert.match(worker, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.doesNotMatch(app.slice(app.indexOf('function saveActiveExam()'), app.indexOf('function renderCompetition()')), /fetch\(|supabase|email|iin/i);
});

test('practice exam shows an honest, localized non-official result without changing learner progress', () => {
  const app = read('app.js');
  const finishExam = app.slice(app.indexOf('function finishExam()'), app.indexOf('function renderCompetition()'));

  for (const text of [
    'Practice exam result',
    'This is not an official grade and does not change learning progress.',
    'Оқу емтиханының нәтижесі',
    'Нәтиже ресми баға емес',
    'Результат учебного экзамена'
  ]) assert.ok(app.includes(text), `missing localized exam text: ${text}`);
  assert.doesNotMatch(finishExam, /saveProgress\(|saveCaseStats\(|saveCertificates\(/);
});
