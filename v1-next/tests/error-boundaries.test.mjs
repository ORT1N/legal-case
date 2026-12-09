import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('route error boundary is localized, accessible, safe, and offers retry plus home navigation', () => {
  const page = read('app/error.tsx');
  const copy = read('app/error-copy.ts');
  const styles = read('app/globals.css');
  assert.match(page, /^'use client';/);
  assert.match(page, /role="alert"/);
  assert.match(page, /aria-labelledby="route-error-title"/);
  assert.match(page, /aria-describedby="route-error-description"/);
  assert.match(page, /onClick=\{\(\) => retry\(\)\}/);
  assert.match(page, /href="\/"/);
  assert.doesNotMatch(page, /error\.(?:message|stack|digest)/);
  assert.match(copy, /Бұл бөлімді ашу мүмкін болмады/);
  assert.match(copy, /Не удалось открыть этот раздел/);
  assert.match(copy, /This section could not be opened/);
  assert.match(styles, /\.error-boundary-actions \.button[^}]*min-height:44px/);
});

test('global error boundary supplies its own localized document without exposing diagnostics', () => {
  const page = read('app/global-error.tsx');
  assert.match(page, /<html lang=\{locale\} data-theme="dark">/);
  assert.match(page, /<head><title>LEGAL CASE<\/title><\/head>/);
  assert.match(page, /<body style=/);
  assert.match(page, /document\.documentElement\.lang/);
  assert.match(page, /supported\.has\(current as Locale\)/);
  assert.match(page, /onClick=\{\(\) => retry\(\)\}/);
  assert.match(page, /href=\{sitePath\('\/'\)\}/);
  assert.doesNotMatch(page, /localStorage|error\.(?:message|stack|digest)/);
});

test('not-found route provides a localized, accessible 404 page with a base-path home link', () => {
  const page = read('app/not-found.tsx');
  const content = read('app/not-found-content.tsx');
  const copy = read('app/not-found-copy.ts');
  assert.match(page, /<main className="error-page">/);
  assert.match(page, /aria-labelledby="not-found-title"/);
  assert.match(page, /aria-describedby="not-found-description"/);
  assert.match(page, /title: '404 \| LEGAL CASE'/);
  assert.match(content, /^'use client';/);
  assert.match(content, /href="\/"/);
  assert.match(copy, /Бет табылмады/);
  assert.match(copy, /Страница не найдена/);
  assert.match(copy, /Page not found/);
});
