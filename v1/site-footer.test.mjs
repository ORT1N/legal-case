import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const htmlPages = readdirSync(root).filter(name => name.endsWith('.html') && name !== 'admin.html');
const footer = read('../site-footer.js');
const footerCss = read('../site-footer.css');
const accessibility = read('../accessibility.html');
const app = read('../app.js');
const sw = read('../sw.js');

test('public pages load the shared institutional footer assets', () => {
  assert.ok(htmlPages.length >= 15);
  for (const page of htmlPages) {
    const html = read(`../${page}`);
    assert.match(html, /site-footer\.css\?v=1/, `${page} is missing footer styles`);
    assert.match(html, /site-footer\.js\?v=7/, `${page} is missing the shared footer`);
  }
  assert.match(footer, /Закон\. Знания\. Справедливость\./);
  assert.match(footer, /Law\. Knowledge\. Justice\./);
  assert.match(footer, /Заң\. Білім\. Әділет\./);
  for (const path of ['index.html', 'en.html', 'cases.html', 'academy-preview.html', 'university.html', 'arena.html', 'legal-code.html', 'legal-index.html', 'legal-shield.html', 'project.html', 'faq.html', 'updates.html', 'accessibility.html']) {
    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), `Footer route does not exist: ${path}`);
  }
});

test('the English page language wins over a stale Kazakh or Russian browser preference', () => {
  const getLanguage = footer.slice(footer.indexOf('function getLanguage()'), footer.indexOf('let language = getLanguage()'));
  assert.ok(getLanguage.indexOf("if (pageLanguage === 'en') return 'en'") < getLanguage.indexOf("localStorage.getItem('lc_lang')"));
  assert.ok(getLanguage.indexOf("params.get('lang')") < getLanguage.indexOf("if (pageLanguage === 'en') return 'en'"));
});

test('footer links follow the active document language after the language switch', () => {
  const languageSwitch = footer.slice(footer.indexOf('new MutationObserver('));
  assert.match(languageSwitch, /\.observe\(document\.documentElement, \{ attributes: true, attributeFilter: \['lang'\] \}\)/);
  assert.match(languageSwitch, /const next = document\.documentElement\.lang\.toLowerCase\(\)\.slice\(0, 2\)/);
  assert.match(languageSwitch, /updateFooterLanguage\(\)/);
  const update = footer.slice(footer.indexOf('function updateFooterLanguage()'), footer.indexOf('\n  buildFooter();'));
  for (const path of ['cases.html', 'academy-preview.html', 'university.html', 'arena.html', 'legal-code.html', 'legal-shield.html', 'legal-index.html', 'project.html', 'faq.html', 'updates.html', 'accessibility.html']) {
    assert.ok(update.includes(`linkHref('${path}')`), `${path} should follow the active footer language`);
  }
  assert.match(update, /if \(Object\.hasOwn\(destinations, key\)\) node\.href = destinations\[key\]/);
});

test('privacy link keeps the English page in English and preserves kk/ru home routes', () => {
  assert.match(footer, /const privacyHref = \(\) => `\$\{langHome\(\)\}\$\{language === 'en' \? '\?' : '&'\}openPrivacy=1`;/);
  assert.equal((footer.match(/privacy(?:Link)?\.href = privacyHref\(\)/g) || []).length, 2);
  assert.doesNotMatch(footer, /index\.html\?lang=\$\{language\}&openPrivacy=1/);
});

test('footer revision link only displays a verified published build hash', () => {
  assert.match(footer, /fetch\('\.\/build-info\.json', \{ cache: 'no-store', credentials: 'omit' \}\)/);
  assert.match(footer, /\^\[a-f0-9\]\{40\}\$/i);
  assert.match(footer, /github\.com\/ORT1N\/legal-case\/commit\/\$\{hash\}/);
  assert.match(footer, /textContent = `\$\{text\('version'\)\}: \$\{hash\.slice\(0, 12\)\}`/);
  assert.doesNotMatch(footer, /innerHTML|service[_-]?role|secret[_-]?key/i);
});

test('footer distinguishes a pending build lookup from an unavailable version in all languages', () => {
  for (const message of ['Нұсқа тексерілуде…', 'Проверяем версию…', 'Checking version…']) assert.ok(footer.includes(message));
  assert.match(footer, /versionChecking/);
  assert.match(footer, /versionUnavailable/);
  assert.match(footer, /catch\(\(\) => \{[\s\S]*version\.dataset\.footerCopy = 'versionUnavailable'/);
  assert.match(sw, /site-footer\.js\?v=7/);
});

test('accessibility page is localized and reports current verification limits', () => {
  assert.match(accessibility, /id="accessibilityPage"/);
  assert.equal((footer.match(/accessibilityItems:/g) || []).length, 3);
  for (const id of ['skipLink', 'accessibilityNav', 'accessibilityHome', 'accessibilityCases', 'accessibilityHelpNav', 'accessibilityLanguage']) {
    assert.match(accessibility, new RegExp(`id="${id}"`));
  }
  assert.match(footer, /This page does not claim WCAG conformance/);
  assert.match(footer, /screen-reader testing across all pages/i);
  assert.match(footerCss, /@media\s*\(max-width:\s*640px\)/);
  assert.match(accessibility, /data-accessibility-language="en"/);
});

test('privacy notice can be opened from footer links without changing stored learning data', () => {
  assert.match(footer, /openPrivacy=1/);
  assert.match(app, /get\('openPrivacy'\) === '1'\) openModal\('privacyModal'\)/);
  assert.match(sw, /legal-case-learning-shell-v181/);
  assert.match(sw, /'\.\/accessibility\.html'/);
  assert.match(sw, /'\.\/site-footer\.css\?v=1'/);
  assert.match(sw, /'\.\/site-footer\.js\?v=7'/);
  assert.doesNotMatch(sw, /localStorage|auth\.sessions|user_records/i);
});
