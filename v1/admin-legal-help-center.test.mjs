import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizeLegalHelp } from '../admin-legal-help-core.mjs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const html = read('admin.html');
const script = read('admin.js');
const data = read('legal-help-data.js');
const css = read('admin.css');

test('LEGAL HELP review supports localized filtering and reports incomplete answers', () => {
  const items = [
    { topic: 'ai', q: { ru: 'Доступен AI?', en: 'Is AI available?' }, a: { ru: 'Нет', en: 'No' } },
    { topic: 'privacy', q: { ru: 'Что хранится?' }, a: { ru: 'Данные браузера' } },
    { topic: 'unknown', q: { ru: 'Ignored' }, a: { ru: 'Ignored' } }
  ];
  const all = summarizeLegalHelp(items, 'ru');
  assert.equal(all.total, 2);
  assert.equal(all.missing, 0);
  assert.equal(summarizeLegalHelp(items, 'ru', 'AI', 'ai').entries.length, 1);
  assert.equal(summarizeLegalHelp(items, 'en').missing, 1);
  assert.equal(summarizeLegalHelp(items, 'fr').total, 0);
});

test('admin review rechecks the existing server permission and renders only as text', () => {
  assert.match(script, /legal-help-center/);
  assert.match(script, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(script, /module\.slug === 'legal-help-center'/);
  assert.match(script, /heading\.textContent = entry\.question/);
  assert.match(script, /answer\.textContent = entry\.answer/);
  assert.doesNotMatch(script.slice(script.indexOf('async function loadLegalHelpCenter'), script.indexOf('function openSystemHealth')), /\.from\(|\.insert\(|\.update\(|\.delete\(/);
  assert.match(html, /id="legalHelpPanel"/);
  assert.match(html, /id="legalHelpLocale"/);
  assert.match(html, /id="legalHelpTopic"/);
  assert.match(html, /id="legalHelpAdminSearch"/);
  assert.ok(html.indexOf('legal-help-data.js?v=1') < html.indexOf('admin.js?v=admin-legal-index-control-1'));
  assert.match(data, /Never send an IIN to LEGAL AI/);
  assert.match(css, /\.legal-help-entry h3/);
  assert.match(css, /\.legal-help-toolbar \{ grid-template-columns: minmax\(0, 1fr\); \}/);
});
