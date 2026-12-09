import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

test('case review page is localized, reachable, and included in the offline shell', () => {
  const page = read('study-review.html');
  const english = read('en.html');
  const home = read('index.html');
  const search = read('site-search.js');
  const breadcrumbs = read('breadcrumbs-v2.js');
  const icons = read('legal-icons.js');
  const worker = read('sw.js');

  assert.match(page, /study-review-page\.mjs\?v=2/);
  for (const asset of ['study-review.css?v=1', 'study-review-page.mjs?v=2', 'study-review-core.mjs', 'study-review-profile.mjs', 'study-review.html']) assert.ok(worker.includes(asset));
  assert.match(english, /study-review\.html\?lang=en/);
  assert.match(home, /study-review\.html\?lang=kk/);
  assert.match(search, /paths: \['study-review\.html'\]/);
  assert.match(breadcrumbs, /'study-review\.html': 'studyReview'/);
  assert.match(icons, /'study-review\.html':'book'/);
  assert.match(worker, /legal-case-learning-shell-v181/);
});

test('review uses only published case content, verified translations and safe text rendering', () => {
  const script = read('study-review-page.mjs');
  const data = read('cases.js');
  const translations = read('case-translations.en.js');

  assert.match(script, /window\.INITIAL_CASES\.filter\(item => item\?\.status === 'published'/);
  assert.match(data, /LEGAL_CASE_PUBLIC_CATEGORIES/);
  assert.match(translations, /window\.localizeLegalCaseField =/);
  assert.match(script, /localizeLegalCaseField\(item, field, language\)/);
  assert.match(script, /officialHosts = new Set\(\['adilet\.zan\.kz', 'www\.adilet\.zan\.kz', 'egov\.kz', 'www\.gov\.kz', 'gov\.kz'\]\)/);
  assert.match(script, /textContent = String\(text\)/);
  assert.doesNotMatch(script, /innerHTML|outerHTML|document\.write|fetch\(|XMLHttpRequest|\.rpc\(|\.from\(/i);
  assert.doesNotMatch(read('study-review.html'), /<input[^>]*(?:iin|password|email|tel)/i);
});

test('review schedule stays local and waits for verified account status before choosing a profile', () => {
  const script = read('study-review-page.mjs');
  const profile = read('study-review-profile.mjs');
  const helper = read('home-cloud-session.js');
  const page = read('study-review.html');

  assert.match(page, /home-cloud-session\.js\?v=2/);
  assert.match(script, /waitForCloudVerification\(\)/);
  assert.match(script, /cloudAuthenticated: auth/);
  assert.match(profile, /if \(cloudAuthenticated\)/);
  assert.match(profile, /caseDraftScope/);
  assert.match(script, /readStudyReviewSchedule\(context\.storage, context\.scope, caseIds\)/);
  assert.match(script, /writeStudyReview\(context\.storage, context\.scope, item\.id/);
  assert.doesNotMatch(script + profile, /service_role|SUPABASE_SERVICE_ROLE|fetch\(|XMLHttpRequest|\.rpc\(|\.from\(/i);
  assert.match(helper, /LEGAL_CASE_HOME_AUTH_STATUS = hasStoredSession\(\) \? 'checking' : 'ready'/);
  assert.match(helper, /window\.LEGAL_CASE_HOME_AUTH_STATUS = 'ready'/);
});

test('case review has all three languages, bounded rating choices, and accessible empty and reveal states', () => {
  const page = read('study-review.html');
  const script = read('study-review-page.mjs');
  const css = read('study-review.css');

  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`^  ${locale}: \\{`, 'm'));
  for (const label of ["controlsLabel: 'Кейстерді таңдау'", "controlsLabel: 'Выбор кейсов'", "controlsLabel: 'Case filters'"]) assert.ok(script.includes(label));
  assert.match(script, /\.study-review-controls'\)\.setAttribute\('aria-label', t\('controlsLabel'\)\)/);
  assert.match(script, /\.brand'\)\.setAttribute\('aria-label', `LEGAL CASE · \$\{t\('home'\)\}`\)/);
  assert.match(script, /\.burger'\)\.setAttribute\('aria-label', t\('menuLabel'\)\)/);
  for (const delay of ['10 мин', '1 день', '3 дня', '7 дней', '10 min', '1 day', '3 days', '7 days']) assert.ok(script.includes(delay));
  assert.match(page, /aria-live="polite"/);
  assert.match(page, /id="reviewAnswer"[^>]*hidden/);
  assert.match(page, /id="reviewRatings"[^>]*hidden/);
  assert.match(script, /historyCount: count/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /focus-visible/);
  assert.match(script, /prefers-reduced-motion|aria-pressed/);
});
