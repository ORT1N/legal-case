'use client';

import Link from 'next/link';
import {useLocale} from './locale';
import {notFoundCopy} from './not-found-copy';

export default function NotFoundContent() {
  const t = notFoundCopy[useLocale()];
  return <>
    <p className="eyebrow">404 · LEGAL CASE</p>
    <h1 id="not-found-title">{t.title}</h1>
    <p id="not-found-description">{t.description}</p>
    <div className="error-boundary-actions">
      <Link className="button primary" href="/">{t.home}</Link>
    </div>
  </>;
}
