import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('public pages provide a translated keyboard skip link to a focusable main target', () => {
  const pages = [
    'index.html', 'en.html', 'goals.html', 'methodology.html', 'faq.html', 'team.html',
    'project.html', 'cases.html', 'legal-code.html', 'academy-preview.html', 'cloud-auth.html',
    'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html'
  ];
  for (const pageName of pages) {
    const page = read(pageName);
    const href = page.match(/<a class="skip-link" href="#([^"]+)"/);
    assert.ok(href, `${pageName} has a skip link`);
    assert.match(page, new RegExp(`<main[^>]*id="${href[1]}"[^>]*tabindex="-1"`), `${pageName} skip target is the focusable main landmark`);
  }
  const app = read('app.js');
  for (const locale of ['kk', 'ru', 'en']) assert.match(app, new RegExp(`${locale}:[\\s\\S]{0,600}skip_main:`));
  assert.match(read('global-design.css'), /\.skip-link:focus\s*\{[^}]*transform:\s*translateY\(0\)/);
});

test('admin sign-in also provides a visible keyboard skip link', () => {
  const page = read('admin.html');
  assert.match(page, /<a class="skip-link" href="#mainContent" data-copy="skip"/);
  assert.match(page, /<main class="page-shell" id="mainContent" tabindex="-1">/);
  assert.match(read('admin.css'), /\.skip-link:focus/);
  const adminCopy = read('admin.js');
  for (const label of ['Негізгі мазмұнға өту', 'Перейти к содержимому', 'Skip to main content']) assert.ok(adminCopy.includes(label));
});
