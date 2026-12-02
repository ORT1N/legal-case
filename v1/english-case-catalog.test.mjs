import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('case catalog provides an English UI and clearly labels untranslated legal content', () => {
  const page = read('cases.html');
  const app = read('app.js');
  const cases = read('cases.js');
  assert.match(page, /data-lang="en">EN/);
  assert.match(page, /id="caseLanguageNotice"/);
  assert.match(page, /data-i18n-placeholder="case_search_placeholder"/);
  assert.match(app, /english_content_notice: 'English interface\./);
  assert.match(app, /englishAvailable = Boolean\(document\.querySelector\('\.lang-btn\[data-lang="en"\]'\)\)/);
  assert.match(app, /englishDocument = document\.documentElement\.lang === 'en' && !englishAvailable/);
  assert.match(app, /const contentLang = state\.lang === 'en' \? 'ru' : state\.lang/);
  assert.match(cases, /id: 'consumer'.*en: 'Consumer rights'/);
  assert.match(app, /case_search_placeholder: 'Search case text or legal reference/);
});
