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
  assert.deepEqual(operational.sort(), ['academy-management', 'admin-dashboard', 'audit-center', 'legal-code-center', 'legal-help-center', 'release-center', 'report-center', 'system-health', 'translation-center'].sort());
  assert.match(script, /moduleStatusReady:/);
  assert.match(script, /moduleStatusPending:/);
  assert.match(script, /status\.dataset\.moduleStatus = operational \? 'ready' : 'pending'/);
  assert.match(script, /status\.textContent = t\(operational \? 'moduleStatusReady' : 'moduleStatusPending'\)/);
  for (const language of ['kk', 'ru', 'en']) {
    assert.match(script, new RegExp(`Object\\.assign\\(copy\\.${language}, \\{ moduleStatusReady:`));
  }
  assert.match(html, /admin\.css\?v=admin-legal-help-1/);
  assert.match(html, /admin\.js\?v=admin-legal-help-1/);
  assert.match(css, /\.module-status\[data-module-status="ready"\]/);
  assert.match(css, /\.module-status\[data-module-status="pending"\]/);
  assert.doesNotMatch(script.slice(script.indexOf('function createModuleCard'), script.indexOf('let reportBackFocus')), /fetch\(|\.rpc\(|\.from\(/);
});
