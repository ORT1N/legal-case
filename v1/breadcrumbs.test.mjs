import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const pages = ['cases.html', 'academy-preview.html', 'university.html', 'legal-code.html', 'legal-shield.html', 'campus.html', 'faq.html', 'goals.html', 'methodology.html', 'team.html', 'project.html', 'updates.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html', 'support.html'];

test('localized breadcrumbs cover every mapped content route and update with the document language', () => {
  const js = read('breadcrumbs-v2.js');
  for (const page of pages) assert.match(js, new RegExp(`'${page}':`), `Missing breadcrumb route: ${page}`);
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
  for (const page of pages) {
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
  assert.match(worker, /legal-case-learning-shell-v130/);
  assert.match(worker, /breadcrumbs\.css\?v=breadcrumbs-1/);
  assert.match(worker, /breadcrumbs-v2\.js\?v=1/);
});
