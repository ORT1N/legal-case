import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { HOME_BLOCK_IDS, HOME_LAYOUT_KEY, normalizeHomeLayout, serializeHomeLayout } from '../home-layout-core.mjs';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('home layout normalization keeps only known blocks and fills missing defaults', () => {
  assert.deepEqual(normalizeHomeLayout({
    version: 1,
    order: ['daily', 'daily', 'unsafe', 'learning'],
    hidden: ['stats', 'private', 'stats']
  }), {
    version: 1,
    order: ['daily', 'learning', 'stats', 'continue', 'favorites', 'recommendations', 'question', 'recent', 'about', 'updates'],
    hidden: ['stats']
  });
  assert.deepEqual(normalizeHomeLayout('{broken'), { version: 1, order: [...HOME_BLOCK_IDS], hidden: [] });
  assert.deepEqual(normalizeHomeLayout({ version: 2, order: ['daily'], hidden: [] }), { version: 1, order: [...HOME_BLOCK_IDS], hidden: [] });
});

test('home layout serialization round-trips a supported local preference only', () => {
  const value = { version: 1, order: ['daily', 'stats', 'learning', 'continue', 'favorites', 'recommendations', 'question', 'recent', 'about', 'updates'], hidden: ['learning'] };
  assert.deepEqual(normalizeHomeLayout(serializeHomeLayout(value)), value);
  assert.equal(HOME_LAYOUT_KEY, 'lc_home_layout_v1');
});

test('both home languages expose the same local layout controls and sections', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    assert.match(html, /id="homeCustomizeButton"/);
    assert.match(html, /home-layout-controls\.mjs\?v=8/);
    for (const id of HOME_BLOCK_IDS) assert.match(html, new RegExp(`data-home-block="${id}"`));
    assert.match(html, /id="homeRecentItems"/);
  }
  const controls = read('home-layout-controls.mjs');
  assert.match(controls, /Настройки сохраняются только на этом устройстве/);
  assert.match(controls, /These settings are stored on this device only/);
  assert.match(controls, /continue: 'Продолжить обучение'/);
  assert.match(controls, /continue: 'Continue learning'/);
  assert.match(controls, /favorites: 'Избранные кейсы'/);
  assert.match(controls, /favorites: 'Saved cases'/);
  assert.match(controls, /recommendations: 'Рекомендация для вас'/);
  assert.match(controls, /recommendations: 'Recommended for you'/);
  assert.match(controls, /about: 'О проекте'/);
  assert.match(controls, /about: 'About the project'/);
  assert.match(controls, /updates: 'Обновления сайта'/);
  assert.match(controls, /updates: 'Site updates'/);
  assert.match(controls, /localStorage\.setItem\(HOME_LAYOUT_KEY/);
  assert.match(controls, /lc_site_recent_pages/);
  assert.match(controls, /lc:recent-pages-changed/);
  assert.doesNotMatch(controls, /'admin\.html'|'cloud-auth\.html'/);
  assert.doesNotMatch(controls, /fetch\(|supabase|iin|email/i);
  const css = read('ed-home.css');
  assert.match(css, /\.home-layout-control\{min-width:44px;min-height:44px/);
  assert.match(css, /\[data-home-block\]\[hidden\]\{display:none!important\}/);
});
