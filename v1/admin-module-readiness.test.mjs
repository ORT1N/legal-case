import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('../admin.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../admin.css', import.meta.url), 'utf8');
const analyticsCopy = readFileSync(new URL('../admin-analytics-copy.js', import.meta.url), 'utf8');
const modulesMigration = readFileSync(new URL('../supabase/migrations/20261202140000_admin_module_access.sql', import.meta.url), 'utf8');

test('admin module readiness inventory matches the connected module entry points', () => {
  const registered = [...modulesMigration.matchAll(/\('([a-z][a-z0-9-]+)',\s*'[^']+'\)/g)].map(match => match[1]);
  const connected = [...script.matchAll(/const connectedModuleSlugs = new Set\(\[([^\]]+)\]\)/g)].flatMap(match => [...match[1].matchAll(/'([^']+)'/g)].map(item => item[1]));
  connected.push(...[...script.matchAll(/connectedModuleSlugs\.add\('([^']+)'\)/g)].map(match => match[1]));
  assert.equal(registered.length, 40);
  assert.equal(connected.length, 40);
  assert.deepEqual(connected.sort(), ['academy-management', 'access-center', 'admin-dashboard', 'analytics-center', 'arena-management', 'audit-center', 'backup-center', 'campus-management', 'case-management', 'case-pro-management', 'certificate-center', 'design-control', 'exam-management', 'feature-control', 'homepage-control', 'legal-ai-control', 'legal-code-center', 'legal-help-center', 'legal-index-control', 'legal-shield-control', 'media-library', 'maintenance-center', 'moderation-center', 'navigation-control', 'news-center', 'notification-center', 'platform-settings', 'privacy-center', 'release-center', 'report-center', 'resource-control', 'responsibility-control', 'role-management', 'security-center', 'session-control', 'support-center', 'system-health', 'translation-center', 'university-management', 'user-management'].sort());
  const connectedSet = new Set(connected);
  assert.deepEqual(registered.filter(slug => !connectedSet.has(slug)).sort(), []);
  assert.match(html, /id="backupCenterPanel"/);
  const status = readFileSync(new URL('../docs/GLOBAL-REDESIGN-IMPLEMENTATION-STATUS.md', import.meta.url), 'utf8');
  assert.match(status, /Delivery snapshot: 40\/40 LEGAL ADMIN entry points are connected; BACKUP CENTER provides guidance only and does not create or restore backups\./);
  assert.match(script, /notificationOpen:/);
  assert.match(script, /openNotificationCenter\(action\)/);
  assert.match(script, /moduleStatusReady:/);
  assert.match(script, /moduleStatusPending:/);
  assert.match(script, /designReviewOpen:/);
  assert.match(script, /designReviewIntro:/);
  assert.match(script, /navigationReviewOpen:/);
  assert.match(script, /navigationReviewIntro:/);
  assert.match(script, /securityReviewOpen:/);
  assert.match(script, /securityReviewIntro:/);
  assert.match(script, /shieldReviewOpen:/);
  assert.match(script, /shieldReviewIntro:/);
  assert.match(script, /roleCatalogOpen:/);
  assert.match(script, /userManagementOpen:/);
  assert.match(script, /sessionControlOpen:/);
  assert.match(script, /supportCenterOpen:/);
  assert.match(script, /roleCatalogIntro:/);
  assert.match(script, /campusReviewOpen:/);
  assert.match(script, /campusReviewIntro:/);
  assert.match(script, /resourceReviewOpen:/);
  assert.match(script, /resourceReviewIntro:/);
  assert.match(script, /newsReviewOpen:/);
  assert.match(script, /newsReviewIntro:/);
  assert.match(script, /mediaOpen:/);
  assert.match(script, /mediaIntro:/);
  assert.match(script, /universityReviewOpen:/);
  assert.match(script, /universityReviewIntro:/);
  assert.match(script, /examReviewOpen:/);
  assert.match(script, /examReviewIntro:/);
  assert.match(script, /certificateReviewOpen:/);
  assert.match(script, /certificateReviewIntro:/);
  assert.match(script, /aiReviewOpen:/);
  assert.match(script, /aiReviewIntro:/);
  assert.match(script, /arenaReviewOpen:/);
  assert.match(script, /arenaReviewIntro:/);
  assert.match(script, /caseProReviewOpen:/);
  assert.match(script, /caseProReviewIntro:/);
  assert.match(script, /caseProReviewScope:/);
  assert.match(analyticsCopy, /analyticsOpen:/);
  assert.match(script, /homeReviewOpen:/);
  assert.match(script, /homeReviewIntro:/);
  assert.match(script, /featureInventoryOpen:/);
  assert.match(script, /featureInventoryIntro:/);
  assert.match(script, /platformReviewIntro:/);
  assert.match(script, /openPlatformReview\(action\)/);
  assert.match(html, /id="platformReviewPanel"/);
  assert.match(script, /data\.some\(module => module\.slug === 'feature-control'\)/);
  assert.match(script, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(html, /id="featureInventoryPanel"/);
  assert.match(html, /id="featureInventoryRows"/);
  assert.match(script, /status\.dataset\.moduleStatus = panelConnected \? 'ready' : 'pending'/);
  assert.match(script, /status\.textContent = t\(panelConnected \? 'moduleStatusReady' : 'moduleStatusPending'\)/);
  for (const language of ['kk', 'ru', 'en']) {
    assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ moduleStatusReady:`));
  }
  assert.match(script, /moduleStatusReady:'Панель модуля доступна'/);
  assert.match(script, /moduleStatusReady:'Әкімші панелі қолжетімді'/);
  assert.match(script, /moduleStatusReady:'Module panel available'/);
  assert.doesNotMatch(script, /moduleStatusReady:'(?:Инструмент работает|Құрал жұмыс істейді|Tool available)'/);
  assert.match(html, /admin\.css\?v=admin-notifications-1/);
  assert.match(html, /admin\.js\?v=admin-academy-source-v4&amp;feature-inventory=1/);
  assert.match(html, /admin-analytics-copy\.js\?v=2/);
  assert.match(html, /id="analyticsPanel"/);
  assert.match(html, /id="caseProReviewPanel"/);
  assert.match(html, /caseProReviewMetrics/);
  assert.match(css, /\.module-status\[data-module-status="ready"\]/);
  assert.match(css, /\.module-status\[data-module-status="pending"\]/);
  const start = script.indexOf('function createModuleCard');
  const end = script.indexOf('async function fetchNavigationSource', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(script.slice(start, end), /fetch\(|\.rpc\(|\.from\(/);
});

test('every administrative module card opens its own action except the dashboard landing page', () => {
  const registered = [...modulesMigration.matchAll(/\('([a-z][a-z0-9-]+)',\s*'[^']+'\)/g)].map(match => match[1]);
  const start = script.indexOf('function createModuleCard');
  const end = script.indexOf('\n    return card;', start);
  assert.ok(start >= 0 && end > start);
  const cardBuilder = script.slice(start, end);

  for (const slug of registered) {
    if (slug === 'admin-dashboard') {
      assert.match(script, /\['groupOverview',\s*\['admin-dashboard'\]\]/);
      continue;
    }

    const marker = `if (module.slug === '${slug}')`;
    const branchStart = cardBuilder.indexOf(marker);
    assert.ok(branchStart >= 0, `${slug} has no module-card action branch`);
    const nextBranch = cardBuilder.indexOf("\n    if (module.slug === '", branchStart + marker.length);
    const branch = cardBuilder.slice(branchStart, nextBranch < 0 ? undefined : nextBranch);
    assert.match(branch, /addEventListener\('click'/, `${slug} has no usable action`);
    assert.match(branch, /open[A-Z][A-Za-z0-9]*\(/, `${slug} does not open a scoped panel`);
  }
});
