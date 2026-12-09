export const appearanceDefaults = Object.freeze({
  theme: 'dark',
  textSize: 'normal',
  contrast: 'normal',
  reduceMotion: false,
});

const themes = new Set(['dark', 'light', 'system']);
const textSizes = new Set(['normal', 'large', 'larger']);
const contrasts = new Set(['normal', 'high']);

export function normalizeAppearancePreferences(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {...appearanceDefaults};
  return {
    theme: themes.has(value.theme) ? value.theme : appearanceDefaults.theme,
    textSize: textSizes.has(value.textSize) ? value.textSize : appearanceDefaults.textSize,
    contrast: contrasts.has(value.contrast) ? value.contrast : appearanceDefaults.contrast,
    reduceMotion: value.reduceMotion === true,
  };
}

export function readAppearancePreferences(storage) {
  if (!storage) return {...appearanceDefaults};
  try {
    const raw = storage.getItem('legal-case-v1-appearance');
    return raw ? normalizeAppearancePreferences(JSON.parse(raw)) : {...appearanceDefaults};
  } catch {
    return {...appearanceDefaults};
  }
}

export function saveAppearancePreferences(storage, value) {
  const normalized = normalizeAppearancePreferences(value);
  try {
    storage?.setItem('legal-case-v1-appearance', JSON.stringify(normalized));
  } catch {}
  return normalized;
}

export function applyAppearancePreferences(root, value) {
  const normalized = normalizeAppearancePreferences(value);
  root.dataset.theme = normalized.theme;
  root.dataset.textSize = normalized.textSize;
  root.dataset.contrast = normalized.contrast;
  root.dataset.reduceMotion = String(normalized.reduceMotion);
  return normalized;
}
