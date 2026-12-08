import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  applyDesignPreferences,
  hasSavedDesignPreferences,
  readDesignPreferences,
  resolveDesignPreferences,
  sanitizeDesignPreferences
} from '../design-preferences.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');

function storage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    values,
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); }
  };
}

test('appearance preference metadata accepts the supported display settings and ignores legacy accents', () => {
  assert.equal(sanitizeDesignPreferences(null), null);
  assert.equal(sanitizeDesignPreferences([]), null);
  assert.equal(sanitizeDesignPreferences({ role: 'owner', iin: '123', email: 'test@example.com' }), null);
  assert.equal(sanitizeDesignPreferences({ accent: 'blue' }), null);
  assert.deepEqual(sanitizeDesignPreferences({
    version: 700,
    updatedAt: 1234,
    theme: 'light',
    accent: 'blue',
    textScale: '125',
    contrast: 'on',
    motion: 'off',
    role: 'owner',
    iin: '123456789012'
  }), { version: 1, updatedAt: 1234, theme: 'light', textScale: '125', contrast: 'on', motion: 'off' });
});

test('current local settings are read with safe defaults and applied without touching unrelated storage', () => {
  const local = storage({ lc_clean_theme: 'system', lc_design_accent: 'emerald', iin: 'preserve-me' });
  assert.deepEqual(readDesignPreferences(local), {
    version: 1, updatedAt: 0, theme: 'system', textScale: '100', contrast: 'off', motion: 'system'
  });
  const applied = applyDesignPreferences(local, { theme: 'light', textScale: '112', contrast: 'on', unknown: 'value' });
  assert.deepEqual(applied, { version: 1, updatedAt: 0, theme: 'light', textScale: '112', contrast: 'on' });
  assert.equal(local.getItem('lc_clean_theme'), 'light');
  assert.equal(local.getItem('lc_design_text_scale'), '112');
  assert.equal(local.getItem('lc_design_contrast'), 'on');
  assert.equal(local.getItem('lc_design_accent'), 'emerald');
  assert.equal(local.getItem('lc_design_preferences_updated_at'), '0');
  assert.equal(local.getItem('iin'), 'preserve-me');
});

test('sync keeps the newest settings and does not upload fresh-device defaults', () => {
  const local = { version: 1, updatedAt: 120, theme: 'dark', accent: 'gold' };
  const remote = { version: 1, updatedAt: 100, theme: 'light', accent: 'blue' };
  assert.deepEqual(resolveDesignPreferences(local, remote, true), { direction: 'save', preferences: { version: 1, updatedAt: 120, theme: 'dark' } });
  assert.deepEqual(resolveDesignPreferences({ ...local, updatedAt: 99 }, remote, true), { direction: 'restore', preferences: { version: 1, updatedAt: 100, theme: 'light' } });
  assert.equal(resolveDesignPreferences({ ...local, updatedAt: 100 }, remote, true).direction, 'conflict');
  assert.equal(resolveDesignPreferences(local, null, false), null);
  assert.equal(resolveDesignPreferences(local, null, true).direction, 'save');
  const untouched = storage();
  assert.equal(hasSavedDesignPreferences(untouched), false);
  assert.equal(hasSavedDesignPreferences(storage({ lc_design_text_scale: '112' })), true);
  assert.equal(hasSavedDesignPreferences(storage({ lc_design_accent: 'emerald' })), false);
});

test('cloud appearance sync is explicit, email-confirmed, localized, and presentation-only', () => {
  const auth = read('cloud-auth.js');
  const html = read('cloud-auth.html');
  const controls = read('design-controls.js');
  const sw = read('sw.js');
  assert.match(auth, /email_confirmed_at[\s\S]*is_anonymous/);
  assert.match(auth, /auth\.updateUser\(\{ data: \{ lc_design_preferences: preferences \} \}\)/);
  assert.match(auth, /async function syncDesignPreferencesAfterSignIn/);
  assert.match(auth, /resolveDesignPreferences\([\s\S]*hasSavedDesignPreferences/);
  assert.match(auth, /resolution\.direction === 'conflict'/);
  assert.match(auth, /user_metadata\?\.lc_design_preferences/);
  assert.match(auth, /window\.dispatchEvent\(new Event\('lc-design-preferences-updated'\)\)/);
  assert.match(controls, /lc-design-preferences-updated/);
  for (const copy of ['Тек тақырып, мәтін өлшемі, контраст және анимация сақталады', 'Передаются только тема, размер текста, контраст и анимация', 'Only theme, text size, contrast and motion are stored']) {
    assert.ok(auth.includes(copy), `Missing accurate preference-sync disclosure: ${copy}`);
  }
  assert.doesNotMatch(auth, /accent|акцент|екпін түсі/i);
  assert.match(html, /id="designSync"[^>]*hidden/);
  assert.match(html, /id="designSave"/);
  assert.match(html, /id="designRestore"/);
  for (const label of ['designSyncTitle', 'designSyncIntro', 'designSave', 'designRestore', 'designAutoSaved', 'designAutoRestored', 'designSyncConflict', 'designSaved', 'designRestored', 'designMissing', 'designSyncFailed']) {
    assert.equal((auth.match(new RegExp(`${label}:`, 'g')) || []).length, 3, `${label} needs KZ/RU/EN copy`);
  }
  assert.match(sw, /legal-case-learning-shell-v169/);
  assert.match(sw, /design-controls\.js\?v=2/);
});
