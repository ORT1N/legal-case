import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('protected audit table offers three localized density choices', () => {
  const page = read('admin.html');
  const script = read('admin.js');
  for (const density of ['compact', 'standard', 'comfortable']) {
    assert.match(page, new RegExp(`<option value="${density}"`));
  }
  assert.match(page, /label for="adminTableDensity" data-copy="auditTableDensity"/);
  for (const locale of ['kk', 'ru', 'en']) {
    assert.ok(script.includes(`Object.assign(copy.${locale}, { auditTableDensity:`), `Missing ${locale} labels`);
  }
  assert.match(script, /byId\('adminTableDensity'\)\.addEventListener\('change'/);
});

test('density is a validated device-local display preference and only changes audit table spacing', () => {
  const script = read('admin.js');
  const css = read('admin.css');
  assert.match(script, /lc_admin_table_density_v1/);
  assert.match(script, /\['compact', 'standard', 'comfortable'\]\.includes\(saved\)/);
  assert.match(script, /\['compact', 'standard', 'comfortable'\]\.includes\(density\)/);
  assert.match(script, /document\.documentElement\.dataset\.adminTableDensity = value/);
  assert.match(script, /localStorage\.setItem\(ADMIN_TABLE_DENSITY_KEY, value\)/);
  assert.match(script, /applyAdminTableDensity\(getAdminTableDensity\(\)\)/);
  assert.match(css, /data-admin-table-density="compact"\] \.audit-table/);
  assert.match(css, /data-admin-table-density="comfortable"\] \.audit-table/);
  assert.doesNotMatch(css, /data-admin-table-density=.*(?:\.module-card|\.notification-form)/);
});

test('admin table-density assets are cache-busted and mobile controls remain full width', () => {
  const page = read('admin.html');
  const css = read('admin.css');
  assert.match(page, /admin\.js\?[^"']*density=1/);
  assert.match(page, /admin\.css\?[^"']*density=1/);
  assert.match(css, /\.audit-density-control select \{[^}]*min-height: 44px/);
  assert.match(css, /@media\s*\(max-width:\s*680px\)[\s\S]*?\.audit-density-control, \.audit-density-control select \{ width: 100%; \}/);
});
