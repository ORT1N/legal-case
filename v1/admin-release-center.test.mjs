import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const html = read('admin.html');
const js = read('admin.js');
const css = read('admin.css');

test('Release Center is hidden and opens only for an active server-granted module', () => {
  assert.match(html, /id="releasePanel"[^>]*hidden/);
  assert.match(html, /id="releaseRevision"[^>]*hidden/);
  assert.match(js, /module\.slug === 'release-center'/);
  assert.match(js, /activeModules\.some\(module => module\.slug === 'release-center'\)/);
  assert.match(js, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(js, /access\.data\.some\(module => module\.slug === 'release-center'\)/);
});

test('Release Center reads only public build metadata and builds a fixed GitHub commit link', () => {
  const flow = js.slice(js.indexOf('async function loadReleaseRevision'), js.indexOf('function translationToken'));
  assert.match(flow, /fetchPublicHealthAsset\('build-info\.json'\)/);
  assert.match(js, /credentials:\s*'omit'/);
  assert.match(js, /cache:\s*'no-store'/);
  assert.match(flow, /\^\[a-f0-9\]\{40\}\$/i);
  assert.match(flow, /https:\/\/github\.com\/ORT1N\/legal-case\/commit\/\$\{revision\}/);
  assert.match(flow, /link\.textContent = revision\.slice\(0, 12\)/);
  assert.doesNotMatch(flow, /\.from\(|insert\(|update\(|delete\(|localStorage|service[_-]?role|secret[_-]?key|iin|email/i);
  assert.match(html, /href="updates\.html"[^>]*data-copy="releaseHistory"/);
});

test('Release Center is localized and responsive', () => {
  for (const locale of ['kk', 'ru', 'en']) {
    assert.match(js, new RegExp(`Object\\.assign\\(copy\\.${locale}, \\{[^}]*releaseTitle:`));
  }
  for (const id of ['releaseTitle', 'releaseCurrent', 'releaseStatus', 'releaseRefresh', 'closeRelease']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(css, /\.release-panel/);
  assert.match(css, /@media\s*\(max-width:\s*680px\)/);
});
