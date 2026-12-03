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
    assert.equal([...html.matchAll(/class="ed-module lc-card"/g)].length, 6);
    assert.match(html, /href="legal-code\.html" class="ed-module lc-card"/);
    assert.match(html, /href="faq\.html" class="ed-module lc-card"/);
    assert.match(html, /id="edProfile"/);
    assert.match(html, /id="statCasesCount"/);
    assert.match(html, /id="statBranches"/);
    assert.match(html, /ed-home\.css\?v=home-icons-2/);
    assert.match(html, /id="edPersonalHome" class="ed-personal-home"/);
    for (const page of ['goals.html', 'methodology.html', 'cases.html', 'faq.html', 'team.html']) {
      assert.ok(html.includes(`href="${page}"`), `${page} is reachable from both home headers`);
    }
  }

  const english = pages[1];
  assert.ok(english.includes('href="academy-preview.html"'), 'Academy is reachable from the English header');
  assert.ok(english.includes('href="legal-code.html"'), 'Legal concepts are reachable from the English header');
  const kazakhRussian = pages[0];
  assert.match(kazakhRussian, /href="academy-preview\.html" data-i18n="nav_academy"/);
  assert.match(kazakhRussian, /href="legal-code\.html" data-i18n="nav_legal_code"/);
  const app = read('app.js');
  for (const label of ['Заң академиясы', 'Академия права', 'Legal Academy', 'Құқықтық ұғымдар', 'Правовые понятия', 'Legal concepts']) assert.ok(app.includes(label));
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
  assert.ok(english.indexOf('case-translations.en.js?v=25') < english.indexOf('ed-home.js?v=global-redesign-3'));
  assert.match(homeScript, /window\.getLegalCaseEnglishTranslation\?\.\(caseOfTheDay\)/);
  assert.match(homeScript, /English translations are available for all 150 published cases/);
});
