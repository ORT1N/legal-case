import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');

test('Kazakh/Russian and English homepages share the redesign assets', () => {
  const home = read('index.html');
  const english = read('en.html');

  assert.match(home, /global-design\.css\?v=phase13/);
  assert.match(english, /global-design\.css\?v=phase13/);
  assert.match(home, /ed-home\.css\?v=home-25-redesign-1/);
  assert.match(english, /ed-home\.css\?v=home-25-redesign-1/);
  assert.match(english, /<html lang="en">/i);
  assert.match(english, /href="en\.html" class="active" aria-current="page">Home/);
});

test('all public content pages load the shared global design tokens', () => {
  const publicPages = [
    'academy-preview.html', 'cases.html', 'cloud-auth.html', 'en.html', 'faq.html', 'legal-index.html', 'legal-shield.html',
    'goals.html', 'index.html', 'legal-code.html', 'methodology.html', 'project.html', 'team.html',
  ];

  for (const page of publicPages) {
    assert.match(read(page), /global-design\.css\?v=phase13/, `${page} must use the shared design system`);
  }
});

test('English home exposes the full English case catalog', () => {
  const english = read('en.html');
  const homeScript = read('ed-home.js');

  assert.match(homeScript, /English translations are available for all 150 published cases/);
  assert.match(english, /practice cases in Kazakh, Russian, and English/);
  assert.doesNotMatch(english, /English case translations are being prepared|currently available in Kazakh and Russian/);
  assert.doesNotMatch(english, /ORTAQ|December 4|December 10|December 11/i);
});

test('settings lock the dark and gold appearance and keep administrator access', () => {
  const homeScript = read('ed-home.js');
  const designScript = read('visual.js');
  const designControls = read('design-controls.js');

  assert.match(homeScript, /translate\('Войти', 'Войти', 'Sign in'\)/);
  assert.match(homeScript, /root\.lang === 'en' \? 'en'/);
  assert.match(designScript, /b\.dataset\.lcAccent='gold'/);
  assert.match(designControls, /body\.dataset\.lcAccent = 'gold'/);
  assert.doesNotMatch(designScript, /lc-design-tools|Accent color|label\.htmlFor=select\.id/);
  assert.doesNotMatch(designControls, /Accent color|Цвет акцента|Изумрудный|accent-picker/i);
  assert.match(designScript, /dataset\.lcTheme='dark'/);
  assert.match(designScript, /querySelectorAll\('\.site-theme-toggle'\).*button\.remove\(\)/);
  assert.doesNotMatch(designControls, /lcThemeMode|lc_clean_theme|site-theme-toggle|Тема оформления|toggleTheme/);
  assert.match(designScript, /panel\.append\(title\)/);
  assert.match(designScript, /panel\.append\(adminEntry\)/);
  assert.match(designScript, /settings\.append\(settingsButton,panel\)/);
});

test('settings cache bust removes stale accent, fullscreen, and update controls', () => {
  for (const page of ['index.html', 'en.html', 'cases.html', 'academy-preview.html']) {
    const html = read(page);
    assert.match(html, /visual\.js\?v=design-system-16/, `${page} should fetch the fixed gold settings`);
    assert.match(html, /design-controls\.js\?v=5/, `${page} should fetch current settings controls`);
  }
  const visual = read('visual.js');
  assert.match(visual, /querySelectorAll\('\.site-theme-toggle'\)\.forEach\(\(button\)=>button\.remove\(\)\)/);
  assert.match(visual, /b\.dataset\.lcAccent='gold'/);
  assert.doesNotMatch(visual, /fullscreen|полноэкранный|Обновления сайта|accent-picker/i);
});

