'use client';

import Link from 'next/link';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {readLocalLearningData} from '../lib/local-learning-data.mjs';
import {summarizeHomeLearning} from '../lib/home-dashboard.mjs';
import {useLocale} from './locale';
import type {DailyCaseEntry} from './daily-case';

const copy = {
  kk: {
    title: 'Осы құрылғыдағы оқу', empty: 'Оқуды бастағаннан кейін соңғы кейстер мен таңдаулылар осында көрінеді.',
    continue: 'Оқуды жалғастыру', start: 'Кейстерді ашу', answered: 'Жауабы бар кейстер', saved: 'Таңдаулылар',
    recent: 'Жақында қаралған', favorites: 'Таңдаулы кейстер', academy: 'Академия', cases: 'Кейс',
    show: 'Прогресті ашу', hide: 'Жасыру', localNotice: 'Бұл құрылғыдағы ортақ жергілікті оқу деректері көрсетіледі. Олар осы браузердің басқа келушісіне тиесілі болуы мүмкін.',
  },
  ru: {
    title: 'Обучение на этом устройстве', empty: 'Здесь появятся последние кейсы и избранное, когда вы начнёте обучение.',
    continue: 'Продолжить обучение', start: 'Открыть кейсы', answered: 'Кейсы с ответами', saved: 'Избранное',
    recent: 'Недавно изучали', favorites: 'Избранные кейсы', academy: 'Академия', cases: 'Кейс',
    show: 'Показать прогресс', hide: 'Скрыть', localNotice: 'Показываются общие локальные учебные данные этого браузера. Они могут принадлежать другому посетителю устройства.',
  },
  en: {
    title: 'Learning on this device', empty: 'Your recent cases and bookmarks will appear here when you start learning.',
    continue: 'Continue learning', start: 'Browse cases', answered: 'Cases answered', saved: 'Bookmarks',
    recent: 'Recently studied', favorites: 'Favorite cases', academy: 'Academy', cases: 'Case',
    show: 'Show local progress', hide: 'Hide', localNotice: 'This displays shared local learning data from this browser. It may belong to another visitor on this device.',
  },
} as const;

export default function HomeLearningPanel({entries}: {entries: readonly DailyCaseEntry[]}) {
  const locale = useLocale();
  const t = copy[locale];
  const [data, setData] = useState<ReturnType<typeof readLocalLearningData> | null>(null);
  const [expanded, setExpanded] = useState(false);
  const ids = useMemo(() => entries.map(({id}) => id), [entries]);
  const refresh = useCallback(() => {
    try { setData(readLocalLearningData(window.localStorage)); }
    catch { setData(readLocalLearningData(null)); }
  }, []);

  useEffect(() => {
    if (!expanded) return;
    window.addEventListener('legal-case-local-data-updated', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('legal-case-local-data-updated', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [expanded, refresh]);

  const summary = data ? summarizeHomeLearning(data, ids) : null;
  const titleById = new Map(entries.map(entry => [entry.id, entry.titles[locale]]));
  const hasLearning = Boolean(summary && (summary.answeredCount > 0 || summary.bookmarkCount > 0 || summary.recent.length > 0));

  return <section className="home-learning-panel" aria-labelledby="home-learning-title">
    <div className="home-learning-heading">
      <div><p className="eyebrow">LEGAL CASE</p><h2 id="home-learning-title">{t.title}</h2></div>
      <button type="button" className="home-learning-toggle" aria-expanded={expanded} aria-controls="home-learning-details" onClick={() => {
        if (!expanded) refresh();
        setExpanded(value => !value);
      }}>{expanded ? t.hide : t.show}</button>
    </div>
    <p className="home-learning-notice">{t.localNotice}</p>
    <div id="home-learning-details" hidden={!expanded}>
      {expanded && summary && <div className="home-learning-metrics" aria-label={t.title}>
        <span><strong>{summary.answeredCount}</strong>{t.answered}</span>
        <span><strong>{summary.bookmarkCount}</strong>{t.saved}</span>
      </div>}
      {expanded && summary?.latest ? <Link className="home-learning-continue" href={summary.latest.href}>
        <span>{t.continue}</span><strong>{titleById.get(summary.latest.caseId) ?? t.cases}</strong>
      </Link> : expanded && !hasLearning ? <div className="home-learning-empty-state">
        <p>{t.empty}</p><Link className="button primary" href="/cases">{t.start}</Link>
      </div> : null}
      {expanded && summary && (summary.recent.length > 1 || summary.bookmarks.length > 0) && <div className="home-learning-lists">
        {summary.recent.length > 1 && <div><h3>{t.recent}</h3><ul>{summary.recent.slice(1).map(item => <li key={`${item.module}:${item.caseId}`}>
          <Link href={item.href}>{titleById.get(item.caseId) ?? t.cases}</Link><span>{item.module === 'academy' ? t.academy : t.cases}</span>
        </li>)}</ul></div>}
        {summary.bookmarks.length > 0 && <div><h3>{t.favorites}</h3><ul>{summary.bookmarks.slice(0, 2).map(item => <li key={item.caseId}>
          <Link href={item.href}>{titleById.get(item.caseId) ?? t.cases}</Link>
        </li>)}</ul></div>}
      </div>}
    </div>
  </section>;
}
