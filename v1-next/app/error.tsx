'use client';

import Link from 'next/link';
import {useLocale} from './locale';
import {sitePath} from '../lib/site-path';
import {errorCopy} from './error-copy';

export default function ErrorPage({retry}: {error: Error & {digest?: string}; retry: () => void}) {
  const t = errorCopy[useLocale()];
  return <main className="error-page">
    <section className="error-boundary" role="alert" aria-labelledby="route-error-title" aria-describedby="route-error-description">
      <p className="eyebrow">LEGAL CASE</p>
      <h1 id="route-error-title">{t.title}</h1>
      <p id="route-error-description">{t.description}</p>
      <div className="error-boundary-actions">
        <button className="button primary" type="button" onClick={() => retry()}>{t.retry}</button>
        <Link className="button" href={sitePath('/')}>{t.home}</Link>
      </div>
    </section>
  </main>;
}
