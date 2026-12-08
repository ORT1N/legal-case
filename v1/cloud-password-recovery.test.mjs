import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../cloud-auth.html', import.meta.url), 'utf8');
const script = readFileSync(new URL('../cloud-auth.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../cloud-auth.css', import.meta.url), 'utf8');

test('cloud account exposes accessible password recovery and update forms in the current asset versions', () => {
  assert.match(html, /cloud-auth\.js\?v=production-11/);
  assert.match(html, /cloud-auth\.css\?v=5\.3\.8/);
  assert.match(html, /id="forgotPassword"[^>]*data-text="forgotPassword"/);
  assert.match(html, /<section[^>]*id="passwordRecovery"[^>]*aria-labelledby="passwordRecoveryTitle"[^>]*hidden/);
  assert.match(html, /id="passwordRecoveryForm"/);
  assert.match(html, /id="newPassword"[^>]*type="password"[^>]*autocomplete="new-password"/);
  assert.match(html, /id="confirmPassword"[^>]*type="password"[^>]*autocomplete="new-password"/);
  assert.match(html, /id="passwordRecoveryTitle"[^>]*data-text="recoveryTitle"/);
  assert.match(css, /\.password-recovery/);
  for (const language of ['kk', 'ru', 'en']) {
    assert.equal((script.match(new RegExp(`forgotPassword:`, 'g')) || []).length, 3);
    assert.match(script, new RegExp(`recoveryRequested:`));
  }
});

test('password reset request uses the same-origin callback and does not disclose account existence', () => {
  assert.match(script, /const redirectTo = new URL\('cloud-auth\.html', location\.href\)\.href/);
  assert.match(script, /auth\.resetPasswordForEmail\(email, \{ redirectTo \}\)/);
  assert.match(script, /message\('recoveryRequested'\)/);
  assert.doesNotMatch(script, /auth\.admin|service_role|SUPABASE_SERVICE_ROLE/);
  for (const language of ['kk', 'ru', 'en']) {
    const block = script.slice(script.indexOf(`    ${language}: {`), script.indexOf('\n    },', script.indexOf(`    ${language}: {`)));
    assert.match(block, /recoveryRequested:/);
    assert.match(block, /Если аккаунт|If an account|Егер бұл мекенжай/);
  }
});

test('verified recovery callbacks reveal an update form and save through the authenticated Auth session', () => {
  const recoveryCode = script.slice(script.indexOf("el('passwordRecoveryForm').onsubmit"), script.indexOf("el('logout').onclick"));
  assert.match(script, /event === 'PASSWORD_RECOVERY'/);
  assert.match(script, /auth\.exchangeCodeForSession\(code\)/);
  assert.match(script, /auth\.verifyOtp\(\{ token_hash: hash, type: callbackType \}\)/);
  assert.match(script, /type === 'recovery' \? 'recovery'/);
  assert.match(recoveryCode, /if \(!ready \|\| !recoveryMode \|\| !session\) return/);
  assert.match(recoveryCode, /password !== confirmation/);
  assert.match(recoveryCode, /auth\.updateUser\(\{ password \}\)/);
  assert.match(recoveryCode, /passwordRecoveryForm'\)\.reset\(\)/);
  assert.match(recoveryCode, /recoveryMode = false/);
  assert.doesNotMatch(recoveryCode, /localStorage|sessionStorage|fetch\(|\.from\(/);
});
