import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {buildCaseCatalog} from '../scripts/generate-case-catalog.mjs';

const generated = JSON.parse(await readFile(new URL('../app/cases/case-catalog.generated.json', import.meta.url), 'utf8'));
const canonical = await buildCaseCatalog();

test('the Next case catalog stays synchronized with all published legacy cases', () => {
  assert.equal(generated.cases.length, 150);
  assert.equal(JSON.stringify(generated.cases.map(item => item.id)), JSON.stringify(canonical.cases.map(item => item.id)));
  assert.equal(new Set(generated.cases.map(item => item.id)).size, 150);
  assert.equal(generated.categories.length, 16);
  assert.equal(JSON.stringify(generated), JSON.stringify(canonical));
});

test('all 150 cases retain aligned KZ/RU/EN options and verified answer indexes', () => {
  for (const item of generated.cases) {
    const copies = ['kk', 'ru', 'en'].map(locale => item.copy[locale]);
    assert.ok(copies.every(copy => copy.title && copy.scenario && copy.explanation));
    assert.ok(['kk', 'ru', 'en'].every(locale => item.law[locale]));
    const sizes = copies.map(copy => copy.choices.length);
    assert.ok(sizes.every(size => size >= 2 && size === sizes[0]), item.id);
    assert.ok(Number.isInteger(Number(item.correct)) && Number(item.correct) >= 0 && Number(item.correct) < sizes[0], item.id);
    assert.ok(item.sourceUrl === null || /^https:\/\//i.test(item.sourceUrl), item.id);
  }
  assert.equal(generated.cases.filter(item => item.sourceUrl).length, 25);
});

test('the case page uses translated source categories and removes the generic demo', async () => {
  const page = await readFile(new URL('../app/cases/page.tsx', import.meta.url), 'utf8');
  const route = await readFile(new URL('../app/cases/[caseId]/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /caseCategories\.map\(value => <option key=\{value\.id\} value=\{value\.id\}>\{value\[locale\]\}/);
  assert.match(page, /cases\.length/);
  assert.doesNotMatch(page, /classic-demo-v1|Technical example|Технический пример|Техникалық мысал/);
  assert.match(route, /return cases\.map\(\(\{id\}\) => \(\{caseId: id\}\)\)/);
});

test('case catalog accepts only known category deep links', async () => {
  const page = await readFile(new URL('../app/cases/page.tsx', import.meta.url), 'utf8');
  const helper = await readFile(new URL('../lib/case-explorer.mjs', import.meta.url), 'utf8');
  assert.match(page, /getCaseExplorerState\(window\.location\.search, caseCategories\.map/);
  assert.match(helper, /categoryIds\.includes\(requestedCategory\)/);
  assert.match(page, /addEventListener\('popstate'/);
});

test('case catalog favorites are local, profile-scoped, searchable, and localized', async () => {
  const page = await readFile(new URL('../app/cases/page.tsx', import.meta.url), 'utf8');
  const helper = await readFile(new URL('../lib/case-explorer.mjs', import.meta.url), 'utf8');
  assert.match(page, /const data = readLocalLearningData\(window\.localStorage, undefined, localScope\)/);
  assert.match(page, /setBookmarks\(data\.bookmarks\)/);
  assert.match(page, /toggleLocalBookmark\(window\.localStorage, item\.id, undefined, localScope\)/);
  assert.match(page, /filterPracticeCases\(cases, filters, locale, \{bookmarks, caseProgress\}\)/);
  assert.match(helper, /state\.status === 'bookmarked'/);
  assert.match(page, /aria-pressed=\{isBookmarked\}/);
  assert.match(page, /legal-case-local-data-updated/);
  for (const label of ['Таңдаулыға қосу', 'В избранное', 'Add to favorites', 'Таңдаулылар', 'Избранное', 'Bookmarks']) assert.ok(page.includes(label));
});

test('case catalog search and category controls fit narrow mobile columns', async () => {
  const css = await readFile(new URL('../app/globals.css', import.meta.url), 'utf8');
  assert.match(css, /\.case-search input,\.case-search select\{width:100%;min-width:0;/);
  assert.match(css, /\.footer-nav>div\{min-width:0\}/);
  assert.match(css, /\.footer-nav a\{max-width:100%;overflow-wrap:anywhere\}/);
});
