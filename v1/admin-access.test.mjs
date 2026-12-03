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
const translationMigration = readFileSync(new URL('../supabase/migrations/20261202164354_translation_owner_draft_access.sql', import.meta.url), 'utf8');
const adminParityMigration = readFileSync(new URL('../supabase/migrations/20261202165449_admin_session_parity.sql', import.meta.url), 'utf8');
const translationValidationMigration = readFileSync(new URL('../supabase/migrations/20261202165830_translation_input_validation.sql', import.meta.url), 'utf8');
const translationRollback = readFileSync(new URL('../docs/sql/rollback-translation-owner-draft-access.sql', import.meta.url), 'utf8');
const translationValidationRollback = readFileSync(new URL('../docs/sql/rollback-translation-input-validation.sql', import.meta.url), 'utf8');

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

test('admin enrollment never creates an MFA secret until the administrator explicitly starts setup', () => {
  const accessFlow = script.match(/async function beginAdminAccess\(session\) \{([\s\S]*?)\n  async function beginMfaEnrollment/);
  assert.ok(accessFlow, 'Expected separated access-check and enrollment flows');
  assert.doesNotMatch(accessFlow[1], /auth\.mfa\.enroll\(/);
  assert.match(accessFlow[1], /mfaSetupButton'\)\.hidden = false/);
  assert.match(html, /id="mfaSetupButton"[^>]*data-copy="setupMfa"[^>]*hidden/);
  assert.match(script, /mfaSetupButton'\)\.addEventListener\('click', beginMfaEnrollment\)/);
  assert.match(script, /Object\.assign\(copy\.(?:kk|ru|en), \{ setupMfa:/);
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

test('translation center is permission-gated and edits versioned drafts through protected RPCs', () => {
  assert.match(html, /id="translationPanel"[^>]*hidden/);
  assert.match(html, /maxlength="4000"/);
  assert.match(html, /черновик|draft/i);
  assert.match(script, /module\.slug === 'translation-center'/);
  assert.match(script, /rpc\('lc_translation_history'/);
  assert.match(script, /rpc\('lc_save_translation_draft'/);
  assert.match(script, /p_expected: translationExpectedRevision/);
  assert.match(script, /translationConflict/);
  assert.match(script, /window\.confirm\(t\('translationReloadConfirm'\)\)/);
  assert.match(script, /body\.textContent = String\(row\.body \|\| ''\)/);
  assert.doesNotMatch(script, /from\(['"]translation_revisions|innerHTML|service[_-]?role/i);
  assert.match(translationMigration, /role_name in \('owner','content-admin'\)/);
  assert.match(translationMigration, /lc_my_admin_modules\(\).*translation-center/);
  assert.match(translationMigration, /current_revision is distinct from p_expected/);
  assert.match(translationMigration, /pg_advisory_xact_lock/);
  assert.match(adminParityMigration, /auth\.jwt\(\)->>'aal'\s*=\s*'aal2'/);
  assert.match(adminParityMigration, /has_active_learner_session\(\)/);
  assert.match(adminParityMigration, /banned_until/);
  assert.match(translationValidationMigration, /p_key !~ '\^\[a-z\]\[a-z0-9_\.\-\]\{0,119\}\$'/);
  assert.match(translationValidationMigration, /p_locale not in \('kk','ru','en'\)/);
  assert.match(translationValidationMigration, /p_expected < 0/);
  assert.match(translationValidationMigration, /length\(trim\(p_body\)\) not between 1 and 4000/);
  assert.doesNotMatch(translationMigration, /grant .*translation_revisions|delete from|truncate/i);
  assert.match(translationRollback, /role_name='content-admin'/);
  assert.doesNotMatch(translationRollback, /drop table|delete from|truncate/i);
  assert.match(translationValidationRollback, /role_name in \('owner','content-admin'\)/);
  assert.doesNotMatch(translationValidationRollback, /drop table|delete from|truncate/i);
});
