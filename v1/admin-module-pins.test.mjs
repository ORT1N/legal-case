import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('admin module pins are bounded, validated, local-only preferences', () => {
  const script = read('admin.js');
  assert.match(script, /lc_admin_pinned_modules_v1/);
  assert.match(script, /MAX_PINNED_MODULES = 12/);
  assert.match(script, /saved\.filter\(slug => typeof slug === 'string' && \/\^\[a-z0-9\]\[a-z0-9-\]\{0,79\}\$\//);
  assert.match(script, /new Set\(saved\.filter/);
  assert.match(script, /localStorage\.setItem\(ADMIN_PINNED_MODULES_KEY, JSON\.stringify\(updated\)\)/);
  assert.doesNotMatch(script, /\.from\([^)]*pinned|\.rpc\([^)]*pinned|fetch\([^)]*pinned/i);
});

test('pinned shortcuts are limited to currently authorized and visible modules', () => {
  const script = read('admin.js');
  assert.match(script, /const pinnedModules = visibleModules\.filter\(module => pinnedSlugs\.includes\(module\.slug\)\)/);
  assert.match(script, /card\.dataset\.moduleSlug = module\.slug/);
  assert.match(script, /data-pin-slug/);
  assert.match(script, /card\.focus\(\{ preventScroll: true \}\)/);
  assert.match(script, /aria-pressed', String\(pinned\)/);
  assert.match(script, /replacement\?\.focus\(\)/);
});

test('pinning labels, status, touch targets, and assets are localized and accessible', () => {
  const script = read('admin.js');
  for (const locale of ['kk', 'ru', 'en']) {
    assert.ok(script.includes(`Object.assign(copy.${locale}, { pinnedModules:`), `Missing ${locale} labels`);
  }
  const page = read('admin.html');
  const css = read('admin.css');
  assert.match(page, /id="modulePinStatus" class="module-pin-status" role="status" aria-live="polite" hidden/);
  assert.match(page, /admin\.js\?[^"']*pins=1/);
  assert.match(page, /admin\.css\?[^"']*pins=1/);
  assert.match(css, /\.module-pin \{[^}]*min-height: 44px/);
  assert.match(css, /\.module-pinned-shortcut \{[^}]*min-height: 44px/);
  assert.match(css, /\.module-pin:focus-visible, \.module-pinned-shortcut:focus-visible/);
});
