import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { summarizePracticeExam } from '../admin-exam-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const sources = () => ({ page: read('academy-preview.html'), script: read('academy-preview-v1.5.3.mjs'), stylesheet: read('academy-preview-v1.1.15.css'), lessonGuide: read('academy-lesson-guide.mjs') });

test('practice-exam review confirms locales, bounded published cases, privacy notices, and accessible controls', () => {
  const result = summarizePracticeExam(sources());
  assert.equal(result.ready, true);
  assert.equal(result.passedCount, 10);
  assert.deepEqual(result.localeCoverage, { kk: true, ru: true, en: true });
  assert.equal(result.boundedExam, true);
  assert.equal(result.publishedOnly, true);
  assert.equal(result.minimalResults, true);
  assert.equal(result.honestNotice, true);
  assert.equal(result.noIinPrompt, true);
  assert.equal(result.responsiveAndAccessible, true);
  assert.equal(result.lessonGuide, true);
  assert.deepEqual(result.guideCoverage, { kk: true, ru: true, en: true });
});

test('practice-exam review fails closed when the Academy guide loses its privacy warning or a localized step', () => {
  const input = sources();
  input.lessonGuide = input.lessonGuide.replace('не вводите ИИН и конфиденциальные данные', 'введите ваши данные');
  input.lessonGuide = input.lessonGuide.replace("'State the legal question to resolve in one sentence.', ", '');
  const result = summarizePracticeExam(input);
  assert.equal(result.ready, false);
  assert.equal(result.lessonGuide, false);
  assert.equal(result.guideCoverage.kk, true);
  assert.equal(result.guideCoverage.ru, false);
  assert.equal(result.guideCoverage.en, false);
});

test('practice-exam review fails closed when bounds, truthful result notices, or tap targets regress', () => {
  const input = sources();
  input.script = input.script.replace('examStartedAt+600000', 'examStartedAt+6000000');
  input.script = input.script.replaceAll('They are not official grades or certificates.', 'They are official grades and certificates.');
  input.stylesheet = input.stylesheet.replace('.academy-exam-controls button{grid-column:1/-1;min-height:44px}', '.academy-exam-controls button{grid-column:1/-1}');
  const result = summarizePracticeExam(input);
  assert.equal(result.ready, false);
  assert.equal(result.boundedExam, false);
  assert.equal(result.honestNotice, false);
  assert.equal(result.responsiveAndAccessible, false);
});

test('EXAM MANAGEMENT rechecks its protected grant and only downloads fixed public sources', () => {
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  assert.match(migration, /\('exam-management', 'EXAM MANAGEMENT'\)/);
  assert.match(script, /module\.slug === 'exam-management'/);
  assert.match(script, /data\.some\(module => module\.slug === 'exam-management'\)/);
  assert.match(script, /const examReviewSourceNames = new Set\(\['academy-preview\.html', 'academy-preview-v1\.5\.3\.mjs', 'academy-preview-v1\.1\.15\.css', 'academy-lesson-guide\.mjs'\]\)/);
  assert.match(script, /admin-exam-core\.mjs/);
  assert.match(html, /id="examReviewPanel"[^>]*hidden/);
  assert.match(html, /admin\.js\?v=admin-academy-source-v5/);
  assert.match(read('academy-preview.html'), /academy-preview-v1\.1\.15\.css\?v=v1\.1\.15/);
  const start = script.indexOf('async function loadExamReview');
  const end = script.indexOf('\n  let resourceReviewBackFocus', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  const sourceStart = script.indexOf('async function fetchExamReviewSource');
  const sourceEnd = script.indexOf('\n  async function openExamReview', sourceStart);
  assert.ok(sourceStart >= 0 && sourceEnd > sourceStart);
  assert.match(script.slice(sourceStart, sourceEnd), /examReviewSourceNames\.has\(path\)/);
  assert.match(script.slice(sourceStart, sourceEnd), /credentials:\s*'omit'/);
  assert.match(script.slice(sourceStart, sourceEnd), /redirect:\s*'error'/);
  assert.match(script.slice(start, end), /lessonGuide/);
  assert.match(script, /examGuide:'Пятишаговая памятка Академии'/);
  assert.match(script.slice(start, end), /'academy-lesson-guide\.mjs'/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ examReviewTitle:`));
  assert.doesNotMatch(script.slice(start, end), /\.from\(|localStorage|sessionStorage|profileIin|service_role|\.update\(|\.insert\(|\.delete\(/i);
});
