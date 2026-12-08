'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {readLocalLearningData} from '../../lib/local-learning-data.mjs';
import {hasConfirmedEmail, useAccount} from '../account/auth-client';
import {LanguageSelect, useLocale} from '../locale';
import type {Locale} from '../messages';
import {caseCategories, cases} from '../cases/case-catalog';

const copy = {
  ru: {
    title: 'Мой прогресс', intro: 'Сводка учебных данных, сохранённых в этом браузере для текущего профиля.',
    choices: 'Кейсы с сохранённым выбором', bookmarks: 'Избранные кейсы', notes: 'Учебные заметки',
    areas: 'Отрасли права', saved: 'сохранено', open: 'Открыть кейсы',
    empty: 'В этом профиле пока нет сохранённых учебных данных.', loading: 'Загружаем локальные данные профиля…',
    unavailable: 'Не удалось определить профиль. Обновите страницу и попробуйте ещё раз.', retry: 'Повторить',
    note: 'Выбор ответа сам по себе не подтверждает завершение задания. Страница не начисляет очки и не формирует официальный результат экзамена. Учебные данные хранятся в браузере и не синхронизируются автоматически.',
  },
  kk: {
    title: 'Оқу үлгерімі', intro: 'Осы браузерде ағымдағы профиль үшін сақталған оқу деректерінің қысқаша мазмұны.',
    choices: 'Жауабы сақталған кейстер', bookmarks: 'Таңдаулы кейстер', notes: 'Оқу жазбалары',
    areas: 'Құқық салалары', saved: 'сақталған', open: 'Кейстерді ашу',
    empty: 'Бұл профильде әзірге сақталған оқу деректері жоқ.', loading: 'Профильдің жергілікті деректері жүктелуде…',
    unavailable: 'Профильді анықтау мүмкін болмады. Бетті жаңартып, қайталап көріңіз.', retry: 'Қайталау',
    note: 'Жауапты таңдау тапсырманың орындалғанын білдірмейді. Бұл бет ұпай қоспайды және ресми емтихан нәтижесін жасамайды. Оқу деректері браузерде сақталады және автоматты түрде синхрондалмайды.',
  },
  en: {
    title: 'My progress', intro: 'A summary of learning data saved in this browser for the current profile.',
    choices: 'Cases with a saved choice', bookmarks: 'Bookmarked cases', notes: 'Study notes',
    areas: 'Areas of law', saved: 'saved', open: 'Open cases',
    empty: 'There is no saved learning data in this profile yet.', loading: 'Loading this profile’s local data…',
    unavailable: 'Could not determine the profile. Refresh the page and try again.', retry: 'Retry',
    note: 'Selecting an answer does not confirm that an exercise was completed. This page awards no points and creates no official exam result. Learning data stays in this browser and is not synced automatically.',
  },
} satisfies Record<Locale, Record<string, string>>;

const caseOptions = Object.fromEntries(cases.map(item => [item.id, item.answers.length]));
const caseById = new Map(cases.map(item => [item.id, item]));

export default function Rewards() {
  const locale = useLocale();
  const t = copy[locale];
  const {state, reload} = useAccount();
  const session = state.status === 'ready' && hasConfirmedEmail(state.session) ? state.session : null;
  const scope = state.status === 'ready' ? session?.user.id ?? 'guest' : null;
  const [data, setData] = useState<ReturnType<typeof readLocalLearningData> | null>(null);

  useEffect(() => {
    if (!scope) {
      setData(null);
      return;
    }
    const refresh = () => setData(readLocalLearningData(window.localStorage, caseOptions, scope));
    refresh();
    window.addEventListener('legal-case-local-data-updated', refresh);
    return () => window.removeEventListener('legal-case-local-data-updated', refresh);
  }, [scope]);

  const savedChoices = data
    ? {...data.academyAnswers, ...data.caseProgress}
    : {};
  const validChoiceIds = Object.keys(savedChoices).filter(id => caseById.has(id));
  const answeredByArea = new Map(caseCategories.map(area => [area.id,
    validChoiceIds.filter(id => caseById.get(id)?.category === area.id).length,
  ]));

  return <main><section>
    <nav className="account-nav" aria-label={t.title}>
      <Link href="/learning">{t.open}</Link>
      <LanguageSelect/>
    </nav>
    <h1>{t.title}</h1>
    <p>{t.intro}</p>
    {!scope ? <p role="status">{state.status === 'unavailable' ? t.unavailable : t.loading}</p> : data ? <>
      <div className="grid learning-links">
        <article className="tile"><h2>{validChoiceIds.length}</h2><p>{t.choices} / {cases.length}</p></article>
        <article className="tile"><h2>{data.bookmarks.length}</h2><p>{t.bookmarks}</p></article>
        <article className="tile"><h2>{Object.keys(data.caseDrafts).length}</h2><p>{t.notes}</p></article>
      </div>
      <h2>{t.areas}</h2>
      <ul className="grid learning-links">
        {caseCategories.map(area => {
          const total = cases.filter(item => item.category === area.id).length;
          const saved = answeredByArea.get(area.id) ?? 0;
          return <li key={area.id}>
            <Link className="tile" href={`/cases?category=${encodeURIComponent(area.id)}`}>
              <strong>{area[locale]}</strong>
              <p>{saved} / {total} {t.saved}</p>
              <progress aria-label={`${area[locale]}: ${saved}/${total}`} value={saved} max={total || 1}/>
            </Link>
          </li>;
        })}
      </ul>
      {validChoiceIds.length === 0 && data.bookmarks.length === 0 && Object.keys(data.caseDrafts).length === 0
        && <p>{t.empty}</p>}
      <p role="note">{t.note}</p>
    </> : <p role="status">{t.loading}</p>}
    {state.status === 'unavailable' && <button type="button" onClick={reload}>{t.retry}</button>}
  </section></main>;
}
