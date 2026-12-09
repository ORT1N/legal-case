import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const root = new URL('../', import.meta.url);
const excludedPages = new Set(['index.html', 'en.html', 'cloud-auth.html', 'admin.html', '404.html']);
const specialAssets = { 'support.html': 'breadcrumbs-v3.js', 'arena.html': 'breadcrumbs-v4.js' };
const pages = readdirSync(root)
  .filter((file) => file.endsWith('.html') && !excludedPages.has(file) && /<main\b/.test(read(file)))
  .sort();
const sharedPages = pages.filter((page) => !specialAssets[page]);

test('every public root content page has a breadcrumb route and matching localized script', () => {
  const knownAssets = ['breadcrumbs-v2.js', 'breadcrumbs-v3.js', 'breadcrumbs-v4.js'];
  assert.ok(pages.includes('support.html'));
  assert.ok(pages.includes('arena.html'));
  for (const page of pages) {
    const html = read(page);
    const expectedAsset = specialAssets[page];
    if (expectedAsset) assert.ok(html.includes(expectedAsset), `${page} should load its cache-compatible script`);
    else assert.match(html, /breadcrumbs-v2\.js\?v=1/, `${page} should load the shared script`);
    const script = knownAssets.find((asset) => html.includes(asset));
    assert.ok(script, `${page} should load a breadcrumb asset`);
    assert.match(read(script), new RegExp(`'${page}':`), `${script} should map ${page}`);
    assert.match(html, /breadcrumbs\.css\?v=breadcrumbs-1/, `${page} should load shared breadcrumb styles`);
  }
});

test('localized breadcrumbs cover every mapped content route and update with the document language', () => {
  const js = read('breadcrumbs-v2.js');
  for (const page of sharedPages) assert.match(js, new RegExp(`'${page}':`), `Missing breadcrumb route: ${page}`);
  for (const locale of ['kk', 'ru', 'en']) assert.match(js, new RegExp(`^\\s*${locale}: \\{`, 'm'), `Missing ${locale} labels`);
  assert.match(js, /setAttribute\('aria-current', 'page'\)/);
  assert.match(js, /homeLink\.href = 'index\.html'/);
  assert.match(js, /homeLink\.textContent = words\.home/);
  assert.match(js, /current\.textContent = words\[currentKey\]/);
  assert.match(js, /new MutationObserver\(render\)\.observe\(document\.documentElement, \{ attributes: true, attributeFilter: \['lang'\] \}\)/);
  assert.doesNotMatch(js, /innerHTML|service_role|SUPABASE_SERVICE_ROLE/i);
});

test('breadcrumbs use a compact shared style and load on each mapped content page', () => {
  const css = read('breadcrumbs.css');
  for (const page of sharedPages) {
    const html = read(page);
    assert.match(html, /breadcrumbs\.css\?v=breadcrumbs-1/, `${page} should load breadcrumb styles`);
    assert.match(html, /breadcrumbs-v2\.js\?v=1/, `${page} should load breadcrumb behavior`);
  }
  assert.match(css, /\.lc-breadcrumbs a:focus-visible/);
  assert.match(css, /aria-current="page"/);
  assert.match(css, /@media \(max-width: 600px\)/);
  assert.doesNotMatch(read('index.html'), /breadcrumbs\.js/);
  assert.doesNotMatch(read('en.html'), /breadcrumbs\.js/);
  assert.doesNotMatch(read('cloud-auth.html'), /breadcrumbs\.js/);
  assert.doesNotMatch(read('admin.html'), /breadcrumbs\.js/);
});

test('breadcrumb assets are included in the current offline shell', () => {
  const worker = read('sw.js');
  assert.match(worker, /legal-case-learning-shell-v181/);
  assert.match(worker, /breadcrumbs\.css\?v=breadcrumbs-1/);
  assert.match(worker, /breadcrumbs-v2\.js\?v=1/);
});
