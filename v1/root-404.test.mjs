import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const page = readFileSync(new URL('../404.html', import.meta.url), 'utf8');

test('the active root site has a localized, accessible GitHub Pages 404 fallback', () => {
  assert.match(page, /<base href="\/legal-case\/">/);
  assert.match(page, /<main id="mainContent"/);
  assert.match(page, /aria-labelledby="notFoundTitle"/);
  assert.match(page, /aria-describedby="notFoundDescription"/);
  assert.match(page, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(page, /href="index\.html"/);
  assert.match(page, /href="cases\.html"/);
  assert.match(page, /title:'Бет табылмады'/);
  assert.match(page, /title:'Страница не найдена'/);
  assert.match(page, /title:'Page not found'/);
  assert.match(page, /aria-pressed/);
  assert.match(page, /prefers-reduced-motion:reduce/);
  assert.match(page, /@media\(max-width:420px\)/);
  assert.doesNotMatch(page, /supabase|localStorage|auth\.sign/i);
});
