export type PreferenceStorage = Pick<Storage, 'getItem' | 'setItem'>;

export function readLocalePreference(storage: PreferenceStorage | null): 'kk' | 'ru' | 'en' | null;
export function readThemePreference(storage: PreferenceStorage | null): 'system' | 'light' | 'dark';
