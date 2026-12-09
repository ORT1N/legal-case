'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import type {SupabaseClient} from '@supabase/supabase-js';
import {hasConfirmedEmail, useAccount} from '../account/auth-client';
import {accountCopy} from '../account/copy';
import {LanguageSelect, useLocale} from '../locale';
import type {Locale} from '../messages';
import {isVerifiedLearner} from '../../lib/learning-progress-core.mjs';
import {readLocalLearningData, type CaseOptions} from '../../lib/local-learning-data.mjs';
import LocalDataTransfer from './local-data-transfer';
import AppearanceSettings from '../appearance-settings';

const copy = {
  kk: {
    profile: 'Профиль', appearance: 'Сыртқы көрініс', positions: 'Сақталған оқу орындары',
    guest: 'Сақталған оқу орындарын көру үшін аккаунтқа кіріңіз.',
    empty: 'Сақталған оқу орындары әзірге жоқ.',
    failed: 'Оқу орындарын жүктеу мүмкін болмады.',
    learning: 'Оқуға өту',
    local: 'Осы құрылғыдағы оқу деректері', localEmpty: 'Бұл құрылғыда жауаптар, таңдаулылар немесе жазбалар әлі сақталмаған.',
    guestLocalNotice: 'Қонақ профилінің оқу деректері осы браузерді пайдаланған басқа адамға тиесілі болуы мүмкін. Көрсету тек сіздің осы сәттегі таңдауыңызбен іске қосылады. Ортақ құрылғыда жұмысты аяқтаған соң деректерді жойыңыз. Деректерді жою аккаунтты немесе сервердегі жазбаларды өзгертпейді.',
    showGuestLocal: 'Осы браузердегі қонақ деректерін көрсету', hideGuestLocal: 'Қонақ деректерін жасыру',
    answers: 'Жауаптар', bookmarks: 'Таңдаулылар', notes: 'Жазбалар',
    reviews: 'Қайталау карточкалары', dueReviews: (count: number) => `Қайталау уақыты келген карточка: ${count}.`,
    reviewDue: 'Қайталау керек қазір', reviewAt: (date: string) => `Қайталау: ${date}`,
    reviewRatings: ['Қиын', 'Қалыпты', 'Оңай', 'Білемін'], openReview: 'Карточканы ашу',
    history: 'Жауаптар тарихы', attemptSummary: (total: number, correct: number) => `Әрекет: ${total}. Дұрыс жауап: ${correct}.`, attemptCorrect: 'Дұрыс', attemptIncorrect: 'Қате',
  },
  ru: {
    profile: 'Профиль', appearance: 'Оформление', positions: 'Сохранённые учебные позиции',
    guest: 'Войдите в аккаунт, чтобы увидеть сохранённые позиции.',
    empty: 'Сохранённых учебных позиций пока нет.',
    failed: 'Не удалось загрузить учебные позиции.',
    learning: 'Перейти к обучению',
    local: 'Учебные данные этого устройства', localEmpty: 'На этом устройстве пока нет сохранённых ответов, избранного или заметок.',
    guestLocalNotice: 'Учебные записи гостевого профиля могут принадлежать другому человеку, который пользовался этим браузером. Они будут показаны только по вашему выбору. На общем устройстве удалите их после работы. Удаление не затрагивает аккаунт и записи на сервере.',
    showGuestLocal: 'Показать гостевые данные этого браузера', hideGuestLocal: 'Скрыть гостевые данные',
    answers: 'Ответы', bookmarks: 'Избранное', notes: 'Заметки',
    reviews: 'Карточки для повторения', dueReviews: (count: number) => `Пора повторить карточек: ${count}.`,
    reviewDue: 'Пора повторить', reviewAt: (date: string) => `Повторить: ${date}`,
    reviewRatings: ['Сложно', 'Нормально', 'Легко', 'Знаю'], openReview: 'Открыть карточку',
    history: 'История ответов', attemptSummary: (total: number, correct: number) => `Попыток: ${total}. Верных ответов: ${correct}.`, attemptCorrect: 'Верно', attemptIncorrect: 'Ошибка',
  },
  en: {
    profile: 'Profile', appearance: 'Appearance', positions: 'Saved learning positions',
    guest: 'Sign in to see your saved positions.',
    empty: 'There are no saved learning positions yet.',
    failed: 'Could not load your learning positions.',
    learning: 'Go to learning',
    local: 'Learning data on this device', localEmpty: 'No answers, bookmarks, or notes are saved on this device yet.',
    guestLocalNotice: 'Guest learning records may belong to someone else who used this browser. They are shown only when you choose to reveal them. On a shared device, delete them when you finish. Deletion does not affect an account or server records.',
    showGuestLocal: 'Show this browser’s guest data', hideGuestLocal: 'Hide guest data',
    answers: 'Answers', bookmarks: 'Bookmarks', notes: 'Notes',
    reviews: 'Cards to review', dueReviews: (count: number) => `Cards due now: ${count}.`,
    reviewDue: 'Due now', reviewAt: (date: string) => `Review: ${date}`,
    reviewRatings: ['Hard', 'Okay', 'Easy', 'Know it'], openReview: 'Open card',
    history: 'Answer history', attemptSummary: (total: number, correct: number) => `Attempts: ${total}. Correct answers: ${correct}.`, attemptCorrect: 'Correct', attemptIncorrect: 'Incorrect',
  },
};

