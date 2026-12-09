import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('the shared localized footer is present on every route and uses real project links', () => {
  const layout = read('app/layout.tsx');
  const footer = read('app/site-footer.tsx');
  const home = read('app/home.tsx');
  assert.match(layout, /<SiteFooter\/>/);
  assert.doesNotMatch(home, /<footer/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(footer, new RegExp(`^  ${locale}:`, 'm'));
  for (const path of ['/cases/', '/academy/', '/legal/', '/legacy/faq.html', '/legacy/index.html', '/legacy/accessibility.html', '/legacy/updates.html', '/legacy/project.html', '/legacy/logo.png']) {
    assert.ok(footer.includes(path), `missing footer path ${path}`);
  }
  assert.match(footer, /openPrivacy=1&lang=\$\{locale\}/);
  for (const label of ['Деректер мен құпиялық туралы', 'Данные и конфиденциальность', 'Privacy and data notice']) {
    assert.ok(footer.includes(label), `missing localized privacy label: ${label}`);
  }
  assert.ok(footer.includes("sitePath('/admin/')"));
  assert.doesNotMatch(footer, /href=["']#["']/);
});

test('the candidate footer build label comes from the Git revision embedded in the build', () => {
  const footer = read('app/site-footer.tsx');
  const build = read('scripts/build-preview.mjs');
  assert.match(footer, /NEXT_PUBLIC_BUILD_REVISION/);
  assert.match(footer, /\[a-f0-9\]\{40\}/i);
  assert.match(build, /NEXT_PUBLIC_BUILD_REVISION:\s*revision/);
  assert.match(build, /GITHUB_SHA\s*\|\|\s*execFileSync\('git',\s*\['rev-parse',\s*'HEAD'\]/);
});
