import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const worker = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const modal = app.slice(app.indexOf('function injectSharedModals()'), app.indexOf('function openModal', app.indexOf('function injectSharedModals()')));
const auth = app.slice(app.indexOf('function initRegistrationAndProfile()'), app.indexOf('function initAdmin', app.indexOf('function initRegistrationAndProfile()')));
const modalLifecycle = app.slice(app.indexOf('const modalReturnFocus'), app.indexOf('function openProfileModal', app.indexOf('const modalReturnFocus')));

test('new profiles use the cloud signup and guest routes without collecting local identifiers', () => {
  assert.match(modal, /href="cloud-auth\.html" data-i18n="auth_cloud_link"/);
  assert.match(modal, /data-close="registerModal" data-i18n="auth_guest_continue"/);
  assert.match(modal, /id="localRegistrationNotice"/);
  for (const id of ['regIin', 'regFullName', 'regOrg', 'regPhone', 'regEmail', 'regPass', 'registerForm']) {
    assert.doesNotMatch(modal, new RegExp(`id="${id}"`));
  }
  assert.doesNotMatch(auth, /state\.users\.push/);
  assert.equal((app.match(/auth_cloud_notice:/g) || []).length, 3);
});

test('legacy local sign-in remains available and stored profiles are not cleared or migrated', () => {
  assert.match(modal, /id="userLoginForm"/);
  assert.match(modal, /id="loginUserIin"/);
  assert.match(auth, /state\.users\.find\(\(u\) => u\.iin === iin && u\.pass === pass/);
  assert.match(auth, /localStorage\.setItem\(STORAGE_KEYS\.CURRENT_USER/);
  assert.doesNotMatch(auth, /localStorage\.removeItem\(STORAGE_KEYS\.(?:USERS|PROGRESS)|localStorage\.clear\(/);
});

test('the app and service worker use refreshed assets for offline users', () => {
  assert.match(worker, /legal-case-learning-shell-v181/);
  assert.match(worker, /app\.js\?v=global-redesign-40-casepro-clear-isolation/);
});

test('shared dialogs expose their open state, label, focus return, and keyboard boundary', () => {
  assert.match(modalLifecycle, /setAttribute\('role', 'dialog'\)/);
  assert.match(modalLifecycle, /setAttribute\('aria-modal', 'true'\)/);
  assert.match(modalLifecycle, /setAttribute\('aria-hidden', 'false'\)/);
  assert.match(modalLifecycle, /setAttribute\('aria-labelledby', heading\.id\)/);
  assert.match(modalLifecycle, /button\.setAttribute\('aria-label', closeLabel\)/);
  assert.match(modalLifecycle, /focusTarget\?\.focus\(\{ preventScroll: true \}\)/);
  assert.match(modalLifecycle, /setAttribute\('aria-hidden', 'true'\)/);
  assert.match(modalLifecycle, /modalReturnFocus\.delete\(el\)/);
  assert.match(modalLifecycle, /opener\.focus\(\{ preventScroll: true \}\)/);
  assert.match(app, /if \(e\.key !== 'Tab'\) return;/);
  assert.match(app, /e\.shiftKey && \(document\.activeElement === first/);
  assert.match(app, /!e\.shiftKey && \(document\.activeElement === last/);
  assert.match(app, /if \(e\.target === backdrop\) closeModal\(backdrop\.id\)/);
});
