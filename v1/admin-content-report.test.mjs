import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildAdminContentReport } from '../admin-report-core.mjs';

const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('../admin.js', import.meta.url), 'utf8');
const migration = readFileSync(new URL('../supabase/migrations/20261202140000_admin_module_access.sql', import.meta.url), 'utf8');

const goodCase = (id, status = 'published') => ({
  id, status, category: 'labor',
  title: { kk: 'KZ', ru: 'RU' }, desc: { kk: 'KZ desc', ru: 'RU desc' },
  explanation: { kk: 'KZ explanation', ru: 'RU explanation' },
  options: { kk: ['one', 'two'], ru: ['one', 'two'] }
});

test('content report counts only published cases, verified English translations and complete localized entries', () => {
  const report = buildAdminContentReport(
    [goodCase('one'), goodCase('two'), goodCase('draft', 'draft')],
    [{ id: 'labor' }, { id: 'family' }],
    [{ kk: 'KZ term', ru: 'RU term', en: 'EN term', desc: { kk: 'a', ru: 'b', en: 'c' } }],
    item => item.id === 'one'
  );
  assert.equal(report.publishedCases, 2);
  assert.equal(report.completeKkCases, 2);
  assert.equal(report.completeRuCases, 2);
  assert.equal(report.completeEnCases, 1);
  assert.equal(report.representedAreas, 1);
  assert.equal(report.totalAreas, 2);
  assert.equal(report.completeEnGlossary, 1);
});

test('content report identifies duplicate IDs and incomplete public translations', () => {
  const broken = goodCase('repeat');
  broken.options.ru = [''];
  const report = buildAdminContentReport([goodCase('repeat'), broken], [], [], () => false);
  assert.equal(report.duplicateCaseIds, 1);
  assert.equal(report.incompleteKkCases, 0);
  assert.equal(report.incompleteRuCases, 1);
});

test('report module is permission-gated, accessible and reads only public bundled content', () => {
  const reportCode = script.slice(script.indexOf('let reportBackFocus'), script.indexOf('function openSystemHealth'));
  assert.match(reportCode, /activeModules\.some\(module => module\.slug === 'report-center'\)/);
  assert.match(reportCode, /client\.rpc\('lc_my_admin_modules'\)/);
  assert.match(reportCode, /window\.INITIAL_CASES/);
  assert.match(reportCode, /window\.LEGAL_CASE_PUBLIC_CATEGORIES/);
  assert.match(reportCode, /window\.LEGAL_CASE_GLOSSARY/);
  assert.match(reportCode, /function ensureReportAssets\(\)/);
  assert.match(reportCode, /cases\.js\?v=5\.1\.8/);
  assert.doesNotMatch(reportCode, /\.from\(|fetch\(|localStorage|email|iin/i);
  assert.match(html, /id="reportStatus"[^>]*role="status"/);
  assert.match(html, /id="reportPanel"[^>]*hidden/);
  assert.match(migration, /'report-center'/);
});
