import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('settings stay compact and do not fetch or render public notices', () => {
  const visual = read('visual.js');
  const css = read('visual.css');
  const worker = read('sw.js');

  assert.doesNotMatch(visual, /lc-site-notice|lc-public-notifications|site_notifications|Открыть историю обновлений|View update history/i);
  assert.doesNotMatch(css, /\.lc-public-notification-list/);
  assert.match(visual, /lc-settings-admin-entry/);
  assert.match(visual, /querySelectorAll\('\.site-theme-toggle'\)/);
  assert.match(worker, /visual\.js\?v=design-system-17/);
  assert.match(worker, /visual\.css\?v=global-redesign-14/);
  assert.match(worker, /legal-case-learning-shell-v181/);
});

test('the standalone update history remains available in KZ/RU/EN', () => {
  const html = read('updates.html');
  const js = read('updates.js');
  assert.match(html, /id="updatesList"/);
  assert.match(html, /updates\.js\?v=updates-16/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(js, new RegExp(`^\\s*${locale}: \\{`, 'm'));
  assert.match(read('site-search.js'), /paths: \['updates\.html'\]/);
});
