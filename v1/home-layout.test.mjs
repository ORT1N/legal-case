import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { HOME_BLOCK_IDS, HOME_PUBLIC_BLOCK_IDS, HOME_DASHBOARD_IDS, HOME_LAYOUT_KEY, HOME_MODULE_IDS, mergeHomeLayouts, moveHomeBlock, normalizeHomeLayout, serializeHomeLayout } from '../home-layout-core.mjs';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('home layout preserves all twelve dashboard blocks for existing server layouts', () => {
  assert.equal(HOME_MODULE_IDS.length, 12);
  assert.equal(HOME_DASHBOARD_IDS.length, 12);
  assert.equal(HOME_BLOCK_IDS.length, 24);
  assert.equal(HOME_PUBLIC_BLOCK_IDS.length, 23);
});

test('legacy device settings migrate without losing hidden sections or order', () => {
  const migrated = normalizeHomeLayout({ version: 1, order: ['daily', 'learning', 'recent', 'stats'], hidden: ['learning', 'daily', 'recent'] });
  assert.equal(migrated.version, 2);
  assert.equal(migrated.order[0], 'case-day');
  assert.ok(migrated.order.indexOf('legal-case') < migrated.order.indexOf('legal-ai'));
  assert.ok(migrated.hidden.includes('legal-case'));
  assert.ok(migrated.hidden.includes('legal-ai'));
  assert.ok(migrated.hidden.includes('case-day'));
  assert.ok(migrated.hidden.includes('quick-actions'));
  assert.equal(migrated.order.length, 24);
});

test('layout normalization rejects unknown identifiers and round-trips version two', () => {
  assert.equal(normalizeHomeLayout('{broken').order.length, 24);
  const value = normalizeHomeLayout({ version: 2, order: ['arena', 'arena', 'unsafe'], hidden: ['feedback'] });
  assert.equal(value.order[0], 'arena');
  assert.equal(value.order.length, 24);
  assert.deepEqual(normalizeHomeLayout(serializeHomeLayout(value)), value);
  assert.equal(HOME_LAYOUT_KEY, 'lc_home_layout_v1');
});

test('published defaults merge with saved device preferences without losing either', () => {
  const published = { version:2, order:['academy','legal-case',...HOME_BLOCK_IDS.filter(id => !['academy','legal-case'].includes(id))], hidden:['legal-ai'] };
  const personal = { version:2, order:['arena','legal-case',...HOME_BLOCK_IDS.filter(id => !['arena','legal-case'].includes(id))], hidden:['feedback'] };
  const merged = mergeHomeLayouts(published, personal);
  assert.deepEqual(merged.order, normalizeHomeLayout(personal).order);
  assert.ok(merged.hidden.includes('legal-ai'));
  assert.ok(merged.hidden.includes('feedback'));
  assert.deepEqual(mergeHomeLayouts(published, null), normalizeHomeLayout(published));
});

test('homepage block movement stays inside its dashboard or service group', () => {
  const order = [...HOME_BLOCK_IDS];
  const serviceOrder = order.filter(id => HOME_MODULE_IDS.includes(id));
  const dashboardOrder = order.filter(id => HOME_DASHBOARD_IDS.includes(id));
  const movedService = moveHomeBlock(order, serviceOrder[1], -1);
  assert.deepEqual(movedService.filter(id => HOME_MODULE_IDS.includes(id)), [serviceOrder[1], serviceOrder[0], ...serviceOrder.slice(2)]);
  assert.deepEqual(movedService.filter(id => HOME_DASHBOARD_IDS.includes(id)), dashboardOrder);
  const movedDashboard = moveHomeBlock(order, dashboardOrder[1], -1);
  assert.deepEqual(movedDashboard.filter(id => HOME_DASHBOARD_IDS.includes(id)), [dashboardOrder[1], dashboardOrder[0], ...dashboardOrder.slice(2)]);
  assert.deepEqual(movedDashboard.filter(id => HOME_MODULE_IDS.includes(id)), serviceOrder);
  assert.deepEqual(moveHomeBlock(order, dashboardOrder[0], -1), order);
  assert.deepEqual(moveHomeBlock(order, serviceOrder.at(-1), 1), order);
});

test('KZ/RU and EN homes expose each of the 23 public blocks exactly once', () => {
  for (const file of ['index.html', 'en.html']) {
    const html = read(file);
    assert.match(html, /id="homeCustomizeButton"/);
    assert.match(html, /home-layout-controls\.mjs\?v=12/);
    for (const id of HOME_PUBLIC_BLOCK_IDS) assert.equal((html.match(new RegExp(`data-home-block="${id}"`, 'g')) || []).length, 1, `${file}: ${id}`);
    assert.doesNotMatch(html, /data-home-block="updates"/);
    assert.match(html, /id="homeRecentItems"/);
    assert.match(html, /home-feedback\.mjs/);
  }
});

test('news and certificate notices are factual and feedback stays local', () => {
  const html = read('index.html') + read('en.html');
  assert.match(html, /There is no live legal news feed/);
  assert.match(html, /Certificate issuance is not available yet/);
  assert.match(html, /not sent to the team/);
  const feedback = read('home-feedback.mjs');
  assert.match(feedback, /localStorage\.setItem/);
  assert.doesNotMatch(feedback, /fetch\(|XMLHttpRequest|supabase/i);
});

test('personal home settings stay local while published defaults use a bounded anonymous read', () => {
  const controls = read('home-layout-controls.mjs');
  assert.match(controls, /Настройки сохраняются только на этом устройстве/);
  assert.match(controls, /These settings are stored on this device only/);
  assert.match(controls, /localStorage\.setItem\(HOME_LAYOUT_KEY/);
  assert.match(controls, /fetch\(url,\s*\{/);
  assert.match(controls, /credentials:\s*'omit'/);
  assert.match(controls, /cache:\s*'no-store'/);
  assert.match(controls, /\/rest\/v1\/site_home_layout/);
  assert.match(controls, /AbortController/);
  assert.doesNotMatch(controls, /method:\s*'POST'|iin|email/i);
  assert.match(controls, /mergeHomeLayouts\(publishedLayout, personalLayout\)/);
  const css = read('ed-home.css');
  assert.match(css, /@media\(max-width:620px\)/);
  assert.match(css, /min-height:44px/);
  assert.match(css, /\[data-home-block\]\[hidden\]\{display:none!important\}/);
  const design = read('global-design.css');
  assert.match(design, /\.theme-navy \.ed-welcome::after[\s\S]*background: url\("logo\.png"\)/);
  assert.match(design, /@media \(min-width: 701px\) and \(max-width: 860px\)[\s\S]*?\.ed-home \.ed-welcome p \{ max-width: min\(42ch, calc\(100% - 190px\)\); \}[\s\S]*?\.theme-navy \.ed-welcome::after \{ width: 112px; inset-inline-end: 24px; opacity: \.24; \}/);
  assert.match(design, /@media \(max-width: 700px\)[\s\S]*?\.theme-navy \.ed-welcome::after \{ display: none; \}/);
});
