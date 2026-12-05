import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('cloud account provides a localized path to the separately protected admin sign-in', () => {
  const page = read('cloud-auth.html');
  const script = read('cloud-auth.js');
  const css = read('cloud-auth.css');

  assert.match(page, /class="cloud-admin-link" href="admin\.html" data-text="adminPanel"/);
  assert.match(page, /cloud-auth\.js\?v=production-10/);
  assert.match(page, /cloud-auth\.css\?v=5\.3\.7/);
  for (const label of ['Әкімші панеліне кіру', 'Вход в панель администратора', 'Admin panel sign-in']) {
    assert.ok(script.includes(label), `Missing localized label: ${label}`);
  }
  assert.match(css, /\.cloud-admin-link:focus-visible/);
  assert.match(read('admin.html'), /id="mfaCode"/);
  assert.match(read('admin.js'), /lc_my_admin_modules/);
});
