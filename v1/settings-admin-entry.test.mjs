import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('shared settings offer a localized link to the protected administrator sign-in', () => {
  const visual = read('visual.js');
  const css = read('visual.css');
  const admin = read('admin.html');

  assert.match(visual, /adminLink\.href='admin\.html'/);
  for (const copy of [
    'Әкімші ретінде кіру', 'Вход для администратора', 'Administrator sign-in',
    'Тек әкімші өкілеттігі берілген аккаунттарға арналған. Аутентификатор қажет.',
    'Только для аккаунтов с правами администратора. Потребуется приложение-аутентификатор.',
    'Only for accounts with administrator permissions. An authenticator app is required.'
  ]) assert.ok(visual.includes(copy), `Missing localized administrator entry: ${copy}`);
  assert.match(css, /lc-settings-admin-link[^}]*min-height:44px/);
  assert.match(css, /lc-settings-admin-link:focus-visible/);
  assert.match(admin, /id="loginForm"/);
  assert.match(admin, /application-аутентификатор|приложение-аутентификатор/);
  assert.doesNotMatch(visual, /service_role|secret_key/i);
  assert.doesNotMatch(visual, /apikey: config\.publishableKey|site_notifications/);
});

test('every shared settings page loads versioned assets and the offline shell refreshes them', () => {
  const pages = [
    'academy-preview.html', 'cases.html', 'cloud-auth.html', 'en.html', 'faq.html', 'goals.html',
    'index.html', 'legal-ai-en.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-code.html',
    'methodology.html', 'project.html', 'team.html', 'updates.html'
  ];
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /visual\.js\?v=design-system-17/, `${page} lacks the updated settings code`);
    assert.match(html, /visual\.css\?v=global-redesign-14/, `${page} lacks the updated settings style`);
  }
  const worker = read('sw.js');
  assert.match(worker, /legal-case-learning-shell-v181/);
  assert.match(worker, /visual\.js\?v=design-system-17/);
  assert.match(worker, /visual\.css\?v=global-redesign-14/);
});
