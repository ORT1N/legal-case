import assert from 'node:assert/strict';
import test from 'node:test';
import {readLocalePreference, readThemePreference} from '../lib/legacy-preferences.mjs';

function storage(values = {}) {
  const items = new Map(Object.entries(values));
  return {
    getItem: key => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, String(value)),
    removeItem: key => items.delete(key),
    snapshot: () => Object.fromEntries(items),
  };
}

test('copies a supported legacy locale without deleting the source preference', () => {
  const store = storage({lc_lang: 'en'});
  assert.equal(readLocalePreference(store), 'en');
  assert.deepEqual(store.snapshot(), {lc_lang: 'en', 'legal-case-v1-locale': 'en'});
});

test('keeps a valid candidate locale ahead of a different legacy locale', () => {
  const store = storage({'legal-case-v1-locale': 'kk', lc_lang: 'ru'});
  assert.equal(readLocalePreference(store), 'kk');
  assert.deepEqual(store.snapshot(), {'legal-case-v1-locale': 'kk', lc_lang: 'ru'});
});

test('ignores unsupported or unavailable legacy locale values', () => {
  assert.equal(readLocalePreference(storage({lc_lang: 'de'})), null);
  assert.equal(readLocalePreference(null), null);
});

test('copies a legacy light or dark theme and leaves the source untouched', () => {
  const store = storage({lc_clean_theme: 'light'});
  assert.equal(readThemePreference(store), 'light');
  assert.deepEqual(store.snapshot(), {lc_clean_theme: 'light', 'legal-case-v1-theme': 'light'});
});

test('keeps the candidate theme and ignores unsupported legacy values', () => {
  const valid = storage({'legal-case-v1-theme': 'dark', lc_clean_theme: 'light'});
  assert.equal(readThemePreference(valid), 'dark');
  assert.equal(readThemePreference(storage({lc_clean_theme: 'system'})), 'system');
  assert.equal(readThemePreference(null), 'system');
});
