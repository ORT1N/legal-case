import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { evaluateArenaAnswers, getArenaQuestions } from '../arena-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('LEGAL ARENA demo is localized, responsive, and clearly not a real competition service', () => {
  const html = read('arena.html');
  const js = read('arena.js');
  const currentJs = read('arena-v4.js');
  const css = read('arena.css');
  for (const lang of ['kk:', 'ru:', 'en:']) assert.ok(js.includes(lang));
  for (const phrase of ['Реальные участники', 'Real participants', 'нақты қатысушылар']) assert.ok(js.includes(phrase));
  assert.match(html, /id="arenaFormats"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(css, /@media \(max-width: 700px\)/);
  assert.match(css, /min-height: 44px/);
  assert.match(js, /textContent =/);
  assert.doesNotMatch(js, /fetch\s*\(|XMLHttpRequest|\.submit\s*\(/);
  assert.doesNotMatch(js, /localStorage\.setItem\((?!'lc_lang')/);
  assert.match(html, /id="arenaRoundStart"/);
  assert.match(html, /id="arenaRoundChoices"/);
  assert.match(html, /id="arenaRoundFeedback"[^>]*aria-live="polite"/);
  assert.match(html, /id="arenaRoundResultTitle" tabindex="-1"/);
  assert.match(js, /document\.getElementById\('arenaRoundStart'\)\?\.addEventListener\('click', startRound\)/);
  assert.match(js, /document\.getElementById\('arenaRoundNext'\)\?\.addEventListener\('click', advanceRound\)/);
  assert.match(js, /choices\.replaceChildren\(\.\.\.question\.choices\.map/);
  assert.match(js, /button\.textContent = label/);
  assert.match(js, /arenaRoundResultTitle'\)\.focus\(\)/);
  assert.doesNotMatch(js, /fetch\s*\(|XMLHttpRequest|\.submit\s*\(|sessionStorage|localStorage\.setItem\('lc_arena/);
  assert.match(html, /breadcrumbs-v4\.js/);
  assert.match(html, /id="arenaLanguageSwitch"[^>]*role="group"/);
  assert.doesNotMatch(html, /data-arena-copy="language"/);
  assert.equal((html.match(/data-lang="(?:kk|ru|en)"/g) || []).length, 3);
  assert.ok(currentJs.includes("languageGroup.setAttribute('aria-label', copy[lang].language)"));
  assert.ok(currentJs.includes("button.setAttribute('aria-pressed', String(button.dataset.lang === lang))"));
  assert.match(currentJs, /copy\.en\.language = 'Language'/);
  assert.ok(currentJs.includes("url.searchParams.set('lang', value)"));
  assert.ok(currentJs.includes("history.replaceState(history.state, '', url)"));
  const breadcrumbs = read('breadcrumbs-v4.js');
  assert.match(breadcrumbs, /'arena\.html': 'arena'/);
  for (const label of ['LEGAL ARENA', 'Басты бет', 'Главная', 'Home']) assert.ok(breadcrumbs.includes(label));
});

test('LEGAL ARENA is available from search, site navigation preferences, footer, and offline shell', () => {
  assert.match(read('site-search.js'), /paths: \['arena\.html'\]/);
  assert.match(read('navigation-preferences.js'), /\['arena\.html', 'arena'\]/);
  assert.match(read('navigation-preferences-core.mjs'), /'arena'/);
  assert.match(read('site-footer.js'), /\['arena', linkHref\('arena\.html'\)\]/);
  assert.match(read('visual.js'), /arenaLink\.href = `arena\.html\?lang=\$\{language\}`/);
  assert.match(read('visual.js'), /if \(!hasNavPath\('arena\.html'\) && !arenaLink\.isConnected\) nav\.append\(arenaLink\)/);
  const sw = read('sw.js');
  for (const resource of ['arena.html', 'arena.css?v=2', 'arena-v3.js', 'arena-v4.js', 'arena-core.mjs', 'breadcrumbs-v4.js', 'visual.js?v=design-system-10', 'v146']) assert.ok(sw.includes(resource));
  assert.match(read('arena.html'), /arena-v4\.js/);
});

test('practice questions have complete KZ/RU/EN content and scoring stays in memory', () => {
  for (const locale of ['kk', 'ru', 'en']) {
    const questions = getArenaQuestions(locale);
    assert.equal(questions.length, 3);
    assert.ok(questions.every(question => question.prompt && question.explanation && question.choices.length === 3));
    assert.deepEqual(evaluateArenaAnswers(questions.map(question => question.correct), locale), { correct: 3, total: 3, percent: 100 });
    assert.deepEqual(evaluateArenaAnswers([], locale), { correct: 0, total: 3, percent: 0 });
  }
  assert.equal(getArenaQuestions('invalid').length, 3);
  assert.deepEqual(evaluateArenaAnswers([0, 0, 0], 'ru'), { correct: 1, total: 3, percent: 33 });
});
