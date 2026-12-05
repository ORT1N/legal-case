import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('feature inventory rechecks server grants and shows only read-only module readiness', () => {
  const html = read('admin.html');
  const js = read('admin.js');
  assert.match(html, /id="featureInventoryPanel"/);
  assert.match(html, /data-copy="featureInventoryIntro"/);
  assert.match(js, /async function openFeatureInventory/);
  assert.match(js, /data\.some\(module => module\.slug === 'feature-control'\)/);
  assert.match(js, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(js, /featureInventoryConnectedValue/);
  assert.match(js, /featureInventoryPendingValue/);
  assert.match(js, /featureInventoryNotConnected/);
  assert.match(js, /textContent = String\(module\.title \|\| module\.slug \|\| ''\)/);
  assert.match(js, /featureInventoryOpen:'Проверить состояние инструментов'/);
  for (const language of ['kk', 'ru', 'en']) {
    assert.match(js, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ featureInventoryTitle:`));
  }
  const start = js.indexOf('async function loadFeatureInventory');
  const end = js.indexOf('async function loadHomeReview', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(js.slice(start, end), /\.from\(|\.insert\(|\.update\(|\.delete\(|functions\.invoke/);
});
