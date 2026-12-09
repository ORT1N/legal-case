'use client';

import {useEffect, useState} from 'react';
import {applyAppearancePreferences, appearanceDefaults, normalizeAppearancePreferences, readAppearancePreferences, saveAppearancePreferences} from '../lib/appearance-preferences.mjs';
import {useLocale} from './locale';
import type {Locale} from './messages';

const copy = {
  kk: {title:'Көрініс параметрлері',theme:'Түс режимі',dark:'Қою',light:'Ашық',system:'Құрылғы параметрі',textSize:'Мәтін өлшемі',normal:'Қалыпты',large:'Үлкен',larger:'Өте үлкен',contrast:'Контраст',standard:'Стандартты',high:'Жоғары',motion:'Қозғалысты азайту',note:'Параметрлер осы браузерде ғана сақталады. Алтын түсті екпін барлық режимде сақталады.'},
  ru: {title:'Настройки оформления',theme:'Цветовой режим',dark:'Тёмный',light:'Светлый',system:'Как на устройстве',textSize:'Размер текста',normal:'Обычный',large:'Крупный',larger:'Очень крупный',contrast:'Контрастность',standard:'Обычная',high:'Высокая',motion:'Уменьшить движение',note:'Настройки хранятся только в этом браузере. Золотой акцент сохраняется во всех режимах.'},
  en: {title:'Display settings',theme:'Color mode',dark:'Dark',light:'Light',system:'Use device setting',textSize:'Text size',normal:'Default',large:'Large',larger:'Largest',contrast:'Contrast',standard:'Standard',high:'High',motion:'Reduce motion',note:'Settings stay in this browser. The gold accent remains in every mode.'},
} satisfies Record<Locale, Record<string, string>>;

export default function AppearanceSettings() {
  const locale = useLocale();
  const t = copy[locale];
  const [preferences, setPreferences] = useState<ReturnType<typeof normalizeAppearancePreferences>>({...appearanceDefaults});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let next;
    try { next = readAppearancePreferences(window.localStorage); }
    catch { next = {...appearanceDefaults}; }
    setPreferences(next);
    applyAppearancePreferences(document.documentElement, next);
    setReady(true);
  }, []);

  function update(key: 'theme' | 'textSize' | 'contrast' | 'reduceMotion', value: string | boolean) {
    let next;
    try { next = saveAppearancePreferences(window.localStorage, {...preferences, [key]: value}); }
    catch { next = normalizeAppearancePreferences({...preferences, [key]: value}); }
    setPreferences(next);
    applyAppearancePreferences(document.documentElement, next);
  }

  return <details className="profile-appearance">
    <summary>{t.title}</summary>
    <div className="appearance-fields">
      <label htmlFor="appearance-theme">{t.theme}</label>
      <select id="appearance-theme" value={preferences.theme} disabled={!ready} onChange={event => update('theme', event.target.value)}>
        <option value="dark">{t.dark}</option><option value="light">{t.light}</option><option value="system">{t.system}</option>
      </select>
      <label htmlFor="appearance-text-size">{t.textSize}</label>
      <select id="appearance-text-size" value={preferences.textSize} disabled={!ready} onChange={event => update('textSize', event.target.value)}>
        <option value="normal">{t.normal}</option><option value="large">{t.large}</option><option value="larger">{t.larger}</option>
      </select>
      <label htmlFor="appearance-contrast">{t.contrast}</label>
      <select id="appearance-contrast" value={preferences.contrast} disabled={!ready} onChange={event => update('contrast', event.target.value)}>
        <option value="normal">{t.standard}</option><option value="high">{t.high}</option>
      </select>
      <label className="appearance-motion" htmlFor="appearance-motion">
        <input id="appearance-motion" type="checkbox" checked={preferences.reduceMotion} disabled={!ready} onChange={event => update('reduceMotion', event.target.checked)}/>
        {t.motion}
      </label>
    </div>
    <p className="appearance-note">{t.note}</p>
  </details>;
}
