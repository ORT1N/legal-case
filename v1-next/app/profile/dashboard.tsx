'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import type {SupabaseClient} from '@supabase/supabase-js';
import {hasConfirmedEmail, useAccount} from '../account/auth-client';
import {accountCopy} from '../account/copy';
import {LanguageSelect, useLocale} from '../locale';
import type {Locale} from '../messages';
import {ThemeSelect} from '../theme';
import {isVerifiedLearner} from '../../lib/learning-progress-core.mjs';
import {readLocalLearningData, type CaseOptions} from '../../lib/local-learning-data.mjs';
import LocalDataTransfer from './local-data-transfer';

const copy = {
  kk: {
    profile: 'Профиль', appearance: 'Сыртқы көрініс', positions: 'Сақталған оқу орындары',
    guest: 'Сақталған оқу орындарын көру үшін аккаунтқа кіріңіз.',
    empty: 'Сақталған оқу орындары әзірге жоқ.',
    failed: 'Оқу орындарын жүктеу мүмкін болмады.',
    learning: 'Оқуға өту',
    local: 'Осы құрылғыдағы оқу деректері', localEmpty: 'Бұл құрылғыда жауаптар, таңдаулылар немесе жазбалар әлі сақталмаған.',
    answers: 'Жауаптар', bookmarks: 'Таңдаулылар', notes: 'Жазбалар',
  },
  ru: {
    profile: 'Профиль', appearance: 'Оформление', positions: 'Сохранённые учебные позиции',
    guest: 'Войдите в аккаунт, чтобы увидеть сохранённые позиции.',
    empty: 'Сохранённых учебных позиций пока нет.',
    failed: 'Не удалось загрузить учебные позиции.',
    learning: 'Перейти к обучению',
    local: 'Учебные данные этого устройства', localEmpty: 'На этом устройстве пока нет сохранённых ответов, избранного или заметок.',
    answers: 'Ответы', bookmarks: 'Избранное', notes: 'Заметки',
  },
  en: {
    profile: 'Profile', appearance: 'Appearance', positions: 'Saved learning positions',
    guest: 'Sign in to see your saved positions.',
    empty: 'There are no saved learning positions yet.',
    failed: 'Could not load your learning positions.',
    learning: 'Go to learning',
    local: 'Learning data on this device', localEmpty: 'No answers, bookmarks, or notes are saved on this device yet.',
    answers: 'Answers', bookmarks: 'Bookmarks', notes: 'Notes',
  },
};

const modules = [
  {module: 'academy', item: 'catalog-v1', href: '/academy', title: {kk: 'Құқық академиясы', ru: 'Академия права', en: 'Law academy'}},
  {module: 'cases', item: 'classic-demo-v1', href: '/cases', title: {kk: 'Классикалық кейс көрсетілімі', ru: 'Демонстрация классического кейса', en: 'Classic case demo'}},
  {module: 'simulator', item: 'training-card-v1', href: '/simulator', title: {kk: 'Симулятор', ru: 'Симулятор', en: 'Simulator'}},
  {module: 'exam', item: 'practice-questions-v1', href: '/exam', title: {kk: 'Оқу емтиханы', ru: 'Учебный экзамен', en: 'Practice exam'}},
  {module: 'study', item: 'learning-path-demo-v1', href: '/study', title: {kk: 'Оқу бағытының көрсетілімі', ru: 'Демонстрация учебного маршрута', en: 'Learning path demo'}},
];

type Exercises = readonly {id: string; title: Record<Locale, string>; answerCount: number}[];
type Result = {kind: 'loading' | 'expired' | 'failed'} | {kind: 'ready'; saved: Set<string>};

function LocalLearningSummary({exercises, caseOptions, scope}: {exercises: Exercises; caseOptions: CaseOptions; scope: string | null}) {
  const locale = useLocale();
  const t = copy[locale];
  const [data, setData] = useState<ReturnType<typeof readLocalLearningData> | null>(null);
  useEffect(() => {
    const refresh = () => setData(scope ? readLocalLearningData(window.localStorage, caseOptions, scope) : null);
    refresh();
    window.addEventListener('legal-case-local-data-updated', refresh);
    return () => window.removeEventListener('legal-case-local-data-updated', refresh);
  }, [caseOptions, scope]);
  if (!data) return null;
  const byId = new Map(exercises.map(exercise => [exercise.id, exercise]));
  const answerIds = Object.keys(data.caseProgress);
  const bookmarkIds = data.bookmarks;
  const noteIds = Object.keys(data.caseDrafts);
  if (!answerIds.length && !bookmarkIds.length && !noteIds.length) return <section aria-labelledby="local-learning-title">
    <h2 id="local-learning-title">{t.local}</h2><p>{t.localEmpty}</p>
  </section>;
  return <section aria-labelledby="local-learning-title">
    <h2 id="local-learning-title">{t.local}</h2>
    {answerIds.length > 0 && <>
      <h3>{t.answers}</h3><ul className="learning-links local-records">{answerIds.map(id => {
        const exercise = byId.get(id);
        return exercise ? <li key={`answer-${id}`}><Link className="tile" href={`/cases/${id}`}>{exercise.title[locale]}</Link></li> : null;
      })}</ul>
    </>}
    {bookmarkIds.length > 0 && <>
      <h3>{t.bookmarks}</h3><ul className="learning-links local-records">{bookmarkIds.map(id => {
        const exercise = byId.get(id);
        return exercise ? <li key={`bookmark-${id}`}><Link className="tile" href={`/cases/${id}`}>{exercise.title[locale]}</Link></li> : null;
      })}</ul>
    </>}
    {noteIds.length > 0 && <>
      <h3>{t.notes}</h3><ul className="learning-links local-records">{noteIds.map(id => {
        const exercise = byId.get(id);
        return exercise ? <li key={`note-${id}`}><Link className="tile" href={`/cases/${id}`}>{exercise.title[locale]}<span className="local-note-preview">{data.caseDrafts[id].slice(0, 140)}</span></Link></li> : null;
      })}</ul>
    </>}
  </section>;
}

