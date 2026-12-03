import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('case catalog provides an English UI and reports translation coverage accurately', () => {
  const page = read('cases.html');
  const app = read('app.js');
  const cases = read('cases.js');
  const translationScript = read('case-translations.en.js');
  assert.match(page, /data-lang="en">EN/);
  assert.match(page, /id="caseLanguageNotice"/);
  assert.match(page, /data-i18n-placeholder="case_search_placeholder"/);
  assert.match(page, /case-translations\.en\.js\?v=8/);
  assert.match(app, /english_content_notice: 'English interface\.[^']*\{translated\} of \{total\}/);
  assert.match(app, /hasCompleteLegalCaseEnglishTranslation/);
  assert.match(app, /englishAvailable = Boolean\(document\.querySelector\('\.lang-btn\[data-lang="en"\]'\)\)/);
  assert.match(app, /englishDocument = document\.documentElement\.lang === 'en' && !englishAvailable/);
  assert.match(app, /currentOptions = localizeCase\(current\.options, current, 'options'\)/);
  assert.match(app, /currentExplanation = localizeCase\(current\.explanation, current, 'explanation'\)/);
  assert.match(cases, /id: 'consumer'.*en: 'Consumer rights'/);
  assert.match(app, /case_search_placeholder: 'Search case text or legal reference/);
  assert.match(translationScript, /sourceFingerprint:/);
  assert.match(translationScript, /sourceUrl: 'https:\/\/adilet\.zan\.kz\/eng\/docs\/K1500000414'/);
  assert.match(app, /url\.hostname !== 'adilet\.zan\.kz'/);
});

test('English case text is complete, official-source-linked, and only applies to unchanged source cases', () => {
  const sandbox = { window: {} };
  runInNewContext(read('cases.js') + '; globalThis.cases = INITIAL_CASES;', sandbox);
  runInNewContext(read('case-translations.en.js'), sandbox);
  const published = sandbox.cases.filter((item) => item.status === 'published');
  const translated = published.filter((item) => sandbox.window.hasCompleteLegalCaseEnglishTranslation(item));
  assert.equal(published.length, 150);
  assert.equal(translated.length, 8);
  const source = published.find((item) => item.id === 'lc-1');
  const translation = sandbox.window.getLegalCaseEnglishTranslation(source);
  assert.equal(translation.options.length, source.options.ru.length);
  assert.match(translation.explanation, /Article 113/);
  assert.equal(sandbox.window.localizeLegalCaseField(source, 'title', 'en'), translation.title);
  const minorCase = published.find((item) => item.id === 'lc-2');
  const minorTranslation = sandbox.window.getLegalCaseEnglishTranslation(minorCase);
  assert.ok(minorTranslation);
  assert.match(minorTranslation.explanation, /Article 31/);
  assert.match(minorTranslation.explanation, /Article 33 requires the employment contract to be concluded in writing/);
  assert.match(minorCase.explanation.ru, /пункт 1 о заключении договора с 16 лет такого требования не содержит/);
  assert.doesNotMatch(minorCase.options.ru[minorCase.correct], /согласия одного из родителей/);
  const consumerCase = published.find((item) => item.id === 'lc-3');
  const consumerTranslation = sandbox.window.getLegalCaseEnglishTranslation(consumerCase);
  assert.ok(consumerTranslation);
  assert.equal(consumerTranslation.sourceUrl, 'https://adilet.zan.kz/eng/docs/Z100000274_');
  assert.match(consumerTranslation.explanation, /Article 14 provides a right to exchange/);
  assert.match(consumerTranslation.explanation, /Article 30 requires the item to be unused/);
  assert.match(consumerTranslation.explanation, /Statutory exceptions apply/);
  const priceCase = published.find((item) => item.id === 'lc-4');
  const priceTranslation = sandbox.window.getLegalCaseEnglishTranslation(priceCase);
  assert.ok(priceTranslation);
  assert.equal(priceTranslation.sourceUrl, 'https://adilet.zan.kz/eng/docs/Z100000274_');
  assert.match(priceTranslation.explanation, /sell the item at that displayed price/);
  const identityCase = published.find((item) => item.id === 'lc-5');
  const identityTranslation = sandbox.window.getLegalCaseEnglishTranslation(identityCase);
  assert.ok(identityTranslation);
  assert.equal(identityTranslation.sourceUrl, 'https://adilet.zan.kz/eng/docs/Z1300000094');
  assert.match(identityTranslation.explanation, /Article 494/);
  assert.match(identityTranslation.explanation, /paper copies of identity documents/);
  const loanCase = published.find((item) => item.id === 'lc-7');
  const loanTranslation = sandbox.window.getLegalCaseEnglishTranslation(loanCase);
  assert.ok(loanTranslation);
  assert.equal(loanTranslation.sourceUrl, 'https://adilet.zan.kz/eng/docs/K990000409_');
  assert.match(loanTranslation.explanation, /may not, by itself, prove that it was a loan/);
  const leaseCase = published.find((item) => item.id === 'lc-8');
  const leaseTranslation = sandbox.window.getLegalCaseEnglishTranslation(leaseCase);
  assert.ok(leaseTranslation);
  assert.equal(leaseTranslation.sourceUrl, 'https://adilet.zan.kz/eng/docs/Z970000094_');
  assert.match(leaseTranslation.explanation, /A relative’s visit alone is not such a ground/);
  const quietHoursCase = published.find((item) => item.id === 'lc-9');
  const quietHoursTranslation = sandbox.window.getLegalCaseEnglishTranslation(quietHoursCase);
  assert.ok(quietHoursTranslation);
  assert.equal(quietHoursTranslation.sourceUrl, 'https://adilet.zan.kz/eng/docs/K1400000235');
  assert.match(quietHoursTranslation.explanation, /10:00 p\.m\. to 9:00 a\.m\. on weekdays/);
  const editedSource = { ...source, desc: { ...source.desc, ru: `${source.desc.ru} edited` } };
  assert.equal(sandbox.window.getLegalCaseEnglishTranslation(editedSource), null);
  assert.equal(sandbox.window.localizeLegalCaseField(editedSource, 'title', 'en'), source.title.ru);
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
