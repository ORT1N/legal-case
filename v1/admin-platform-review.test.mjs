import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizePublicPlatform } from '../admin-platform-review-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const sources = {
  buildText: JSON.stringify({ revision: 'abcdef0123456789abcdef0123456789abcdef01' }),
  localHtml: '<html lang="kk"><button data-lang="ru">RU</button></html>',
  englishHtml: '<html lang="en"></html>',
  worker: "const CACHE_NAME = 'legal-case-learning-shell-124';"
};

test('platform configuration review summarizes only validated public release settings', () => {
  assert.deepEqual(summarizePublicPlatform(sources), {
    revision: 'abcdef012345',
    languages: ['KZ', 'RU', 'EN'],
    shellVersion: 'v124'
  });
});

test('platform review rejects missing, malformed, or incomplete public settings', () => {
  for (const input of [
    { ...sources, buildText: '{bad json' },
    { ...sources, buildText: JSON.stringify({ revision: 'abcdef' }) },
    { ...sources, localHtml: '<html lang="kk"></html>' },
    { ...sources, englishHtml: '<html lang="ru"></html>' },
    { ...sources, worker: 'no cache generation' }
  ]) assert.throws(() => summarizePublicPlatform(input));
});

test('Platform Settings is a server-grant-checked, bounded, read-only source review', () => {
  const html = read('admin.html');
  const js = read('admin.js');
  assert.match(html, /id="platformReviewPanel"[^>]*hidden/);
  assert.match(html, /data-copy="platformReviewScope"/);
  assert.match(html, /platform-review=1/);
  assert.match(js, /activeModules\.some\(module => module\.slug === 'platform-settings'\)/);
  assert.match(js, /data\.some\(module => module\.slug === 'platform-settings'\)/);
  assert.match(js, /fetchPublicHealthAsset\(path\)/);
  assert.match(js, /byteLength > limit/);
  assert.match(js, /credentials:\s*'omit'/);
  const start = js.indexOf('async function loadPlatformReview');
  const end = js.indexOf('async function loadHomeReview', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(js.slice(start, end), /\.from\(|\.insert\(|\.update\(|\.delete\(|functions\.invoke|localStorage|service[_-]?role|secret[_-]?key|iin|email/i);
  for (const language of ['kk', 'ru', 'en']) {
    assert.match(js, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ platformReviewTitle:`));
  }
});