test('cloud authentication supports the English interface and remembers its language', () => {
  const page = read('cloud-auth.html');
  const script = read('cloud-auth.js');
  assert.match(page, /data-lang="en"/);
  assert.match(page, /cloud-auth\.js\?v=production-13/);
  assert.match(script, /en: \{/);
  assert.match(script, /savedLanguage === 'ru' \|\| savedLanguage === 'en'/);
  for (const label of ['Email address', 'Create account', 'Confirm your email']) assert.ok(script.includes(label));
});

test('public home menu no longer offers the demo reset action', () => {
  const app = read('app.js');
  const start = app.indexOf('function renderCompetition()');
  const end = app.indexOf('\n', start);

  assert.notEqual(start, -1);
  assert.doesNotMatch(app.slice(start, end), /v5Demo|Демо без ИИН|ЖСН-сыз демо/);
  assert.doesNotMatch(app, /function startDemo\(/);
  assert.doesNotMatch(app, /removeItem\(STORAGE_KEYS\.PROGRESS\)/);
});

test('browser-side admin authentication and seeded credentials are disabled', () => {
  const app = read('app.js');

  assert.doesNotMatch(app, /OWNER_ACCOUNT|DEMO Owner|demo2026/);
  assert.doesNotMatch(app, /state\.admins\.find\(\(a\) => a\.login/);
  assert.doesNotMatch(app, /escapeHtml\(a\.pass\)/);
  assert.match(app, /state\.activeAdmin = null/);
  assert.match(app, /loginBtn\.onclick = \(\) => \{ window\.location\.href = 'cloud-auth\.html'; \}/);
});

test('case catalog filters can be shared in a direct URL', () => {
  const app = read('app.js');
  const casesPage = read('cases.html');

  assert.match(app, /function readCatalogLocation\(\)/);
  assert.match(app, /function syncCatalogLocation\(historyMode = 'replace'\)/);
  assert.match(app, /new URLSearchParams\(window\.location\.search\)/);
  assert.match(app, /url\.searchParams\.set\(key, value\)/);
  assert.match(app, /sort: state\.caseSort/);
  assert.match(app, /window\.addEventListener\('popstate'/);
  assert.match(casesPage, /id="caseSortSelect"/);
  assert.match(app, /localeCompare\(localizeCase\(b\.title, b, 'title'\), locale\)/);
});

test('case catalog empty state offers an accessible filter reset', () => {
  const app = read('app.js');
  const design = read('global-design.css');

  assert.match(app, /class="case-empty-state lc-card" data-lc-card-kind="case" data-lc-card-state="empty"><p class="lc-card__state" role="status">/);
  assert.match(app, /data-reset-case-filters/);
  assert.match(app, /state\.selectedCategory = 'all'/);
  assert.match(app, /state\.statusFilter = 'all'/);
  assert.match(design, /\.case-empty-state/);
});

test('event branding and the public jury demo entry are retired', () => {
  for (const file of ['app.js', 'cases.html', 'project.html', 'v1/index.html', 'v1/home.mjs', 'v1-next/app/home.tsx', 'README.txt']) {
    assert.doesNotMatch(read(file), /ORTAQ/i, `${file} should not expose the retired event branding`);
  }

  const retiredEventCopy = /конкурсный прототип|конкурстық прототип|ORTAQ\s+2026|December 4|December 10|December 11|4 декабря|10\s*[-–]\s*11 декабря/i;
  for (const file of ['goals.html', 'faq.html', 'methodology.html', 'team.html']) {
    assert.doesNotMatch(read(file), retiredEventCopy, `${file} should not expose old competition copy`);
    assert.match(read(file), /id="demoNotice"[^>]*>Оқу нұсқасы<\/aside>/, `${file} should use a neutral Kazakh fallback`);
  }

  const admin = read('admin.html');
  assert.match(admin, /id="loginForm"/);
  assert.match(admin, /id="mfaForm"/);
  assert.doesNotMatch(admin, /вход для жюри|вход для гостей|публичная демо-админка/i);
  assert.doesNotMatch(admin, /ORTAQ|Демо без ИИН/i);
  assert.equal(existsSync(new URL('admin-demo.js', root)), false);
  const retiredEventRoute = read('ortaq2026/index.html');
  assert.match(retiredEventRoute, /http-equiv="refresh" content="0; url=\.\.\/index\.html"/);
  assert.ok(!existsSync(new URL('ortaq2026/demo.js', root)), 'Retired event demo script must not ship');
  assert.ok(!existsSync(new URL('ortaq2026/demo.css', root)), 'Retired event demo styles must not ship');
});

test('shared home design supports mobile, visible focus and reduced motion', () => {
  const css = read('global-design.css');

  assert.match(css, /@media \(max-width: 700px\)/);
  assert.match(css, /focus-visible/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test('personal homepage summarizes only the signed-in learner progress', () => {
  const app = read('app.js');
  const home = read('index.html');
  const englishHome = read('en.html');
  assert.match(home, /id="edPersonalHome"[^>]*hidden/);
  assert.match(englishHome, /id="edPersonalHome"[^>]*hidden/);
  assert.match(app, /panel\.hidden = !localMember/);
  assert.match(app, /guestHero\.hidden = isMember/);
  assert.match(app, /memberHero\.hidden = !isMember/);
  assert.match(app, /state\.currentUser\s*\?\s*`<button type="button" class="btn btn-outline btn-sm" id="openProfileBtn">/);
  assert.match(app, /computeProgressMetrics\(state\.progress\)/);
  assert.match(app, /state\.bookmarks\.filter\(\(id\) => savedIds\.has\(id\)\)/);
  assert.doesNotMatch(app.match(/function renderPersonalHome\(\) \{[\s\S]*?\n  \}/)?.[0] || '', /iin|fio|email/i);
});

test('English desktop brand keeps its label visible over the dark header', () => {
  const css = read('ed-home.css');
  assert.match(css, /\.ed-home-page \.brand-text \{ display: flex; \}/);
  assert.match(css, /\.ed-home-page \.brand-title \{ display: block; color: #fff; \}/);
});

test('320px and 375px homepage headers wrap into branded and control rows without clipping', () => {
  const css = read('ed-home.css');
  assert.match(css, /@media\(max-width:400px\)\{\.ed-home-page \.header-inner\{flex-wrap:wrap/);
  assert.match(css, /\.ed-home-page \.brand\{flex:1 0 100%/);
  assert.match(css, /\.ed-home-page \.header-actions\{width:100%/);
  assert.match(css, /@media\(max-width:360px\)\{\.ed-home-page \.brand-logo\{display:none\}\}/);
});

test('all homepages display the actual number of legal areas', () => {
  const home = read('index.html');
  const page = read('en.html');
  const context = vm.createContext({});
  vm.runInContext(read('cases.js'), context);
  const categories = vm.runInContext('LEGAL_CATEGORIES.length - 1', context);
  assert.match(home, new RegExp(`id="statBranches">${categories}<\\/strong>`));
  assert.match(page, new RegExp(`id="statBranches">${categories}<\\/strong>`));
  assert.ok(page.includes('<span>areas of law</span>'));
});

test('methodology and FAQ use the current 16-area catalog count', () => {
  const app = read('app.js');
  const helpData = read('legal-help-data.js');
  assert.match(app, /step_1_d: '16 құқықтық бағыттың бірін таңдаңыз/);
  assert.match(app, /step_1_d: 'Выберите одно из 16 направлений/);
  assert.match(helpData, /150 оқу кейсі 16 бағытқа бөлінген/);
  assert.match(helpData, /150 учебных кейсов распределены по 16 направлениям/);
});
