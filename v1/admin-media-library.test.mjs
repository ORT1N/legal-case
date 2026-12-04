import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createMediaCatalog, searchMediaCatalog, summarizeMediaLibrary } from '../admin-media-core.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const iconNamesFromSource = () => {
  const source = read('legal-icons.js');
  const paths = source.match(/const paths = Object\.freeze\(\{([\s\S]*?)\n  \}\);/)?.[1] || '';
  return [...paths.matchAll(/^\s{4}['"]?([a-z][a-z-]*)['"]?:\s*'/gm)].map(match => match[1]);
};

test('Media Library lists the existing logo, favicon, and all original icon symbols', () => {
  const catalog = createMediaCatalog(iconNamesFromSource());
  assert.equal(catalog.length, 47);
  assert.deepEqual(catalog.slice(0, 2).map(item => item.src), ['logo.png', 'favicon.svg']);
  assert.equal(catalog.filter(item => item.kind === 'icon').length, 45);
  assert.equal(new Set(catalog.map(item => item.id)).size, catalog.length);
  assert.equal(catalog.some(item => /https?:|\.\./i.test(item.copyValue)), false);
});

test('Media Library search is local, case-insensitive, and bounded to catalog entries', () => {
  const catalog = createMediaCatalog(iconNamesFromSource());
  assert.deepEqual(searchMediaCatalog(catalog, 'FAVICON').map(item => item.src), ['favicon.svg']);
  assert.deepEqual(searchMediaCatalog(catalog, 'arrow-right').map(item => item.icon), ['arrow-right']);
  assert.equal(searchMediaCatalog(catalog, 'unknown').length, 0);
});

test('Media Library validates the current public image metadata and rejects invalid assets', () => {
  const iconNames = iconNamesFromSource();
  const current = summarizeMediaLibrary({
    iconNames,
    logo:{ ok:true, type:'image/png', bytes:read('logo.png').length, width:1536, height:1024 },
    favicon:{ ok:true, type:'image/svg+xml', bytes:read('favicon.svg').length, source:read('favicon.svg') }
  });
  assert.equal(current.ready, true);
  assert.equal(current.iconCount, 45);
  assert.equal(current.passedCount, 3);
  const invalid = summarizeMediaLibrary({
    iconNames:[...iconNames, 'constructor'],
    logo:{ ok:true, type:'text/html', bytes:4_000_000, width:0, height:0 },
    favicon:{ ok:true, type:'image/png', bytes:0 }
  });
  assert.equal(invalid.ready, false);
  assert.equal(invalid.iconCount, 0);
  const unsafe = summarizeMediaLibrary({
    iconNames,
    logo:{ ok:true, type:'image/png', bytes:1_290_029, width:1536, height:1024 },
    favicon:{ ok:true, type:'image/svg+xml', bytes:500, source:read('favicon.svg').replace('<g ', '<script>window.bad()</script><g ') }
  });
  assert.equal(unsafe.faviconReady, false);
});

test('Media Library opens only with the existing grant and cannot edit or upload media', () => {
  const migration = read('supabase/migrations/20261202140000_admin_module_access.sql');
  const script = read('admin.js');
  const html = read('admin.html');
  const css = read('admin.css');
  assert.match(migration, /\('media-library', 'MEDIA LIBRARY'\)/);
  assert.match(script, /module\.slug === 'media-library'/);
  assert.match(script, /data\.some\(module => module\.slug === 'media-library'\)/);
  assert.match(script, /const mediaSourceNames = new Set\(\['logo\.png', 'favicon\.svg'\]\)/);
  assert.match(script, /credentials:'omit'/);
  assert.match(script, /async function readMediaText\(response, maximumBytes\)/);
  assert.match(script, /response\.headers\.get\('content-type'\)/);
  assert.match(script, /admin-media-core\.mjs/);
  assert.match(html, /id="mediaLibraryPanel"[^>]*hidden/);
  assert.match(html, /admin\.js\?v=admin-certificate-review-1/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{ mediaTitle:`));
  assert.match(css, /\.media-library-grid\s*\{[^}]*grid-template-columns/);
  assert.match(css, /\.media-library-card\s*\{[^}]*min-width:\s*0/);
  const start = script.indexOf('async function loadMediaLibrary');
  const end = script.indexOf('\n  async function openRoleCatalog', start);
  assert.ok(start >= 0 && end > start);
  assert.match(script.slice(start, end), /client\.rpc\('lc_my_admin_modules'\)/);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(|upload\s*\(/i);
});
