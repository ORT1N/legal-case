'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {dailyCaseIndex} from '../lib/daily-case.mjs';
import {useLocale} from './locale';
import {messages, type Locale} from './messages';

export type DailyCaseEntry = {id: string; titles: Record<Locale, string>};

export default function DailyCase({entries}: {entries: readonly DailyCaseEntry[]}) {
  const locale = useLocale();
  const [index, setIndex] = useState(-1);

  useEffect(() => {
    if (!entries.length) return;
    const update = () => setIndex(dailyCaseIndex(new Date(), entries.length));
    update();
    const timer = window.setInterval(update, 60000);
    window.addEventListener('focus', update);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', update);
    };
  }, [entries.length]);

  const entry = entries[index];
  const catalog = {kk: 'Барлық оқу кейстері', ru: 'Все учебные кейсы', en: 'All practice cases'};

  return (
    <section aria-labelledby="daily-case-title">
      <h2 id="daily-case-title">{messages[locale][12]}</h2>
      <div className="daily-case-links">
        {entry && <Link className="button primary" href={'/cases/' + entry.id}>{entry.titles[locale]}</Link>}
        <Link className="button" href="/cases">{catalog[locale]}</Link>
      </div>
    </section>
  );
}
