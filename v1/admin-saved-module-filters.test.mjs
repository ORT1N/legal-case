import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('saved ADMIN module filters are bounded, schema-checked, deduplicated, and device-local', () => {
  const script = read('admin.js');
  assert.match(script, /lc_admin_saved_module_filters_v1/);
  assert.match(script, /MAX_SAVED_MODULE_FILTERS = 10/);
  assert.match(script, /raw\.length > 8192/);
  assert.match(script, /query\.length > 100 \|\| !allowedGroups\.has\(group\)/);
  assert.match(script, /normalized\.some\(saved => saved\.query === query && saved\.group === group\)/);
  assert.match(script, /localStorage\.setItem\(ADMIN_SAVED_MODULE_FILTERS_KEY, JSON\.stringify\(filters\)\)/);
  assert.doesNotMatch(script, /\.rpc\([^)]*moduleFilter|\.from\([^)]*moduleFilter|fetch\([^)]*moduleFilter/i);
});

test('saved filters only restore the existing authorized module search and group controls', () => {
  const script = read('admin.js');
  assert.match(script, /activeModules = modules/);
  assert.match(script, /byId\('moduleSearch'\)\.value = filter\.query/);
  assert.match(script, /byId\('moduleGroupFilter'\)\.value = filter\.group/);
  assert.match(script, /renderModules\(activeModules\)/);
  assert.match(script, /const allowedGroups = new Set\(\['all', \.\.\.groups\.map\(\(\[key\]\) => key\)\]\)/);
  assert.match(script, /filters\.splice\(index, 1\)/);
  assert.match(script, /MAX_SAVED_MODULE_FILTERS\)/);
});

test('saved-filter controls and feedback are localized, accessible, and responsive', () => {
  const script = read('admin.js');
  const page = read('admin.html');
  const css = read('admin.css');
  for (const locale of ['kk', 'ru', 'en']) {
    assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ savedModuleFilters:`));
    assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ savedModuleFilters:[^}]*moduleFilterLimit:`));
  }
  assert.match(page, /label for="savedModuleFilter" data-copy="savedModuleFilters"/);
  assert.match(page, /id="moduleFilterStatus" class="module-filter-status" role="status" aria-live="polite" hidden/);
  assert.match(page, /id="removeModuleFilter"[^>]*disabled/);
  assert.match(page, /admin\.js\?[^"']*saved-filters=1/);
  assert.match(page, /admin\.css\?[^"']*saved-filters=1/);
  assert.match(css, /\.module-saved-filter-toolbar \.button \{ min-height: 44px; \}/);
  assert.match(css, /@media\s*\(max-width:\s*680px\)[\s\S]*?\.module-saved-filter-toolbar \{ grid-template-columns: 1fr; \}/);
});
