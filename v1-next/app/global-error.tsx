'use client';

import {useEffect, useState} from 'react';
import type {Locale} from './messages';
import {errorCopy} from './error-copy';
import {sitePath} from '../lib/site-path';

const supported = new Set<Locale>(['kk', 'ru', 'en']);

export default function GlobalError({retry}: {error: Error & {digest?: string}; retry: () => void}) {
  const [locale, setLocale] = useState<Locale>('kk');
  useEffect(() => {
    const current = document.documentElement.lang;
    if (supported.has(current as Locale)) setLocale(current as Locale);
  }, []);
  const t = errorCopy[locale];
  return <html lang={locale} data-theme="dark">
    <head><title>LEGAL CASE</title></head>
    <body style={{margin: 0, background: '#0b1528', color: '#f8fafc', fontFamily: 'system-ui, sans-serif'}}>
      <main role="alert" aria-labelledby="global-error-title" aria-describedby="global-error-description"
        style={{minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px'}}>
        <section style={{width: 'min(100%, 680px)', padding: 'clamp(22px, 5vw, 44px)', border: '1px solid #617188', borderRadius: '18px', background: '#142139'}}>
          <p style={{color: '#d4af37', fontWeight: 700}}>LEGAL CASE</p>
          <h1 id="global-error-title">{t.title}</h1>
          <p id="global-error-description">{t.description}</p>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px'}}>
            <button type="button" onClick={() => retry()} style={{minHeight: '44px', padding: '10px 18px', borderRadius: '10px', border: 0, background: '#d4af37', color: '#101827', font: 'inherit', fontWeight: 700, cursor: 'pointer'}}>{t.retry}</button>
            <a href={sitePath('/')} style={{minHeight: '44px', display: 'inline-flex', alignItems: 'center', padding: '10px 18px', borderRadius: '10px', border: '1px solid #617188', color: 'inherit', textDecoration: 'none'}}>{t.home}</a>
          </div>
        </section>
      </main>
    </body>
  </html>;
}
