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

test('all additional legal-area filter labels have English text', () => {
  const cases = read('cases.js');
  const app = read('app.js');
  const block = cases.match(/LEGAL_CATEGORIES\.push\(\.\.\.(\[[^\r\n]+\])\);/);
  assert.ok(block, 'additional legal areas must be defined in the shared category catalog');
  const addedAreas = JSON.parse(block[1]);
  const expected = {
    family: 'Family law', land: 'Land law', environment: 'Environmental law', tax: 'Tax law',
    procedure: 'Procedural law', international: 'International law', ip: 'Intellectual property', business: 'Business law'
  };
  assert.deepEqual(Object.fromEntries(addedAreas.map(({ id, en }) => [id, en])), expected);
  assert.match(app, /cat\[state\.lang\] \|\| cat\.ru \|\| cat\.kk/);
});

test('case catalog provides persistent grid/list density controls and direct bookmarks', () => {
  const page = read('cases.html');
  const app = read('app.js');
  const css = read('global-design.css');
  assert.match(page, /data-catalog-layout="grid"/);
  assert.match(page, /data-catalog-layout="list"/);
  for (const density of ['comfortable', 'standard', 'compact']) assert.match(page, new RegExp(`value="${density}"`));
  assert.match(page, /id="caseExplorerFeedback"[^>]*aria-live="polite"/);
  assert.match(app, /const CATALOG_DISPLAY_KEY = 'lc_case_catalog_display_v1'/);
  assert.match(app, /layout: saved\.layout === 'list' \? 'list' : 'grid'/);
  assert.match(app, /\['comfortable', 'compact'\]\.includes\(saved\.density\)/);
  assert.match(app, /localStorage\.setItem\(CATALOG_DISPLAY_KEY, JSON\.stringify\(\{ layout: state\.catalogLayout, density: state\.catalogDensity \}\)\)/);
  assert.match(app, /data-explorer-bookmark/);
  assert.match(app, /aria-pressed="\$\{bookmarked\}"/);
  assert.match(app, /saveBookmarks\(\)/);
  assert.equal([...app.matchAll(/catalog_view_label:/g)].length, 3, 'catalog presentation labels must exist in KZ, RU, and EN');
  assert.equal([...app.matchAll(/density_compact:/g)].length, 3, 'density choices must be localized in all three languages');
  assert.match(app, /const CATALOG_FEEDBACK = \{/);
  assert.match(app, /function renderCatalogFeedback\(key = catalogFeedbackKey\)/);
  assert.match(app, /renderCatalogFeedback\(\);/);
  assert.match(css, /\.case-explorer-grid\[data-layout="list"\]/);
  assert.match(css, /\.case-explorer-grid\[data-density="compact"\]/);
  assert.match(css, /@media \(max-width: 600px\).*case-explorer-grid\[data-layout="list"\]/);
  assert.doesNotMatch(app.slice(app.indexOf('function loadCatalogDisplay()'), app.indexOf('function updateCatalogDisplayControls()')), /fetch\(|iin|email|supabase/i);
});
