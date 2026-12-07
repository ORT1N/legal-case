'use client';

import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {messages} from './messages';
import {useLocale} from './locale';
import {readThemePreference} from '../lib/legacy-preferences.mjs';

const storageKey = 'legal-case-v1-theme';
const themes = ['system', 'light', 'dark'] as const;
type Theme = typeof themes[number];

const choices = {
  kk: {system: 'Жүйелік', light: 'Жарық', dark: 'Қараңғы'},
  ru: {system: 'Системная', light: 'Светлая', dark: 'Тёмная'},
  en: {system: 'System', light: 'Light', dark: 'Dark'},
};

const ThemeContext = createContext<{theme: Theme; selectTheme: (theme: Theme) => void}>({
  theme: 'system',
  selectTheme: () => {},
});

function readTheme(value: string | null): Theme {
  return value === 'light' || value === 'dark' ? value : 'system';
}

export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setTheme] = useState<Theme>('system');

  function applyTheme(value: Theme) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
  }

  useEffect(() => {
    try { applyTheme(readTheme(readThemePreference(localStorage))); } catch {}

    const update = (event: StorageEvent) => {
      if (event.storageArea === localStorage && (event.key === storageKey || event.key === null)) {
        applyTheme(readTheme(event.newValue));
      }
    };
    window.addEventListener('storage', update);
    return () => window.removeEventListener('storage', update);
  }, []);

  function selectTheme(value: Theme) {
    applyTheme(value);
    try { localStorage.setItem(storageKey, value); } catch {}
  }

  return <ThemeContext.Provider value={{theme, selectTheme}}>{children}</ThemeContext.Provider>;
}

export function ThemeSelect() {
  const locale = useLocale();
  const {theme, selectTheme} = useContext(ThemeContext);

  return <select aria-label={messages[locale][35]} value={theme} onChange={event => selectTheme(readTheme(event.target.value))}>
    {themes.map(value => <option key={value} value={value}>{choices[locale][value]}</option>)}
  </select>;
}
