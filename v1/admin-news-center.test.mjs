import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { summarizeNewsCenter } from '../admin-news-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const currentSources = () => ({ html:read('updates.html'), script:read('updates.js') });

test('News Center confirms the published KZ/RU/EN update history is structurally complete', () => {
  const summary = summarizeNewsCenter(currentSources());
  assert.equal(summary.ready, true);
  assert.equal(summary.passedCount, 6);
  assert.deepEqual(summary.localeCounts, { kk:18, ru:18, en:18 });
  assert.equal(summary.localizedLawBoundary, true);
  assert.equal(summary.safeRendering, true);
  assert.equal(summary.localLanguageOnly, true);
});

test('News Center flags missing translations, misleading legal-news copy, and unsafe rendering', () => {
  const sources = currentSources();
  sources.script = sources.script.replace("not notices about changes to the law", "legal news");
  sources.script = sources.script.replace('heading.textContent = title', 'heading.innerHTML = title');
  const summary = summarizeNewsCenter(sources);
  assert.equal(summary.ready, false);
  assert.equal(summary.localizedLawBoundary, false);
  assert.equal(summary.safeRendering, false);
});

test('News Center is a protected read-only review of only the published update page and script', () => {
  const script = read('admin.js');
  const html = read('admin.html');
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  assert.match(migration, /\('news-center', 'NEWS CENTER'\)/);
  assert.match(script, /module\.slug === 'news-center'/);
  assert.match(script, /data\.some\(module => module\.slug === 'news-center'\)/);
  assert.match(script, /const newsReviewSourceNames = new Set\(\['updates\.html', 'updates\.js'\]\)/);
  assert.match(script, /credentials:'omit'/);
  assert.match(script, /admin-news-core\.mjs/);
  assert.match(html, /id="newsReviewPanel"[^>]*hidden/);
  assert.match(html, /admin\.js\?v=admin-certificate-review-1/);
  const start = script.indexOf('async function loadNewsReview');
  const end = script.indexOf('\n  let roleCatalogBackFocus', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
});

test('News Center flags translated content or page wiring regressions', () => {
  const sources = currentSources();
  sources.script = sources.script.replace(/\['Notice about a new site release',\s*'[^']*'\],\s*/, '');
  sources.html = sources.html.replace('id="updatesList"', 'id="newsList"');
  const summary = summarizeNewsCenter(sources);
  assert.equal(summary.pageReady, false);
  assert.equal(summary.equalEntryCount, false);
  assert.equal(summary.ready, false);
});
