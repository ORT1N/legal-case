import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('KZ/RU and EN home pages share the same core learning dashboard structure', () => {
  const pages = [read('index.html'), read('en.html')];
  for (const html of pages) {
    assert.match(html, /class="ed-welcome"/);
    assert.match(html, /class="ed-stats"/);
    assert.match(html, /class="ed-learning"/);
    assert.match(html, /class="ed-daily(?: ed-language-note)?(?: lc-card)?"/);
    assert.equal([...html.matchAll(/data-home-block="(?:legal-case|legal-ai|academy|legal-code|legal-shield|legal-help|campus|case-pro|legal-index|arena|university|responsibility)"/g)].length, 12);
    assert.match(html, /data-home-block="university"[^>]*href="university\.html\?lang=(?:kk|en)"/);
    assert.match(html, /data-home-block="legal-shield"[^>]*href="legal-shield\.html"/);
    assert.match(html, /data-home-block="legal-index"[^>]*href="legal-index\.html"/);
    assert.match(html, /data-home-block="legal-code"[^>]*href="legal-code\.html"/);
    assert.match(html, /data-home-block="legal-help"[^>]*href="faq\.html"/);
    assert.match(html, /id="statCasesCount"/);
    assert.match(html, /id="statBranches"/);
    assert.match(html, /ed-home\.css\?v=home-cloud-account-1/);
    assert.match(html, /glossary\.js\?v=6\.0/);
    assert.match(html, /id="edPersonalHome" class="ed-personal-home" data-home-block="progress"/);
    for (const page of ['goals.html', 'methodology.html', 'cases.html', 'faq.html', 'team.html']) {
      assert.ok(html.includes(`href="${page}"`), `${page} is reachable from both home headers`);
    }
  }

  const english = pages[1];
  assert.ok(english.includes('href="academy-preview.html"'), 'Academy is reachable from the English header');
  assert.ok(english.includes('href="university.html?lang=en"'), 'Learning paths are reachable from the English header');
  assert.ok(english.includes('href="legal-code.html"'), 'Legal concepts are reachable from the English header');
  const kazakhRussian = pages[0];
  assert.match(kazakhRussian, /href="academy-preview\.html" data-i18n="nav_academy"/);
  assert.match(kazakhRussian, /href="university\.html\?lang=kk" data-i18n="nav_university"/);
  assert.match(kazakhRussian, /href="legal-code\.html" data-i18n="nav_legal_code"/);
  const app = read('app.js');
  for (const label of ['Заң академиясы', 'Академия права', 'Legal Academy', 'Оқу бағыттары', 'Учебные направления', 'Learning paths', 'Құқықтық ұғымдар', 'Правовые понятия', 'Legal concepts']) assert.ok(app.includes(label));
  assert.match(app, /btn_login: 'Кіру'/);
  assert.match(app, /btn_login: 'Войти'/);
  assert.match(app, /btn_login: 'Sign in'/);
  assert.doesNotMatch(app, /btn_login: 'Админ'/);
  assert.doesNotMatch(app, /id="openLoginBtn">\$\{state\.activeAdmin \?/);
  assert.match(english, /practice cases in Kazakh, Russian, and English/);
  assert.match(english, /id="edDailyTitle"/);
  assert.match(english, /data-home-en="CASE OF THE DAY"/);
  assert.doesNotMatch(english, /English case translations are being prepared|currently available in Kazakh and Russian/);
  const homeScript = read('ed-home.js');
  assert.ok(english.indexOf('case-translations.en.js?v=25') < english.indexOf('ed-home.js?v=global-redesign-6'));
  assert.match(homeScript, /window\.getLegalCaseEnglishTranslation\?\.\(caseOfTheDay\)/);
  assert.match(homeScript, /English translations are available for all 150 published cases/);
});

test('home learning cards respect the intended responsive columns after the shared design cascade', () => {
  const pages = [read('index.html'), read('en.html')];
  const css = read('ed-home.css');
  for (const html of pages) {
    assert.ok(html.indexOf('global-design.css?v=phase9') < html.indexOf('ed-home.css?v=home-cloud-account-1'));
  }
  assert.match(css, /\.ed-home \.ed-modules \{ display: grid; grid-template-columns: repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(css, /@media \(max-width: 620px\)[\s\S]*?\.ed-home \.ed-modules \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(css, /@media \(max-width: 420px\) \{\s*\.ed-home \.ed-modules \{ grid-template-columns: minmax\(0, 1fr\)/);
});
