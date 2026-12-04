import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarizePublicNavigation } from '../admin-navigation-core.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const routeNames = ['home','goals','method','cases','faq','team','academy','university','legal-code'];
const keyNames = ['nav_home','nav_goals','nav_method','nav_cases','nav_faq','nav_team','nav_academy','nav_university','nav_legal_code'];
const files = ['index.html','goals.html','methodology.html','cases.html','faq.html','team.html','academy-preview.html','university.html','legal-code.html'];
const snapshot = (home, language) => ({
  links: files.map((file,index) => ({
    href: index === 0 ? home : file,
    label: `${language} ${routeNames[index]}`,
    key: keyNames[index]
  })),
  locales: ['kk','ru','en']
});
const translations = `const I18N = {\n    kk: { ${keyNames.map(key => `${key}: 'kz'`).join(', ')} },\n    ru: { ${keyNames.map(key => `${key}: 'ru'`).join(', ')} },\n    en: { ${keyNames.map(key => `${key}: 'en'`).join(', ')} }\n  };`;

function readHomeNavigation(path) {
  const html = read(path);
  const nav = html.match(/<nav\b(?=[^>]*\bid=["']mainNav["'])[^>]*>([\s\S]*?)<\/nav>/i)?.[1];
  const switcher = html.match(/<div\b(?=[^>]*\bclass=["'][^"']*\blang-switch\b[^"']*["'])[^>]*>([\s\S]*?)<\/div>/i)?.[1];
  assert.ok(nav && switcher, `${path} should contain the shared header and language switch`);
  const links = [...nav.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(([, attributes, label]) => ({
    href: attributes.match(/\bhref=["']([^"']+)["']/i)?.[1] || '',
    label: label.replace(/<[^>]*>/g, '').trim(),
    key: attributes.match(/\bdata-i18n=["']([^"']+)["']/i)?.[1] || ''
  }));
  const locales = [...switcher.matchAll(/\b(?:data-lang|hreflang)=["'](kk|ru|en)["']/gi)].map(([, locale]) => locale);
  return { links, locales };
}

test('public KZ/RU and EN navigation share the eight published destinations and three languages', () => {
  const summary = summarizePublicNavigation({
    localPage: snapshot('index.html','kk'),
    englishPage: snapshot('en.html','en'),
    translations
  });
  assert.equal(summary.local.count, 9);
  assert.equal(summary.english.count, 9);
  assert.equal(summary.sharedDestinationCount, 9);
  assert.deepEqual(summary.local.missingRoutes, []);
  assert.deepEqual(summary.english.missingRoutes, []);
  assert.deepEqual(summary.missingMarkupKeys, []);
  assert.deepEqual(summary.missingTranslationKeys, { kk:[], ru:[] });
  assert.equal(summary.englishLabelsPresent, 9);
  assert.deepEqual(summary.localMissingLocales, []);
  assert.deepEqual(summary.englishMissingLocales, []);
});

test('current published homepage source has matching route sets and complete KZ/RU/EN navigation labels', () => {
  const summary = summarizePublicNavigation({
    localPage: readHomeNavigation('index.html'),
    englishPage: readHomeNavigation('en.html'),
    translations: read('app.js')
  });
  assert.equal(summary.local.count, 9);
  assert.equal(summary.english.count, 9);
  assert.equal(summary.sharedDestinationCount, 9);
  assert.deepEqual(summary.local.missingRoutes, []);
  assert.deepEqual(summary.english.missingRoutes, []);
  assert.deepEqual(summary.local.unrecognizedHrefs, []);
  assert.deepEqual(summary.english.unrecognizedHrefs, []);
  assert.deepEqual(summary.missingMarkupKeys, []);
  assert.deepEqual(summary.missingTranslationKeys, { kk:[], ru:[] });
  assert.equal(summary.englishLabelsPresent, 9);
  assert.deepEqual(summary.localMissingLocales, []);
  assert.deepEqual(summary.englishMissingLocales, []);
});

test('navigation review reports missing, duplicate, external, and untranslated destinations', () => {
  const local = snapshot('index.html','kk');
  local.links = local.links.slice(0, 7);
  local.links.push({ href:'https://example.org/elsewhere', label:'external', key:'nav_home' });
  const en = snapshot('en.html','en');
  en.links.push({ href:'cases.html', label:'duplicate', key:'' });
  const summary = summarizePublicNavigation({
    localPage: local,
    englishPage: en,
    translations: `const I18N = {\n    kk: { nav_home: 'kz' },\n    ru: { nav_home: 'ru' },\n    en: { nav_home: 'en' }\n  };`
  });
  assert.ok(summary.local.missingRoutes.length > 0);
  assert.deepEqual(summary.local.unrecognizedHrefs, ['https://example.org/elsewhere']);
  assert.deepEqual(summary.english.duplicateRoutes, ['cases']);
  assert.ok(summary.missingMarkupKeys.length > 0);
  assert.equal(summary.missingTranslationKeys.ru.length, 8);
});

test('navigation-control is localized, rechecks server permissions, and only reads public pages', () => {
  const html = read('admin.html');
  const script = read('admin.js');
  const readiness = read('v1/admin-module-readiness.test.mjs');
  assert.match(html, /id="navigationReviewPanel"/);
  assert.match(html, /id="navigationReviewMetrics"/);
  assert.match(script, /module\.slug === 'navigation-control'/);
  assert.match(script, /data\.some\(module => module\.slug === 'navigation-control'\)/);
  assert.match(script, /summarizePublicNavigation/);
  assert.match(script, /credentials:\s*'omit'/);
  for (const language of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ navigationReviewTitle:`));
  const start = script.indexOf('async function loadNavigationReview');
  const end = script.indexOf('let designReviewBackFocus = null;', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(script.slice(start, end), /\.from\(|\.update\(|\.insert\(|\.delete\(/);
  assert.match(readiness, /navigation-control/);
});