function ProgressList({client, userId, exercises}: {client: SupabaseClient; userId: string; exercises: Exercises}) {
  const locale = useLocale();
  const t = copy[locale];
  const auth = accountCopy[locale];
  const [result, setResult] = useState<Result>({kind: 'loading'});
  const [attempt, retry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      const {data: {user}, error: authError} = await client.auth.getUser();
      if (controller.signal.aborted) return {kind: 'failed'} as const;
      if (authError || !isVerifiedLearner(user, userId)) return {kind: 'expired'} as const;
      const {data, error} = await client.from('v1_learning_position')
        .select('module,item')
        .eq('user_id', user.id);
      if (controller.signal.aborted) return {kind: 'failed'} as const;
      if (error) return {kind: error.code === '42501' ? 'expired' : 'failed'} as const;
      const rows = (data ?? []) as {module: string; item: string}[];
      return {kind: 'ready', saved: new Set(rows.map(({module, item}) => module + ':' + item))} as const;
    };
    load().then(next => {
      if (!controller.signal.aborted) setResult(next);
    }).catch(() => {
      if (!controller.signal.aborted) setResult({kind: 'failed'});
    });
    return () => controller.abort();
  }, [client, userId, attempt]);

  const available = [...modules, ...exercises.map(({id, title}) => ({
    module: 'cases', item: id, href: '/cases/' + id, title,
  }))];
  const saved = result.kind === 'ready'
    ? available.filter(entry => result.saved.has(entry.module + ':' + entry.item))
    : [];

  return <section aria-labelledby="saved-positions">
    <h2 id="saved-positions">{t.positions}</h2>
    {result.kind === 'loading' && <p role="status">{auth.loading}</p>}
    {result.kind === 'expired' && <>
      <p role="status">{auth.sessionExpired}</p>
      <Link className="button" href="/account">{auth.login}</Link>
    </>}
    {result.kind === 'failed' && <>
      <p role="status">{t.failed}</p>
      <button type="button" onClick={() => {
        setResult({kind: 'loading'});
        retry(value => value + 1);
      }}>{auth.retry}</button>
    </>}
    {result.kind === 'ready' && (saved.length ? (
      <ul className="grid learning-links">
        {saved.map(entry => <li key={entry.module + ':' + entry.item}>
          <Link className="tile" href={{pathname: entry.href, query: {resume: "1"}}}>{entry.title[locale]}</Link>
        </li>)}
      </ul>
    ) : <>
      <p>{t.empty}</p>
    </>)}
  </section>;
}

export default function Dashboard({exercises}: {exercises: Exercises}) {
  const locale = useLocale();
  const t = copy[locale];
  const auth = accountCopy[locale];
  const {state, reload} = useAccount();
  const session = state.status === 'ready' && hasConfirmedEmail(state.session) ? state.session : null;
  const localScope = state.status !== 'ready' ? null : session?.user.id ?? 'guest';
  const caseOptions = Object.fromEntries(exercises.map(({id, answerCount}) => [id, answerCount]));

  return <main><section>
    <nav className="account-nav" aria-label={t.profile}>
      <Link href="/">{auth.home}</Link>
      <div className="controls"><Link href="/account">{auth.account}</Link><LanguageSelect/></div>
    </nav>
    <h1>{t.profile}</h1>
    <Link className="button" href="/learning">{t.learning}</Link>
    <details className="profile-appearance">
      <summary>{t.appearance}</summary>
      <ThemeSelect/>
    </details>
    {session && state.status === 'ready' && <ProgressList key={session.user.id} client={state.client} userId={session.user.id} exercises={exercises}/>}
    {state.status === 'ready' && !session && <>
      <p>{t.guest}</p>
      <Link className="button primary" href="/account">{auth.login}</Link>
    </>}
    {state.status !== 'ready' && <p role="status">{auth[state.status]}</p>}
    {state.status === 'unavailable' && <button type="button" onClick={reload}>{auth.retry}</button>}
    <LocalLearningSummary exercises={exercises} caseOptions={caseOptions} scope={localScope}/>
    {localScope && <LocalDataTransfer scope={localScope}/>}
  </section></main>;
}
