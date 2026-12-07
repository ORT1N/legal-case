import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('case language filter uses complete published content and verified English translations', () => {
  const sandbox = { window: {} };
  runInNewContext(`${read('cases.js')}\nglobalThis.caseData = INITIAL_CASES;`, sandbox);
  runInNewContext(read('case-translations.en.js'), sandbox);
  runInNewContext(read('case-language-filter.js'), sandbox);

  const published = sandbox.caseData.filter((item) => item.status === 'published');
  assert.equal(published.length, 150);
  assert.equal(published.filter((item) => sandbox.window.hasCaseContentLanguage(item, 'kk')).length, 150);
  assert.equal(published.filter((item) => sandbox.window.hasCaseContentLanguage(item, 'ru')).length, 150);
  assert.equal(published.filter((item) => sandbox.window.hasCaseContentLanguage(item, 'en')).length, 150);
  assert.equal(sandbox.window.hasCaseContentLanguage(published[0], 'all'), false);
  const changedTranslationSource = { ...published[0], law: `${published[0].law} updated` };
  assert.equal(sandbox.window.hasCaseContentLanguage(changedTranslationSource, 'en'), false);
});

test('catalog language filter is localized, URL-addressable, restorable, and cached offline', () => {
  const html = read('cases.html');
  const app = read('app.js');
  const worker = read('sw.js');
  assert.match(html, /id="caseContentLanguage"/);
  assert.ok(html.indexOf('case-language-filter.js?v=1') < html.indexOf('app.js?v=global-redesign-40-casepro-clear-isolation'));
  for (const label of ['case_language_kk', 'case_language_ru', 'case_language_en']) assert.match(html, new RegExp(`data-i18n="${label}"`));
  assert.match(app, /params\.get\('caseLanguage'\)/);
  assert.match(app, /caseLanguage: state\.contentLanguage === 'all' \? '' : state\.contentLanguage/);
  assert.match(app, /window\.hasCaseContentLanguage\?\.\(item, state\.contentLanguage\) === true/);
  assert.match(app, /contentLanguageControl\.onchange/);
  assert.match(app, /contentLanguageControl\.value = state\.contentLanguage/);
  assert.match(worker, /case-language-filter\.js\?v=1/);
  assert.match(worker, /legal-case-learning-shell-v161/);
});
