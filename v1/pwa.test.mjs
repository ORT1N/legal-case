import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('offline learning shell is versioned and excludes authenticated routes', () => {
  const worker = read('sw.js');
  assert.match(worker, /legal-case-learning-shell-v171/);
  assert.ok(worker.includes('./ed-home.css?v=home-25-redesign-1'));
  assert.ok(worker.includes('./cases.js?v=5.2.4'));
  assert.ok(worker.includes('./case-translations.en.js?v=25'));
  assert.ok(worker.includes('./home-layout-controls.mjs?v=12'));
  assert.ok(worker.includes('./home-layout-core.mjs'));
  assert.ok(worker.includes('./recent-pages-core.mjs'));
  assert.match(worker, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
  assert.match(worker, /global-design\.css\?v=phase13/);
  assert.ok(worker.includes('./typography-fonts.css?v=local-fonts-1'));
  for (const font of ['inter-cyrillic-ext.woff2', 'inter-cyrillic.woff2', 'inter-latin-ext.woff2', 'inter-latin.woff2', 'notoserif-cyrillic-ext.woff2', 'notoserif-cyrillic.woff2', 'notoserif-latin-ext.woff2', 'notoserif-latin.woff2']) {
    assert.ok(worker.includes(`./fonts/${font}`), `offline shell is missing ${font}`);
  }
  assert.match(worker, /caches\.match\(request\)\.then\(\(cached\) => cached \|\| fetch\(request\)/);
  assert.match(worker, /admin\|cloud-auth/);
  assert.match(worker, /request\.method !== 'GET'/);
  assert.match(worker, /url\.origin !== self\.location\.origin/);
  assert.match(worker, /caches\.match\(request, \{ ignoreSearch: true \}\)/);
});

test('service worker cache contains static learning pages and no user records', () => {
  const worker = read('sw.js');
  for (const page of ['index.html', 'en.html', 'cases.html', 'academy-preview.html', 'university.html', 'legal-code.html', 'updates.html', 'campus.html']) {
    assert.ok(worker.includes(`./${page}`));
  }
  assert.doesNotMatch(worker, /localStorage|sessionStorage|service_role|SUPABASE_SERVICE_ROLE/);
  assert.doesNotMatch(worker, /'\.\/admin\.html'|'\.\/cloud-auth\.html'/);
  assert.match(worker, /pwa\.js\?v=3/);
  assert.ok(worker.includes('./mobile-navigation.js?v=2'));
  assert.ok(worker.includes('./university.js?v=1'));
  assert.ok(worker.includes('./design-controls.js?v=2'));
  assert.match(worker, /site-search\.js\?v=5/);
  const shell = worker.match(/const SHELL = \[([\s\S]*?)\];/)?.[1] || '';
  const assets = [...shell.matchAll(/'([^']+)'/g)].map((match) => match[1].split('?')[0]);
  assert.ok(assets.length > 0);
  for (const asset of assets) {
    const path = asset === './' ? 'index.html' : asset.replace(/^\.\//, '').split('?')[0];
    assert.ok(existsSync(new URL(path, root)), `offline asset ${path} must exist`);
  }
});

test('install prompt appears only when supported and follows the selected language', () => {
  const pwa = read('pwa.js');
  assert.match(pwa, /event\.preventDefault\(\);\s*installPrompt = event;\s*installButton\.hidden = false/);
  assert.match(pwa, /document\.documentElement\.lang === 'en'[\s\S]*'Install app'/);
  assert.match(pwa, /'Установить приложение'[\s\S]*'Қолданбаны орнату'/);
  assert.match(pwa, /await prompt\.prompt\(\)/);
  assert.match(pwa, /window\.addEventListener\('appinstalled'/);
  assert.match(pwa, /installButton\.hidden = true/);
  assert.match(read('global-design.css'), /\.lc-install-button\[hidden\]\s*\{\s*display:\s*none/);
});

test('public content pages expose the app manifest and register the offline shell', () => {
  for (const page of ['academy-preview.html', 'cases.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-code.html', 'legal-ai-en.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'methodology.html', 'project.html', 'team.html', 'updates.html']) {
    const html = read(page);
    assert.match(html, /manifest\.webmanifest/, `${page} should expose the manifest`);
    assert.match(html, /pwa\.js\?v=3/, `${page} should register the latest offline update behavior`);
    assert.doesNotMatch(html, /app\.js\?v=global-redesign-4(?:["&])/);
  }
  assert.doesNotMatch(read('admin.html'), /manifest\.webmanifest|pwa\.js/);
  assert.doesNotMatch(read('cloud-auth.html'), /manifest\.webmanifest|pwa\.js/);
  assert.match(read('pwa.js'), /controllerchange/);
  assert.match(read('pwa.js'), /window\.location\.reload\(\)/);
});
