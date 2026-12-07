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

const copy = {
  kk: {
    profile: 'Профиль', appearance: 'Сыртқы көрініс', positions: 'Сақталған оқу орындары',
    guest: 'Сақталған оқу орындарын көру үшін аккаунтқа кіріңіз.',
    empty: 'Сақталған оқу орындары әзірге жоқ.',
    failed: 'Оқу орындарын жүктеу мүмкін болмады.',
    learning: 'Оқуға өту',
  },
  ru: {
    profile: 'Профиль', appearance: 'Оформление', positions: 'Сохранённые учебные позиции',
    guest: 'Войдите в аккаунт, чтобы увидеть сохранённые позиции.',
    empty: 'Сохранённых учебных позиций пока нет.',
    failed: 'Не удалось загрузить учебные позиции.',
    learning: 'Перейти к обучению',
  },
  en: {
    profile: 'Profile', appearance: 'Appearance', positions: 'Saved learning positions',
    guest: 'Sign in to see your saved positions.',
    empty: 'There are no saved learning positions yet.',
    failed: 'Could not load your learning positions.',
    learning: 'Go to learning',
  },
};

const modules = [
  {module: 'academy', item: 'catalog-v1', href: '/academy', title: {kk: 'Құқық академиясы', ru: 'Академия права', en: 'Law academy'}},
  {module: 'cases', item: 'classic-demo-v1', href: '/cases', title: {kk: 'Классикалық кейс көрсетілімі', ru: 'Демонстрация классического кейса', en: 'Classic case demo'}},
  {module: 'simulator', item: 'training-card-v1', href: '/simulator', title: {kk: 'Симулятор', ru: 'Симулятор', en: 'Simulator'}},
  {module: 'exam', item: 'practice-questions-v1', href: '/exam', title: {kk: 'Оқу емтиханы', ru: 'Учебный экзамен', en: 'Practice exam'}},
  {module: 'study', item: 'learning-path-demo-v1', href: '/study', title: {kk: 'Оқу бағытының көрсетілімі', ru: 'Демонстрация учебного маршрута', en: 'Learning path demo'}},
];

type Exercises = readonly {id: string; title: Record<Locale, string>}[];
type Result = {kind: 'loading' | 'expired' | 'failed'} | {kind: 'ready'; saved: Set<string>};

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
  </section></main>;
}
