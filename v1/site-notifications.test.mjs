import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('settings stay compact and do not fetch or render release notices', () => {
  const visual = read('visual.js');
  const css = read('visual.css');
  const worker = read('sw.js');

  assert.doesNotMatch(visual, /lc-site-notice|Открыть историю обновлений|View update history/i);
  assert.match(visual, /lc-public-notifications/);
  assert.match(css, /\.lc-public-notification-list/);
  assert.match(visual, /lc-settings-admin-entry/);
  assert.match(visual, /site-theme-toggle/);
  assert.match(worker, /visual\.js\?v=design-system-12/);
  assert.match(worker, /visual\.css\?v=global-redesign-12/);
  assert.match(worker, /legal-case-learning-shell-v174/);
});

test('the standalone update history remains available in KZ/RU/EN', () => {
  const html = read('updates.html');
  const js = read('updates.js');
  assert.match(html, /id="updatesList"/);
  assert.match(html, /updates\.js\?v=updates-16/);
  for (const locale of ['kk', 'ru', 'en']) assert.match(js, new RegExp(`^\\s*${locale}: \\{`, 'm'));
  assert.match(read('site-search.js'), /paths: \['updates\.html'\]/);
});
