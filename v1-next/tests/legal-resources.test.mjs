import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile} from 'node:fs/promises';

const page = await readFile(new URL('../app/legal/page.tsx', import.meta.url), 'utf8');

test('legal index catalogs official and in-app resources in all three languages', () => {
  for (const locale of ['kk', 'ru', 'en']) {
    const start = page.indexOf(`  ${locale}: {`);
    const end = page.indexOf('\n  },', start);
    const block = page.slice(start, end);
    for (const field of [
      'title', 'intro', 'search', 'searchHint', 'group', 'all', 'official', 'learning',
      'legislation', 'consultations', 'services', 'appeals', 'cases', 'academy', 'dictionary',
      'flashcards', 'adiletText', 'adviceText', 'egovText', 'eotinishText', 'casesText',
      'academyText', 'dictionaryText', 'flashcardsText', 'noResults', 'count', 'reset', 'disclaimer',
    ]) assert.match(block, new RegExp(`\\b${field}:`), `${locale} is missing ${field}`);
  }

  for (const href of [
    'https://adilet.zan.kz/', 'https://advices.adilet.zan.kz/', 'https://egov.kz/', 'https://eotinish.kz/',
    '/cases', '/academy', '/study/dictionary', '/study',
  ]) assert.ok(page.includes(`href: '${href}'`), `missing resource ${href}`);

  assert.equal((page.match(/external: true/g) ?? []).length, 4);
  assert.match(page, /target="_blank" rel="noopener noreferrer"/);
  assert.match(page, /the appeal is not sent to LEGAL CASE|обращение не отправляется в LEGAL CASE|өтініш LEGAL CASE-ке жіберілмейді/);
  assert.match(page, /individual legal advice|индивидуальную консультацию юриста|жеке заңгерлік кеңесті алмастырмайды/);
});

test('legal index provides accessible live search, resource type filter, result count, and empty recovery', () => {
  assert.match(page, /type="search"/);
  assert.match(page, /aria-live="polite"/);
  assert.match(page, /setGroup\(event\.target\.value as typeof group\)/);
  assert.match(page, /role="status"/);
  assert.match(page, /setQuery\(''\); setGroup\('all'\)/);
});
