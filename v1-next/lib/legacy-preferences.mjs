const LOCALES = new Set(['kk', 'ru', 'en']);
const THEMES = new Set(['light', 'dark']);

function copyPreference(storage, currentKey, legacyKey, allowed, fallback = null) {
  if (!storage) return fallback;
  try {
    const current = storage.getItem(currentKey);
    if (allowed.has(current)) return current;
    const legacy = storage.getItem(legacyKey);
    if (!allowed.has(legacy)) return fallback;
    storage.setItem(currentKey, legacy);
    return legacy;
  } catch {
    return fallback;
  }
}

export function readLocalePreference(storage) {
  return copyPreference(storage, 'legal-case-v1-locale', 'lc_lang', LOCALES);
}

export function readThemePreference(storage) {
  return copyPreference(storage, 'legal-case-v1-theme', 'lc_clean_theme', THEMES, 'system');
}
