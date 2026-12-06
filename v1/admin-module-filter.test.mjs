import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('../admin.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../admin.css', import.meta.url), 'utf8');

test('admin modules have localized, accessible client-side search and group filtering', () => {
  for (const id of ['moduleSearch', 'moduleGroupFilter', 'moduleResults']) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(html, /role="status" aria-live="polite"/);
  assert.match(html, /data-copy-placeholder="moduleSearchPlaceholder"/);
  assert.match(html, /<option value="groupInfra"/);
  for (const locale of ['kk', 'ru', 'en']) assert.ok(script.includes(`Object.assign(copy.${locale}, { moduleSearchLabel:`));
  assert.match(script, /addEventListener\('input', \(\) => \{ clearSavedModuleFilterSelection\(\); renderModules\(activeModules\); \}\)/);
  assert.match(script, /addEventListener\('change', \(\) => \{ clearSavedModuleFilterSelection\(\); renderModules\(activeModules\); \}\)/);
  assert.match(script, /const visibleModules = modules\.filter\(/);
  assert.match(script, /title\.includes\(query\)/);
  assert.match(script, /replace\('\{shown\}'/);
  assert.match(css, /\.module-toolbar\s*\{/);
  assert.match(css, /@media\s*\(max-width:\s*680px\)[\s\S]*?\.module-toolbar/);
  assert.doesNotMatch(script, /innerHTML|\.rpc\([^)]*moduleSearch|\.from\([^)]*moduleSearch/i);
});
