import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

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
  assert.match(app, /syncCatalogLocation\(\);\s*renderCaseExplorer\(filtered\)/);
});

test('category selection stays in the catalog and explorer uses escaped case content', () => {
  const app = read('app.js');
  const categoryHandler = app.slice(app.indexOf("bar.querySelectorAll('.filter-chip')"), app.indexOf('function getFilteredCases()'));
  const explorer = app.slice(app.indexOf('function renderCaseExplorer('), app.indexOf('function renderWorkspace()'));

  assert.doesNotMatch(categoryHandler, /catalog-mode/);
  assert.match(app, /function localizeCase\(value\)/);
  assert.match(explorer, /escapeHtml\(localizeCase\(item\.title\)\)/);
  assert.match(explorer, /escapeHtml\(localizeCase\(item\.desc\)\)/);
  assert.match(explorer, /state\.catalogView = 'trainer'/);
  assert.match(explorer, /state\.explorerPage = Number\(button\.dataset\.page\)/);
});
