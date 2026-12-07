import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LESSON_GUIDES, renderLessonGuide } from '../academy-lesson-guide.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('academy explains local-by-default practice history and account sync in all supported languages', () => {
  const html = read('academy-preview.html');
  const script = read('academy-preview-v1.5.3.mjs');
  assert.match(html, /id="examHistoryTitle"/);
  assert.match(html, /id="examHistoryNote"/);
  assert.match(html, /id="examHistory"[^>]*aria-live="polite"/);
  for (const message of [
    'examHistory:.*Соңғы сынақтар',
    'examHistory:.*Последние пробные результаты',
    'examHistory:.*Recent practice results',
    'официальная оценка или сертификат',
    'official grades or certificates',
  ]) assert.match(script, new RegExp(message));
  assert.match(script, /examHistoryNote:.*сақталады, егер оларды аккаунтқа өзіңіз синхрондамасаңыз/);
  assert.match(script, /examHistoryNote:.*в этом браузере, если вы отдельно не синхронизируете/);
  assert.match(script, /examHistoryNote:.*stay in this browser unless you choose to sync/);
  assert.match(script, /notice:.*әдепкіде/);
  assert.match(script, /function renderExamHistory\(\)/);
  assert.match(script, /Number\.isInteger\(e\.score\).*Date\.parse\(e\.at\)/);
  assert.match(script, /progress\.exams=progress\.exams\.slice\(0,10\)/);
  assert.match(script, /item\.textContent=/);
});

test('academy uses verified English case translations when a published case has them', () => {
  const html = read('academy-preview.html');
  const script = read('academy-preview-v1.5.3.mjs');
  assert.ok(html.indexOf('case-translations.en.js?v=25') < html.indexOf('academy-preview-v1.5.3.mjs?v=v1.5.3'));
  assert.match(script, /function caseField\(obj,item=null,field=''/);
  assert.match(script, /caseField\(current\.title,current,'title'\)/);
  assert.match(script, /caseField\(current\.desc,current,'desc'\)/);
  assert.match(script, /caseField\(current\.options,current,'options'\)/);
  assert.match(script, /caseField\(c\.options,c,'options'\)/);
  assert.match(script, /English case texts are available for all 150 published lessons/);
  assert.match(script, /Жарияланған 150 кейс-сабақтың барлығында ағылшын тіліндегі аударма бар/);
  assert.match(script, /Все 150 опубликованных кейсов-уроков имеют английский перевод/);
  assert.doesNotMatch(script, /English case texts are being added after legal review/);
  assert.doesNotMatch(script, /Ағылшын тіліндегі интерфейс дайындалуда/);
  assert.doesNotMatch(script, /Английский интерфейс готовится/);
});

test('academy lesson guide covers five reasoning steps in Kazakh, Russian, and English without persistence', () => {
  assert.deepEqual(Object.keys(LESSON_GUIDES), ['kk', 'ru', 'en']);
  for (const guide of Object.values(LESSON_GUIDES)) {
    assert.equal(guide.steps.length, 5);
    assert.ok(guide.note.length > 40);
    assert.ok(guide.steps.every((step) => step.length > 25));
  }
  const html = read('academy-preview.html');
  const script = read('academy-preview-v1.5.3.mjs');
  const worker = read('sw.js');
  const moduleSource = read('academy-lesson-guide.mjs');
  assert.match(html, /<details id="lessonGuide"[\s\S]*?<summary id="lessonGuideTitle"><\/summary>[\s\S]*?<ol id="lessonGuideSteps"><\/ol>[\s\S]*?<a id="lessonGuideSources" href="legal-index\.html"><\/a>[\s\S]*?<\/details>/);
  assert.match(html, /academy-preview-v1\.1\.15\.css\?v=v1\.1\.15/);
  assert.match(html, /academy-preview-v1\.5\.3\.mjs\?v=v1\.5\.3/);
  assert.match(worker, /academy-lesson-guide\.mjs/);
  assert.match(script, /renderLessonGuide\(document,lang\)/);
  assert.doesNotMatch(moduleSource, /localStorage|sessionStorage|fetch\(/);
  for (const language of ['kk', 'ru', 'en']) {
    const elements = Object.fromEntries(['lessonGuide', 'lessonGuideTitle', 'lessonGuideNote', 'lessonGuideSteps', 'lessonGuideSources'].map((id) => [id, { children: [], replaceChildren() { this.children = []; }, append(item) { this.children.push(item); } }]));
    const document = { getElementById: (id) => elements[id] || null, createElement: () => ({ textContent: '' }) };
    assert.equal(renderLessonGuide(document, language), true);
    assert.equal(elements.lessonGuideTitle.textContent, LESSON_GUIDES[language].title);
    assert.equal(elements.lessonGuideSteps.children.length, 5);
    assert.deepEqual(elements.lessonGuideSteps.children.map((item) => item.textContent), LESSON_GUIDES[language].steps);
    assert.equal(elements.lessonGuideSources.textContent, LESSON_GUIDES[language].sources);
    assert.equal(elements.lessonGuideSources.href, `legal-index.html?lang=${language}`);
  }
});
