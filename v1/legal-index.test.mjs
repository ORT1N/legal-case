import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { filterLegalSources, isOfficialLegalSource, listLegalSources } from '../legal-index-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('official legal index filters the local allowlist and uses translated metadata', () => {
  assert.equal(listLegalSources().length, 5);
  assert.deepEqual(filterLegalSources('adilet', 'law', 'kk').map(item => item.id), ['adilet']);
  assert.equal(filterLegalSources('', 'unknown-category', 'xx').length, 5);
  assert.equal(filterLegalSources('', 'rights', 'en')[0].title.en, 'Consumer Protection Committee');
  assert.deepEqual(filterLegalSources('no-such-resource', 'all', 'ru'), []);
});

test('official-source link validation rejects non-HTTPS and lookalike domains', () => {
  assert.equal(isOfficialLegalSource('https://law.gov.kz/ru/'), true);
  assert.equal(isOfficialLegalSource('http://law.gov.kz/ru/'), false);
  assert.equal(isOfficialLegalSource('https://law.gov.kz.attacker.example/ru/'), false);
  assert.equal(isOfficialLegalSource('javascript:alert(1)'), false);
  assert.equal(isOfficialLegalSource('not-a-url'), false);
});

test('LEGAL INDEX is three-language, local-only, accessible, and clearly external', () => {
  const html = read('legal-index.html');
  const script = read('legal-index.js');
  const worker = read('sw.js');
  const search = read('site-search.js');
  const footer = read('site-footer.js');
  const breadcrumbs = read('breadcrumbs-v2.js');
  const prefs = read('navigation-preferences.js');
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`\\b${language}: \\{`));
  for (const key of ['title', 'notice', 'searchPlaceholder', 'empty', 'sourceNote']) assert.equal((script.match(new RegExp(`${key}:`, 'g')) || []).length, 3);
  assert.match(html, /id="mainContent" tabindex="-1"/);
  assert.match(html, /id="legalIndexSearch" type="search" autocomplete="off"/);
  assert.match(html, /role="status" aria-live="polite"/);
  assert.match(script, /link\.target = '_blank'/);
  assert.match(script, /noopener noreferrer/);
  assert.match(script, /textContent = entry\.(?:title|description)/);
  assert.doesNotMatch(script, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|innerHTML|supabase/i);
  assert.match(search, /paths: \['legal-index\.html'\]/);
  assert.match(footer, /linkHref\('legal-index\.html'\)/);
  assert.match(breadcrumbs, /'legal-index\.html': 'index'/);
  assert.match(prefs, /'legal-index\.html', 'index'/);
  for (const asset of ['./legal-index.html', './legal-index.css?v=legal-index-1', './legal-index.js?v=legal-index-1', './legal-index-core.mjs']) assert.ok(worker.includes(asset));
  assert.match(worker, /legal-case-learning-shell-v152/);
});
