const fields = Object.freeze({
  theme: { key: 'lc_clean_theme', values: ['dark', 'light', 'system'], fallback: 'dark' },
  accent: { key: 'lc_design_accent', values: ['gold', 'emerald', 'blue'], fallback: 'gold' },
  textScale: { key: 'lc_design_text_scale', values: ['100', '112', '125'], fallback: '100' },
  contrast: { key: 'lc_design_contrast', values: ['off', 'on'], fallback: 'off' },
  motion: { key: 'lc_design_motion', values: ['system', 'off'], fallback: 'system' }
});

export function sanitizeDesignPreferences(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const preferences = {};
  for (const [name, field] of Object.entries(fields)) {
    if (field.values.includes(value[name])) preferences[name] = value[name];
  }
  if (!Object.keys(preferences).length) return null;
  const updatedAt = Number.isSafeInteger(value.updatedAt) && value.updatedAt >= 0 ? value.updatedAt : 0;
  return { version: 1, updatedAt, ...preferences };
}

export function readDesignPreferences(storage) {
  const values = {};
  for (const [name, field] of Object.entries(fields)) {
    let stored;
    try { stored = storage.getItem(field.key); } catch { stored = null; }
    values[name] = field.values.includes(stored) ? stored : field.fallback;
  }
  let updatedAt = 0;
  try {
    const value = Number(storage.getItem('lc_design_preferences_updated_at'));
    if (Number.isSafeInteger(value) && value >= 0) updatedAt = value;
  } catch { /* Use the untimestamped local settings. */ }
  return { version: 1, updatedAt, ...values };
}

export function hasSavedDesignPreferences(storage) {
  return Object.values(fields).some(field => {
    try { return field.values.includes(storage.getItem(field.key)); } catch { return false; }
  });
}

export function resolveDesignPreferences(local, remote, hasLocal) {
  const localPreferences = sanitizeDesignPreferences(local);
  const remotePreferences = sanitizeDesignPreferences(remote);
  if (!remotePreferences) return hasLocal && localPreferences ? { direction: 'save', preferences: localPreferences } : null;
  if (localPreferences && hasLocal && localPreferences.updatedAt === remotePreferences.updatedAt) {
    const preferenceNames = Object.keys(fields);
    const differs = preferenceNames.some(name => localPreferences[name] !== remotePreferences[name]);
    if (differs) return { direction: 'conflict', preferences: null };
  }
  if (localPreferences && hasLocal && localPreferences.updatedAt > remotePreferences.updatedAt) {
    return { direction: 'save', preferences: localPreferences };
  }
  return { direction: 'restore', preferences: remotePreferences };
}

export function applyDesignPreferences(storage, value) {
  const preferences = sanitizeDesignPreferences(value);
  if (!preferences) return null;
  for (const [name, field] of Object.entries(fields)) {
    if (!Object.hasOwn(preferences, name)) continue;
    try { storage.setItem(field.key, preferences[name]); } catch { /* Keep applying the remaining local preferences. */ }
  }
  try { storage.setItem('lc_design_preferences_updated_at', String(preferences.updatedAt)); } catch { /* Keep display settings available in memory. */ }
  return preferences;
}
