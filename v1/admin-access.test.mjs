import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync(new URL('../admin.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('../admin.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../admin.css', import.meta.url), 'utf8');
const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const migration = readFileSync(new URL('../supabase/migrations/20261202140000_admin_module_access.sql', import.meta.url), 'utf8');
const sessionMigration = readFileSync(new URL('../supabase/migrations/20261202141000_admin_require_active_session.sql', import.meta.url), 'utf8');
const cloudConfig = readFileSync(new URL('../cloud-config.js', import.meta.url), 'utf8');

test('admin page loads only local assets and retains a mobile layout', () => {
  for (const [, raw] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(?:https?:|#|mailto:|tel:)/i.test(raw)) continue;
    const asset = raw.split(/[?#]/, 1)[0];
    if (asset) assert.ok(existsSync(new URL('../' + asset, import.meta.url)), `Missing admin asset: ${asset}`);
  }
  assert.match(css, /@media\s*\(max-width:\s*680px\)/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(html, /autocomplete="one-time-code"/);
});

test('admin access requires TOTP and server-verified module grants', () => {
  for (const api of ["auth.mfa.listFactors()", "auth.mfa.enroll(", "auth.mfa.challenge(", "auth.mfa.verify(", "rpc('lc_my_admin_modules')"]) {
    assert.ok(script.includes(api), `Missing admin security step: ${api}`);
  }
  assert.match(migration, /auth\.jwt\(\)->>'aal'\s*=\s*'aal2'/);
  assert.match(sessionMigration, /has_active_learner_session\(\)/);
  assert.match(migration, /where g\.account_id = auth\.uid\(\)/);
});

test('admin client contains no privileged key, injected HTML, or browser role authority', () => {
  assert.doesNotMatch(script, /service[_-]?role|secret[_-]?key|innerHTML|OWNER_ACCOUNT|DEMO Owner|demo2026/i);
  assert.match(html, /cloud-config\.js\?v=production-1/);
  assert.match(cloudConfig, /sb_publishable_/);
  assert.doesNotMatch(cloudConfig, /service[_-]?role|secret[_-]?key/i);
  assert.match(script, /window\.LEGAL_CASE_CLOUD_CONFIG/);
  assert.match(app, /state\.activeAdmin = null/);
  assert.doesNotMatch(app, /escapeHtml\(a\.pass\)/);
});

test('all 40 database admin modules are represented and the panel supports KZ/RU/EN', () => {
  const slugs = [...migration.matchAll(/\('([a-z][a-z0-9-]+)',\s*'[^']+'\)/g)].map(match => match[1]);
  assert.equal(slugs.length, 40);
  for (const slug of slugs) assert.ok(script.includes(`'${slug}'`), `Module not categorized: ${slug}`);
  for (const locale of ['kk', 'ru', 'en']) assert.match(script, new RegExp(`\\b${locale}: \\{`));
  assert.doesNotMatch(html, /Администрирование временно недоступно/);
});
