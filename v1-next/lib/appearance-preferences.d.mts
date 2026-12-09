export type AppearancePreferences = {
  theme: 'dark' | 'light' | 'system';
  textSize: 'normal' | 'large' | 'larger';
  contrast: 'normal' | 'high';
  reduceMotion: boolean;
};

export const appearanceDefaults: Readonly<AppearancePreferences>;
export function normalizeAppearancePreferences(value: unknown): AppearancePreferences;
export function readAppearancePreferences(storage: Pick<Storage, 'getItem' | 'setItem'> | null): AppearancePreferences;
export function saveAppearancePreferences(storage: Pick<Storage, 'getItem' | 'setItem'> | null, value: unknown): AppearancePreferences;
export function applyAppearancePreferences(root: Pick<HTMLElement, 'dataset'>, value: unknown): AppearancePreferences;
