import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const html = read('../admin.html');
const script = read('../admin.js');
const css = read('../admin.css');
const icons = read('../legal-icons.js');

test('admin module groups and cards use the shared decorative SVG icon set', () => {
  assert.match(html, /legal-icons\.js\?v=icons-1/);
  assert.match(html, /admin\.css\?v=admin-navigation-review-1/);
  assert.match(html, /admin\.js\?v=admin-navigation-review-1/);
  assert.match(script, /const ADMIN_GROUP_ICONS = Object\.freeze\(/);
  assert.match(script, /window\.LEGAL_CASE_ICONS/);
  assert.match(script, /if \(groupIcon\) heading\.append\(groupIcon\)/);
  assert.match(script, /if \(icon\) mark\.append\(icon\)/);
  assert.match(script, /setAttribute\('aria-hidden',\s*'true'\)/);
  assert.match(icons, /setAttribute\('aria-hidden',\s*'true'\)/);
  assert.match(css, /\.module-group h3 svg/);
  assert.match(css, /\.module-mark svg/);
});
