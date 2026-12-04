import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('../admin.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../admin.css', import.meta.url), 'utf8');
const modulesMigration = readFileSync(new URL('../supabase/migrations/20261202140000_admin_module_access.sql', import.meta.url), 'utf8');

test('admin cards distinguish working tools from modules that are not connected yet', () => {
  const registered = [...modulesMigration.matchAll(/\('([a-z][a-z0-9-]+)',\s*'[^']+'\)/g)].map(match => match[1]);
  const operational = [...script.matchAll(/const operationalModuleSlugs = new Set\(\[([^\]]+)\]\)/g)].flatMap(match => [...match[1].matchAll(/'([^']+)'/g)].map(item => item[1]));
  assert.equal(registered.length, 40);
  assert.deepEqual(operational.sort(), ['academy-management', 'admin-dashboard', 'audit-center', 'campus-management', 'case-management', 'certificate-center', 'design-control', 'exam-management', 'homepage-control', 'legal-ai-control', 'legal-code-center', 'legal-help-center', 'legal-index-control', 'legal-shield-control', 'media-library', 'navigation-control', 'news-center', 'privacy-center', 'release-center', 'report-center', 'resource-control', 'responsibility-control', 'role-management', 'security-center', 'system-health', 'translation-center', 'university-management'].sort());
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
  assert.match(script, /homeReviewOpen:/);
  assert.match(script, /homeReviewIntro:/);
  assert.match(script, /status\.dataset\.moduleStatus = operational \? 'ready' : 'pending'/);
  assert.match(script, /status\.textContent = t\(operational \? 'moduleStatusReady' : 'moduleStatusPending'\)/);
  for (const language of ['kk', 'ru', 'en']) {
    assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ moduleStatusReady:`));
  }
  assert.match(html, /admin\.css\?v=admin-media-library-1/);
  assert.match(html, /admin\.js\?v=admin-legal-ai-review-1/);
  assert.match(css, /\.module-status\[data-module-status="ready"\]/);
  assert.match(css, /\.module-status\[data-module-status="pending"\]/);
  const start = script.indexOf('function createModuleCard');
  const end = script.indexOf('async function fetchNavigationSource', start);
  assert.ok(start >= 0 && end > start);
  assert.doesNotMatch(script.slice(start, end), /fetch\(|\.rpc\(|\.from\(/);
});
