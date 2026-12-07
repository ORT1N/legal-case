import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('public settings show a localized badge for a new verified site release', () => {
  const visual = read('visual.js');
  const css = read('visual.css');
  const worker = read('sw.js');
  for (const copy of [
    'Сайт жаңартулары', 'Обновления сайта', 'Site updates',
    'заңнама жаңалықтары емес', 'не новости законодательства', 'not legal updates',
    'Жаңартулар тарихын ашу', 'Открыть историю обновлений', 'View update history'
  ]) assert.ok(visual.includes(copy), `Missing localized notice text: ${copy}`);
  assert.match(visual, /fetch\('\.\/build-info\.json',\{cache:'no-store',credentials:'omit'\}\)/);
  assert.match(visual, /\^\[a-f0-9\]\{40\}\$/);
  assert.match(visual, /lc_site_update_seen_v1/);
  assert.match(visual, /hasNewSiteRelease=seen!==latestRevision/);
  assert.match(visual, /noticeLink\.addEventListener\('click'/);
  assert.doesNotMatch(visual, /auth\.getUser|auth\.getSession|supabase|service_role|secret_key/i);
  assert.match(css, /\.lc-site-notice/);
  assert.match(css, /\.lc-site-notice a:focus-visible/);
  assert.match(css, /\.lc-site-notice-dot/);
  assert.match(worker, /legal-case-learning-shell-v156/);
  assert.match(worker, /visual\.js\?v=design-system-10/);
  assert.match(worker, /visual\.css\?v=global-redesign-10/);
});

test('all public pages load the versioned notification-capable settings and styles', () => {
  const pages = ['academy-preview.html', 'cases.html', 'cloud-auth.html', 'en.html', 'faq.html', 'goals.html', 'index.html', 'legal-ai-en.html', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-code.html', 'methodology.html', 'project.html', 'team.html', 'updates.html'];
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /visual\.js\?v=design-system-10/, `${page} is missing updated settings`);
    assert.match(html, /visual\.css\?v=global-redesign-10/, `${page} is missing notification styles`);
  }
});

test('empty public notification sections remain hidden despite their grid layout', () => {
  const visual = read('visual.js');
  const css = read('visual.css');
  assert.match(visual, /section\.hidden = rows\.length === 0/);
  assert.match(css, /\.lc-public-notifications\[hidden\]\s*\{\s*display:\s*none\s*!important/);
});
