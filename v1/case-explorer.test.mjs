import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('case catalog exposes a responsive, accessible explorer and pagination', () => {
  const page = read('cases.html');
  const css = read('global-design.css');
  const app = read('app.js');

  assert.match(page, /id="caseExplorerGrid"/);
  assert.match(page, /id="caseExplorerPagination"/);
  assert.match(page, /aria-live="polite"/);
  assert.match(css, /\.case-explorer-grid\s*\{[^}]*repeat\(3/);
  assert.match(css, /@media \(max-width: 600px\)[^{]*\{[^}]*\.case-explorer-grid(?::not\(\[data-layout="list"\]\))?\s*\{[^}]*1fr/s);
  assert.match(app, /CASE_EXPLORER_PAGE_SIZE = 12/);
  assert.match(app, /params\.get\('page'\)/);
  assert.match(app, /syncCatalogLocation\('push'\);\s*renderCaseExplorer\(filtered\)/);
});

test('catalog pagination stays bounded and reaches the final page with 1000 synthetic records', () => {
  const app = read('app.js');
  const start = app.indexOf('function renderCaseExplorer(');
  const end = app.indexOf('function renderWorkspace()', start);
  const cases = Array.from({ length: 1000 }, (_, index) => {
    const title = { kk: `Синтетикалық кейс ${index + 1}`, ru: `Синтетический кейс ${index + 1}`, en: `Synthetic case ${index + 1}` };
    const desc = { kk: 'Сынақ дерегі.', ru: 'Тестовая запись.', en: 'Test record.' };
    return { id: `scale-${index + 1}`, category: 'test-area', title, desc, options: { kk: ['Иә', 'Жоқ'], ru: ['Да', 'Нет'], en: ['Yes', 'No'] }, correct: 0, law: '' };
  });
  const grid = { innerHTML: '', dataset: {}, querySelectorAll: () => [] };
  const meta = { textContent: '' };
  const pagination = { innerHTML: '', querySelectorAll: () => [] };
  const nodes = { caseExplorerGrid: grid, caseExplorerMeta: meta, caseExplorerPagination: pagination };
  const context = {
    CASE_EXPLORER_PAGE_SIZE: 12,
    state: { explorerPage: 1, catalogLayout: 'grid', catalogDensity: 'standard', progress: {}, bookmarks: [], lang: 'en' },
    document: { getElementById: (id) => nodes[id] || null, querySelectorAll: () => [] },
    window: { LegalCaseExplorerMetadata: null, getLegalCaseEnglishTranslation: () => null },
    L: (_ru, _kk, en) => en,
    escapeHtml: (value) => String(value),
    localizeCase: (value) => value.en,
    getCategoryLabel: (id) => id,
    updateCatalogDisplayControls() {},
    officialCaseSourceLink: () => ''
  };
  vm.runInNewContext(read('case-explorer-metadata.js'), context);
  context.window.LegalCaseExplorerMetadata = context.window.LegalCaseExplorerMetadata;
  vm.runInNewContext(`${app.slice(start, end)}\nrenderCaseExplorer(cases);`, { ...context, cases });

  assert.equal(meta.textContent, '1000 cases found');
  assert.equal((grid.innerHTML.match(/data-explorer-case=/g) || []).length, 12);
  assert.match(pagination.innerHTML, /Page 1 of 84/);
  assert.match(grid.innerHTML, /scale-1/);
  assert.doesNotMatch(grid.innerHTML, /scale-13(?:"|\s)/);

  const finalPageContext = { ...context, cases, state: { ...context.state, explorerPage: 84 } };
  vm.runInNewContext(`${app.slice(start, end)}\nrenderCaseExplorer(cases);`, finalPageContext);
  assert.equal(finalPageContext.document.getElementById('caseExplorerMeta').textContent, '1000 cases found');
  assert.equal((finalPageContext.document.getElementById('caseExplorerGrid').innerHTML.match(/data-explorer-case=/g) || []).length, 4);
  assert.match(finalPageContext.document.getElementById('caseExplorerGrid').innerHTML, /scale-1000/);
  assert.match(finalPageContext.document.getElementById('caseExplorerPagination').innerHTML, /Page 84 of 84/);
  assert.match(finalPageContext.document.getElementById('caseExplorerPagination').innerHTML, /data-page="85" disabled/);
});

test('browser history restores case catalog state and coalesces search typing', () => {
  const app = read('app.js');

  assert.match(app, /function syncCatalogLocation\(historyMode = 'replace'\)/);
  assert.match(app, /historyMode === 'search' && currentState\.lcCatalogSearchDraft !== true/);
  assert.match(app, /window\.history\.pushState\(nextState, '', url\)/);
  assert.match(app, /syncCatalogLocation\('search'\)/);
  assert.match(app, /state\.selectedCaseId = validSelectedId \? selectedId : null/);
  assert.match(app, /window\.addEventListener\('popstate', \(event\) => \{/);
  assert.match(app, /window\.addEventListener\('scroll',[\s\S]*lcCatalogScrollY: window\.scrollY[\s\S]*\{ passive: true \}/);
  assert.match(app, /window\.clearTimeout\(catalogScrollSaveTimer\)/);
  assert.match(app, /readCatalogLocation\(\);\s*state\.hintShownForCase = null/);
  assert.match(app, /event\.state\?\.lcCatalogScrollY|restoredState\.lcCatalogScrollY/);
  assert.match(app, /rememberCatalogEntry\(\);/);
});

test('category selection stays in the catalog and explorer uses escaped case content', () => {
  const app = read('app.js');
  const categoryHandler = app.slice(app.indexOf("bar.querySelectorAll('.filter-chip')"), app.indexOf('function getFilteredCases()'));
  const explorer = app.slice(app.indexOf('function renderCaseExplorer('), app.indexOf('function renderWorkspace()'));

  assert.doesNotMatch(categoryHandler, /catalog-mode/);
  assert.match(app, /function localizeCase\(value, item = null, field = ''\)/);
  assert.match(explorer, /escapeHtml\(localizeCase\(item\.title, item, 'title'\)\)/);
  assert.match(explorer, /escapeHtml\(localizeCase\(item\.desc, item, 'desc'\)\)/);
  assert.match(explorer, /state\.catalogView = 'trainer'/);
  assert.match(explorer, /state\.explorerPage = Number\(button\.dataset\.page\)/);
});

test('trainer drafts recover per local profile without leaving the browser', () => {
  const page = read('cases.html');
  const app = read('app.js');
  const worker = read('sw.js');

  assert.match(app, /id="caseReasoningDraft" maxlength="\$\{CASE_DRAFT_MAX_LENGTH\}"/);
  assert.match(app, /id="caseDraftStatus" class="case-draft-status" role="status" aria-live="polite"/);
  assert.match(app, /id="clearCaseDraftBtn"/);
  assert.match(app, /const CASE_DRAFT_MAX_LENGTH = 4000/);
  assert.match(app, /function caseDraftStorageKey\(caseId, createScope = false\)/);
  assert.match(app, /state\.currentUser\.caseDraftScope = scope/);
  assert.match(app, /return `lc_case_draft_v1:\$\{scope\}:\$\{encodeURIComponent\(String\(caseId\)\)\}`/);
  assert.match(app, /function readCaseDraft\(caseId\)/);
  assert.match(app, /function writeCaseDraft\(caseId, value\)/);
  assert.match(app, /function clearCaseDraft\(caseId\)/);
  assert.match(app, /draftInput\.addEventListener\('input'/);
  assert.match(app, /clearDraftBtn\.onclick/);
  assert.match(app, /Сохраняется только в этом браузере\. Не вводите ИИН и конфиденциальные данные\./);
  assert.match(app, /caseDraftStorageKey\(caseId, true\)/);
  assert.doesNotMatch(app.slice(app.indexOf('function readCaseDraft(caseId)'), app.indexOf('function bookmarkKey()')), /fetch\(|supabase|cloud|email|iin/i);
  assert.match(page, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.match(worker, /legal-case-learning-shell-v164/);
  assert.match(worker, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
});
