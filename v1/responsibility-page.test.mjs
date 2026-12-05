import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('LEGAL RESPONSIBILITY has a real localized page and home links no longer point to About', () => {
  const page = read('responsibility.html');
  const script = read('responsibility.js');
  const localHome = read('index.html');
  const englishHome = read('en.html');
  assert.match(localHome, /data-home-block="responsibility"[^>]+responsibility\.html/);
  assert.match(englishHome, /data-home-block="responsibility"[^>]+responsibility\.html/);
  assert.doesNotMatch(localHome, /data-home-block="responsibility"[^>]+project\.html/);
  assert.doesNotMatch(englishHome, /data-home-block="responsibility"[^>]+project\.html/);
  assert.match(page, /id="mainContent"/);
  assert.match(page, /id="responsibilityCards"/);
  assert.match(page, /id="languageSwitch"/);
  assert.match(page, /id="supportLink"/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`${locale}: \\{`));
  assert.match(script, /button\.setAttribute\('aria-pressed', String\(selected\)\)/);
  assert.match(script, /paragraph\.textContent = text/);
  assert.match(script, /localStorage\.setItem\('lc_lang', language\)/);
  assert.match(script, /url\.searchParams\.set\('lang', language\)/);
  assert.match(script, /history\.replaceState\(history\.state, '', url\)/);
});

test('responsibility page is searchable, breadcrumbed, and part of the public offline shell', () => {
  const search = read('site-search.js');
  const breadcrumbs = read('breadcrumbs-v2.js');
  const worker = read('sw.js');
  assert.match(search, /paths: \['responsibility\.html'\]/);
  assert.match(search, /Responsible use/);
  assert.match(breadcrumbs, /'responsibility\.html': 'responsibility'/);
  assert.match(worker, /legal-case-learning-shell-v131/);
  for (const asset of ['./responsibility.html', './responsibility.css\?v=1', './responsibility.js\?v=1']) {
    assert.ok(worker.includes(asset), `offline shell includes ${asset}`);
  }
});

test('responsibility guidance describes current product limits without pretending to be legal terms', () => {
  const script = read('responsibility.js');
  for (const statement of ['not a legal opinion', 'not an official exam', 'Do not enter real IIN', 'Legislation can change', 'may be wrong or incomplete', 'only with separate consent']) {
    assert.ok(script.includes(statement), `contains accurate guidance: ${statement}`);
  }
  assert.doesNotMatch(script, /legal advice is guaranteed|official certificate is issued/i);
});
