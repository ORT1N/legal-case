import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {canonicalRecentPath, normalizeRecentPaths} from '../recent-pages-core.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('language variants of one destination collapse before the recent-page limit', () => {
  const known = new Set(['index.html', 'en.html', 'cases.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html']);
  assert.deepEqual(normalizeRecentPaths([
    'en.html', 'index.html', 'legal-ai-en.html', 'legal-ai-ru.html', 'cases.html', 'invalid.html',
  ], known, 3), ['index.html', 'legal-ai-kk.html', 'cases.html']);
  assert.equal(canonicalRecentPath('en.html'), 'index.html');
  assert.equal(canonicalRecentPath('legal-ai-ru.html'), 'legal-ai-kk.html');
});

test('both homepage and quick search normalize old history without deleting it', () => {
  const home = read('home-layout-controls.mjs');
  const search = read('site-search.js');
  const core = read('recent-pages-core.mjs');
  assert.match(home, /normalizeRecentPaths\(value, KNOWN_RECENT_PATHS\)/);
  assert.match(home, /canonicalRecentPath\(location\.pathname\.split\('\/'\)\.pop\(\)\)/);
  assert.match(search, /normalizeRecentPaths\(saved, knownRecentPaths\)/);
  assert.match(search, /canonicalRecentPath\(currentPath\)/);
  assert.doesNotMatch(core, /localStorage|sessionStorage|removeItem|setItem/);
});