const modules = [
  {module: 'exam', item: 'published-case-practice-v1', href: '/exam', title: {kk: 'Оқу емтиханы', ru: 'Учебный экзамен', en: 'Practice exam'}},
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
  const reviews = Object.entries(data.reviewSchedule).flatMap(([id, entry]) => {
    const exercise = byId.get(id);
    return exercise ? [{exercise, entry}] : [];
  }).sort((a, b) => a.entry.dueAt - b.entry.dueAt);
  const attempts = data.answerHistory.flatMap((attempt, index) => {
    const exercise = byId.get(attempt.caseId);
    return exercise ? [{attempt, index, exercise}] : [];
  });
  const dueCount = reviews.filter(({entry}) => entry.dueAt <= Date.now()).length;
  if (!answerIds.length && !bookmarkIds.length && !noteIds.length && !reviews.length && !attempts.length) return <section aria-labelledby="local-learning-title">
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
    {reviews.length > 0 && <section aria-labelledby="review-cards-title">
      <h3 id="review-cards-title">{t.reviews}</h3>
      <p>{t.dueReviews(dueCount)}</p>
      <ul className="learning-links local-records">{reviews.slice(0, 8).map(({exercise, entry}) => (
        <li key={`review-${exercise.id}`}><Link className="tile" href={`/study?caseId=${encodeURIComponent(exercise.id)}`}>
          {exercise.title[locale]}<span className="local-note-preview">{entry.dueAt <= Date.now() ? t.reviewDue : t.reviewAt(new Intl.DateTimeFormat(locale, {dateStyle: 'medium'}).format(entry.dueAt))} · {t.reviewRatings[entry.rating]}</span>
        </Link></li>
      ))}</ul>
      <Link className="button" href="/study">{t.learning}</Link>
    </section>}
    {attempts.length > 0 && <section aria-labelledby="answer-history-title">
      <h3 id="answer-history-title">{t.history}</h3>
      <p>{t.attemptSummary(attempts.length, attempts.filter(({attempt}) => attempt.correct).length)}</p>
      <ol className="learning-links local-records">{attempts.slice(-10).reverse().map(({attempt, index, exercise}) => (
        <li key={`${attempt.attemptedAt}-${attempt.module}-${attempt.caseId}-${index}`}><Link className="tile" href={attempt.module === 'academy' ? `/academy?caseId=${encodeURIComponent(attempt.caseId)}` : `/cases/${attempt.caseId}`}>
          {exercise.title[locale]}<span className="local-note-preview">{attempt.correct ? t.attemptCorrect : t.attemptIncorrect} · {new Intl.DateTimeFormat(locale, {dateStyle: 'medium', timeStyle: 'short'}).format(attempt.attemptedAt)}</span>
        </Link></li>
      ))}</ol>
    </section>}
  </section>;
}

function GuestLocalLearning({exercises, caseOptions}: {exercises: Exercises; caseOptions: CaseOptions}) {
  const locale = useLocale();
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  return <section className="guest-local-learning" aria-label={t.local}>
    <p>{t.guestLocalNotice}</p>
    <button type="button" aria-expanded={open} aria-controls="guest-local-data" onClick={() => setOpen(value => !value)}>
      {open ? t.hideGuestLocal : t.showGuestLocal}
    </button>
    <div id="guest-local-data" hidden={!open}>
      {open && <>
        <LocalLearningSummary exercises={exercises} caseOptions={caseOptions} scope="guest"/>
        <LocalDataTransfer scope="guest"/>
      </>}
    </div>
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

  const available = [
    ...modules,
    ...exercises.flatMap(({id, title}) => [
      {
        module: 'academy', item: id, href: `/academy?caseId=${encodeURIComponent(id)}`,
        title: {kk: `Академия · ${title.kk}`, ru: `Академия · ${title.ru}`, en: `Academy · ${title.en}`},
      },
      {
        module: 'cases', item: id, href: '/cases/' + id,
        title: {kk: `Кейс · ${title.kk}`, ru: `Кейс · ${title.ru}`, en: `Case · ${title.en}`},
      },
      {
        module: 'simulator', item: id, href: `/simulator?caseId=${encodeURIComponent(id)}`,
        title: {kk: `Симулятор · ${title.kk}`, ru: `Симулятор · ${title.ru}`, en: `Simulator · ${title.en}`},
      },
    ]),
  ];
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
          <Link className="tile" href={entry.href + (entry.href.includes('?') ? '&' : '?') + 'resume=1'}>{entry.title[locale]}</Link>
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
    <AppearanceSettings/>
    {session && state.status === 'ready' && <ProgressList key={session.user.id} client={state.client} userId={session.user.id} exercises={exercises}/>}
    {state.status === 'ready' && !session && <>
      <p>{t.guest}</p>
      <Link className="button primary" href="/account">{auth.login}</Link>
    </>}
    {state.status !== 'ready' && <p role="status">{auth[state.status]}</p>}
    {state.status === 'unavailable' && <button type="button" onClick={reload}>{auth.retry}</button>}
    {localScope === 'guest' && <GuestLocalLearning exercises={exercises} caseOptions={caseOptions}/>}
    {localScope && localScope !== 'guest' && <>
      <LocalLearningSummary exercises={exercises} caseOptions={caseOptions} scope={localScope}/>
      <LocalDataTransfer scope={localScope}/>
    </>}
  </section></main>;
}
