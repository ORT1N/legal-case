import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('academy explains local-by-default practice history and account sync in all supported languages', () => {
  const html = read('academy-preview.html');
  const script = read('academy-preview.js');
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
  const script = read('academy-preview.js');
  assert.ok(html.indexOf('case-translations.en.js?v=25') < html.indexOf('academy-preview.js?v=v1.5.0'));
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
