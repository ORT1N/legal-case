import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('public learning pages load the client-side site search', () => {
  const pages = ['academy-preview.html', 'university.html', 'arena.html', 'cases.html', 'campus.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-ai-en.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-code.html', 'legal-index.html', 'legal-shield.html', 'methodology.html', 'project.html', 'responsibility.html', 'team.html', 'updates.html'];
  for (const page of pages) assert.match(read(page), /<script type="module" src="site-search\.js\?v=5">/, `${page} must load current site search module`);
  assert.match(read('global-design.css'), /\.lc-search-dialog/);
  assert.match(read('global-design.css'), /\.lc-search-trigger/);
  assert.match(read('global-design.css'), /\.lc-search-command\s*\{[^}]*min-height:\s*44px/s);
});

test('the academy navigation exposes the shared search trigger', () => {
  assert.match(read('academy-preview.html'), /<nav class="academy-nav" id="mainNav"/);
});

test('site search is local, keyboard accessible, translated, and covers public destinations', () => {
  const search = read('site-search.js');
  for (const lang of ['kk', 'ru', 'en']) assert.match(search, new RegExp(`\\b${lang}: \\{`));
  for (const path of ['cases.html', 'academy-preview.html', 'university.html', 'arena.html', 'legal-code.html', 'legal-index.html', 'legal-shield.html', 'campus.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html', 'goals.html', 'methodology.html', 'faq.html', 'team.html', 'updates.html', 'cloud-auth.html']) {
    assert.ok(search.includes(path), `${path} must be discoverable`);
  }
  assert.match(search, /Control\+K Meta\+K/);
  assert.match(search, /aria-live/);
  assert.match(search, /showModal\(\)/);
  assert.match(search, /event\.key\.toLowerCase\(\) === 'k'/);
  assert.match(search, /event\.key === 'Escape'/);
  assert.match(search, /stopImmediatePropagation\(\)/);
  assert.match(search, /recordCurrentPage\(\)/);
  for (const command of ['Жылдам пәрмендер', 'Быстрые команды', 'Quick commands', 'Тақырыпты ауыстыру', 'Переключить тему', 'Switch theme', 'Көрініс баптауларын ашу', 'Открыть настройки оформления', 'Open appearance settings']) assert.ok(search.includes(command));
  assert.match(search, /\.site-theme-toggle/);
  assert.match(search, /\.lc-settings/);
  assert.match(search, /returnFocusTarget/);
  assert.match(search, /if \(nav && !nav\.querySelector/);
  assert.match(search, /lc_site_recent_pages/);
  assert.match(search, /slice\(0, 5\)/);
  assert.match(search, /import \{ canonicalRecentPath, normalizeRecentPaths \} from '\.\/recent-pages-core\.mjs'/);
  assert.match(search, /normalizeRecentPaths\(saved, knownRecentPaths\)/);
  assert.match(search, /canonicalRecentPath\(currentPath\)/);
  assert.match(search, /track: false/);
  assert.match(search, /removeItem\(recentStorageKey\)/);
  assert.match(search, /lc:recent-pages-changed/);
  assert.match(search, /stored on this device only/);
  assert.doesNotMatch(search, /localStorage\.setItem\(recentStorageKey,.*query/i);
  assert.doesNotMatch(search, /fetch\(|XMLHttpRequest|\.innerHTML/);
});
