import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {CASE_PAGE_SIZE, caseCatalogHasFilters, filterPracticeCases, getCaseExplorerState, paginateCases} from '../lib/case-explorer.mjs';

const catalog = JSON.parse(await readFile(new URL('../app/cases/case-catalog.generated.json', import.meta.url), 'utf8'));
const categoryIds = catalog.categories.map(item => item.id);

test('catalog state accepts known URL filters and rejects unknown values', () => {
  const state = getCaseExplorerState('?q=salary&category=labor&difficulty=intermediate&format=document&time=long&status=wrong&sort=title-desc&layout=list&density=compact&page=8', categoryIds);
  assert.deepEqual(state, {
    query: 'salary', category: 'labor', difficulty: 'intermediate', format: 'document', time: 'long', status: 'wrong',
    sort: 'title-desc', layout: 'list', density: 'compact', page: 8,
  });
  const invalid = getCaseExplorerState('?category=unknown&difficulty=forged&status=owner&page=-2', categoryIds);
  assert.equal(invalid.category, 'all');
  assert.equal(invalid.difficulty, 'all');
  assert.equal(invalid.status, 'all');
  assert.equal(invalid.page, 1);
  assert.equal(getCaseExplorerState('?q=' + 'x'.repeat(300), categoryIds).query.length, 160);
});

test('metadata is derived from the canonical published catalog without inventing difficulty', () => {
  assert.equal(catalog.cases.length, 150);
  assert.equal(catalog.cases.filter(item => item.difficulty === 'intermediate').length, 14);
  assert.equal(catalog.cases.filter(item => item.difficulty === 'unrated').length, 136);
  assert.equal(catalog.cases.filter(item => item.formats.some(format => format !== 'multiple-choice')).length, 3);
  assert.ok(catalog.cases.every(item => Number.isInteger(item.estimatedMinutes) && item.estimatedMinutes >= 2));
});

test('localized search, formats, time, status, and bookmarks filter the existing cases', () => {
  const state = getCaseExplorerState('', categoryIds);
  assert.equal(filterPracticeCases(catalog.cases, {...state, format: 'document'}, 'ru').length, 1);
  assert.equal(filterPracticeCases(catalog.cases, {...state, format: 'extended'}, 'en').length, 3);
  assert.equal(filterPracticeCases(catalog.cases, {...state, difficulty: 'intermediate'}, 'kk').length, 14);
  assert.equal(filterPracticeCases(catalog.cases, {...state, time: 'short'}, 'ru').length + filterPracticeCases(catalog.cases, {...state, time: 'long'}, 'ru').length, 150);
  assert.equal(filterPracticeCases(catalog.cases, {...state, status: 'unsolved'}, 'en', {caseProgress: {'lc-1': 0}}).length, 149);
  assert.equal(filterPracticeCases(catalog.cases, {...state, status: 'wrong'}, 'ru', {caseProgress: {'lc-1': 1}}).length, 1);
  assert.equal(filterPracticeCases(catalog.cases, {...state, status: 'bookmarked'}, 'ru', {bookmarks: ['lc-1']})[0].id, 'lc-1');
  assert.equal(filterPracticeCases(catalog.cases, {...state, query: 'Wages delayed'}, 'en').some(item => item.id === 'lc-1'), true);
});

test('sorting and pagination are stable and bounded through 1,000 records', () => {
  assert.equal(CASE_PAGE_SIZE, 12);
  const records = Array.from({length: 1000}, (_, index) => ({id: `scale-${index + 1}`}));
  const first = paginateCases(records, 1);
  const last = paginateCases(records, 84);
  const overflow = paginateCases(records, 100_000);
  assert.equal(first.pageCount, 84);
  assert.equal(first.items.length, 12);
  assert.equal(last.items.length, 4);
  assert.equal(last.items.at(-1).id, 'scale-1000');
  assert.equal(overflow.page, 84);
  assert.equal(overflow.items.length, 4);
  assert.equal(caseCatalogHasFilters(getCaseExplorerState('?layout=list&density=compact', categoryIds)), false);
});

test('case catalog renders all declared filters, layouts, pagination, and URL history in KZ/RU/EN', async () => {
  const page = await readFile(new URL('../app/cases/page.tsx', import.meta.url), 'utf8');
  for (const label of ['Құқық саласы', 'Отрасль права', 'Area of law', 'Шамамен уақыт', 'Примерное время', 'Estimated time']) assert.ok(page.includes(label));
  for (const filter of ['difficulty', 'format', 'time', 'status', 'sort', 'layout', 'density']) assert.match(page, new RegExp(`filters\\.${filter}`));
  assert.match(page, /filterPracticeCases\(cases, filters, locale/);
  assert.match(page, /paginateCases\(matching, filters\.page\)/);
  assert.match(page, /window\.history\[historyMode === 'push' \? 'pushState' : 'replaceState'\]/);
  assert.match(page, /addEventListener\('popstate'/);
  assert.match(page, /data-density=\{filters\.density\}/);
});
