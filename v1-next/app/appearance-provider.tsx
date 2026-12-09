'use client';

import {useEffect, type ReactNode} from 'react';
import {applyAppearancePreferences, appearanceDefaults, readAppearancePreferences} from '../lib/appearance-preferences.mjs';

export default function AppearanceProvider({children}: {children: ReactNode}) {
  useEffect(() => {
    const applySaved = () => {
      let preferences = {...appearanceDefaults};
      try { preferences = readAppearancePreferences(window.localStorage); }
      catch {}
      applyAppearancePreferences(document.documentElement, preferences);
    };
    applySaved();
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'legal-case-v1-appearance' || event.key === null) applySaved();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return children;
}
