'use client';

import {createContext, useContext, useEffect, useState} from 'react';
import type {ReactNode} from 'react';
import {messages, type Locale} from './messages';
import {readLocalePreference} from '../lib/legacy-preferences.mjs';

const localeKey = 'legal-case-v1-locale';
const locales = ['kk', 'ru', 'en'] as const;
const LocaleContext = createContext<{lang: Locale; setLang: (lang: Locale) => void}>({
  lang: 'kk',
  setLang: () => {},
});

export function LocaleProvider({children}: {children: ReactNode}) {
  const [lang, selectLang] = useState<Locale>('kk');

  useEffect(() => {
    const saved = readLocalePreference(localStorage);
    if (saved === 'kk' || saved === 'ru' || saved === 'en') {
      selectLang(saved);
      return;
    }
    for (const preferred of navigator.languages) {
      const code = preferred.toLowerCase().split('-')[0];
      if (code === 'kk' || code === 'ru' || code === 'en') {
        selectLang(code);
        return;
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(value: Locale) {
    selectLang(value);
    try {
      localStorage.setItem(localeKey, value);
    } catch {}
  }

  return <LocaleContext.Provider value={{lang, setLang}}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext).lang;
}

export function LanguageSelect() {
  const {lang, setLang} = useContext(LocaleContext);
  return (
    <select aria-label={messages[lang][36]} value={lang} onChange={event => setLang(event.target.value as Locale)}>
      {locales.map((code, index) => <option key={code} value={code}>{['KZ', 'RU', 'EN'][index]}</option>)}
    </select>
  );
}
