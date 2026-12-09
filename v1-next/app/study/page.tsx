'use client';

import Link from 'next/link';
import {useEffect, useMemo, useState} from 'react';
import {academyCategories, lessons, published} from '../../lib/academy.mjs';
import {dueLocalReviews, readLocalLearningData, writeLocalReview} from '../../lib/local-learning-data.mjs';
import {reviewQueue} from '../../lib/study-tools.mjs';
import type {Locale} from '../messages';
import {LanguageSelect, useLocale} from '../locale';
import {SourceStatus} from '../source-status';
import {hasConfirmedEmail, useAccount} from '../account/auth-client';

type StudyCopy = {
  title: string; intro: string; paths: string; cards: string; case: string; of: string;
  reveal: string; hide: string; correct: string; explanation: string; law: string; source: string;
  openCase: string; previous: string; next: string; dictionary: string; career: string; due: string;
  dueOnly: string; allCards: string; rate: string; rating: string[]; saved: string;
  mistakes: string; mistakesOnly: string; noMistakes: string;
  dueEmpty: string; localOnly: string; note: string;
  history: string; historyItem: (rating: string, date: string) => string;
};

const copy = {
  ru: {
    title: 'Учебные инструменты', intro: 'Выберите отрасль права и повторите опубликованные учебные кейсы.',
    paths: 'Учебные направления', cards: 'Карточки по кейсам', case: 'Кейс', of: 'из', reveal: 'Показать ответ', hide: 'Скрыть ответ',
    correct: 'Ответ по учебному кейсу', explanation: 'Разбор', law: 'Правовая основа', source: 'Открыть официальный источник',
    openCase: 'Решить кейс', previous: 'Предыдущий', next: 'Следующий', dictionary: 'Юридический словарь', career: 'Учебные направления',
    due: 'К повторению', dueOnly: 'Показать карточки к повторению', allCards: 'Все карточки', rate: 'Когда повторить?',
    mistakes: 'Ошибки', mistakesOnly: 'Показать кейсы с последним неправильным ответом', noMistakes: 'В этой отрасли нет кейсов с последним неправильным ответом.',
    rating: ['Сложно · 10 мин', 'Нормально · 1 день', 'Легко · 3 дня', 'Знаю · 7 дней'], saved: 'Срок повторения сохранён на этом устройстве.',
    dueEmpty: 'Сейчас нет карточек к повторению. Оцените карточку после просмотра ответа.', localOnly: 'Расписание хранится отдельно для текущего локального профиля и включается в экспорт учебных данных.',
    history: 'Последние самооценки', historyItem: (rating, date) => `${rating} · ${date}`,
    note: 'Материалы предназначены для обучения и не заменяют индивидуальную юридическую помощь. Проверяйте действующую редакцию закона по официальному источнику.',
  },
  kk: {
    title: 'Оқу құралдары', intro: 'Құқық саласын таңдап, жарияланған оқу кейстерін қайталаңыз.',
    paths: 'Оқу бағыттары', cards: 'Кейстер бойынша карточкалар', case: 'Кейс', of: '/', reveal: 'Жауапты көрсету', hide: 'Жауапты жасыру',
    correct: 'Оқу кейсінің жауабы', explanation: 'Түсіндірме', law: 'Құқықтық негіз', source: 'Ресми дереккөзді ашу',
    openCase: 'Кейсті шешу', previous: 'Алдыңғы', next: 'Келесі', dictionary: 'Заң сөздігі', career: 'Оқу бағыттары',
    due: 'Қайталау керек', dueOnly: 'Қайталау карточкаларын көрсету', allCards: 'Барлық карточка', rate: 'Қашан қайталау керек?',
    mistakes: 'Қателер', mistakesOnly: 'Соңғы жауабы қате болған кейстерді көрсету', noMistakes: 'Бұл салада соңғы жауабы қате кейстер жоқ.',
    rating: ['Қиын · 10 мин', 'Қалыпты · 1 күн', 'Оңай · 3 күн', 'Білемін · 7 күн'], saved: 'Қайталау мерзімі осы құрылғыда сақталды.',
    dueEmpty: 'Қазір қайталау карточкалары жоқ. Жауапты көргеннен кейін карточканы бағалаңыз.', localOnly: 'Кесте ағымдағы жергілікті профиль үшін бөлек сақталады және оқу деректерін экспорттауға кіреді.',
    history: 'Соңғы өзіндік бағалар', historyItem: (rating, date) => `${rating} · ${date}`,
    note: 'Материалдар оқуға арналған және жеке заң көмегін алмастырмайды. Заңның қолданыстағы редакциясын ресми дереккөзден тексеріңіз.',
  },
  en: {
    title: 'Study tools', intro: 'Choose an area of law and review published learning cases.',
    paths: 'Learning paths', cards: 'Case flashcards', case: 'Case', of: 'of', reveal: 'Show answer', hide: 'Hide answer',
    correct: 'Answer for this learning case', explanation: 'Explanation', law: 'Legal reference', source: 'Open official source',
    openCase: 'Solve the case', previous: 'Previous', next: 'Next', dictionary: 'Legal dictionary', career: 'Learning pathways',
    due: 'Due to review', dueOnly: 'Show cards due for review', allCards: 'All cards', rate: 'When should you review this?',
    mistakes: 'Mistakes', mistakesOnly: 'Show cases with an incorrect latest answer', noMistakes: 'There are no cases with an incorrect latest answer in this area.',
    rating: ['Hard · 10 min', 'Okay · 1 day', 'Easy · 3 days', 'Know it · 7 days'], saved: 'Review time saved on this device.',
    dueEmpty: 'No cards are due now. Rate a card after viewing its answer.', localOnly: 'The schedule is stored for the current local profile and included in the learning data export.',
    history: 'Recent self-ratings', historyItem: (rating, date) => `${rating} · ${date}`,
    note: 'These materials are for learning and are not individual legal advice. Check the current law against an official source.',
  },
} satisfies Record<Locale, StudyCopy>;

const available = published(lessons);

export default function Study() {
  const locale = useLocale();
  const t = copy[locale];
  const {state} = useAccount();
  const scope = state.status === 'ready' ? (state.session && hasConfirmedEmail(state.session) ? state.session.user.id : 'guest')
    : state.status === 'disabled' ? 'guest' : null;
  const [category, setCategory] = useState(academyCategories[0]?.id || '');
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [dueIds, setDueIds] = useState<string[]>([]);
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [dueOnly, setDueOnly] = useState(false);
  const [mistakesOnly, setMistakesOnly] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [reviewHistory, setReviewHistory] = useState<Array<{reviewedAt: number; rating: number}>>([]);
  const categoryLessons = useMemo(() => available.filter(lesson => lesson.category === category), [category]);
  const visibleLessons = useMemo(() => categoryLessons.filter(item =>
    (!dueOnly || dueIds.includes(item.id)) && (!mistakesOnly || mistakeIds.includes(item.id))),
  [categoryLessons, dueIds, dueOnly, mistakeIds, mistakesOnly]);
  const selectedIndex = visibleLessons.length ? index % visibleLessons.length : 0;
  const lesson = visibleLessons[selectedIndex];

  useEffect(() => {
    if (!scope) return;
    const refresh = () => {
      try {
        const data = readLocalLearningData(window.localStorage, undefined, scope);
        setDueIds(dueLocalReviews(window.localStorage, Date.now(), undefined, scope));
        setMistakeIds(reviewQueue(data.answerHistory).map(attempt => attempt.caseId));
      } catch { setDueIds([]); setMistakeIds([]); }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key?.startsWith('legal-case-v1-local-learning-data-v1')) refresh();
    };
    refresh();
    window.addEventListener('legal-case-local-data-updated', refresh);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('legal-case-local-data-updated', refresh);
      window.removeEventListener('storage', onStorage);
    };
  }, [scope]);

  useEffect(() => {
    if (!scope || !lesson) { setReviewHistory([]); return; }
    try { setReviewHistory(readLocalLearningData(window.localStorage, undefined, scope).reviewSchedule[lesson.id]?.history ?? []); }
    catch { setReviewHistory([]); }
  }, [scope, lesson?.id]);

  useEffect(() => {
    const caseId = new URLSearchParams(window.location.search).get('caseId');
    const target = caseId ? available.find(item => item.id === caseId) : null;
    if (!target) return;
    const categoryCards = available.filter(item => item.category === target.category);
    setCategory(target.category);
    setIndex(Math.max(0, categoryCards.findIndex(item => item.id === target.id)));
  }, []);

  const move = (next: number) => {
    setIndex((next + visibleLessons.length) % visibleLessons.length);
    setRevealed(false);
    setSavedNotice(false);
  };
  const chooseCategory = (id: string) => {
    setCategory(id);
    setIndex(0);
    setRevealed(false);
    setSavedNotice(false);
  };
  const rate = (rating: number) => {
    if (!scope || !lesson) return;
    try {
      if (writeLocalReview(window.localStorage, lesson.id, rating, Date.now(), undefined, scope)) {
        setSavedNotice(true);
        setReviewHistory(readLocalLearningData(window.localStorage, undefined, scope).reviewSchedule[lesson.id]?.history ?? []);
        setDueIds(dueLocalReviews(window.localStorage, Date.now(), undefined, scope));
        if (dueOnly) setIndex(0);
      }
    } catch { setSavedNotice(false); }
  };

  return <main><section>
    <nav className="account-nav" aria-label={t.title}><LanguageSelect/><div className="actions"><Link className="button" href="/study/dictionary">{t.dictionary}</Link><Link className="button" href="/study/career">{t.career}</Link></div></nav>
    <h1>{t.title}</h1>
    <p>{t.intro}</p>
    <p role="note">{t.note}</p>

    <h2>{t.paths}</h2>
    <div className="grid learning-links" aria-label={t.paths}>
      {academyCategories.map(item => (
        <button key={item.id} type="button" className="tile" aria-pressed={category === item.id} onClick={() => chooseCategory(item.id)}>
          {item[locale]} · {available.filter(entry => entry.category === item.id).length}
        </button>
      ))}
    </div>

    <h2>{t.cards}</h2>
    <p>{t.localOnly}</p>
    <div className="actions">
      <button type="button" aria-pressed={dueOnly} onClick={() => { setDueOnly(value => !value); setIndex(0); setRevealed(false); }}>
        {dueOnly ? t.allCards : `${t.due} · ${dueIds.length}`}
      </button>
      <button type="button" aria-pressed={mistakesOnly} aria-label={`${t.mistakes} · ${mistakeIds.length}`} onClick={() => { setMistakesOnly(value => !value); setIndex(0); setRevealed(false); }}>
        {t.mistakes} · {mistakeIds.length}
      </button>
      {dueOnly && <span>{t.dueOnly}</span>}
      {mistakesOnly && <span>{t.mistakesOnly}</span>}
    </div>
    {lesson ? <>
      <p>{t.case} {selectedIndex + 1} {t.of} {visibleLessons.length}</p>
      <article className="tile" aria-live="polite">
        <h3>{lesson.title[locale]}</h3>
        <p>{lesson.scenario[locale]}</p>
        <p><strong>{lesson.question[locale]}</strong></p>
        {revealed && <div className="tile" role="status">
          <p><strong>{t.correct}:</strong> {lesson.choices[locale][lesson.correct]}</p>
          <p><strong>{t.explanation}:</strong> {lesson.explanation[locale]}</p>
          <p><strong>{t.law}:</strong> {lesson.law[locale]}</p>
          <p><SourceStatus locale={locale} url={lesson.sourceUrl}/></p>
        </div>}
        <div className="actions">
          <button type="button" onClick={() => setRevealed(value => !value)}>{revealed ? t.hide : t.reveal}</button>
          <Link className="button" href={'/cases/' + lesson.id}>{t.openCase}</Link>
        </div>
        {revealed && <div className="tile" aria-label={t.rate}>
          <p><strong>{t.rate}</strong></p>
          <div className="actions">{t.rating.map((label, rating) => <button key={rating} type="button" onClick={() => rate(rating)} disabled={!scope}>{label}</button>)}</div>
          {savedNotice && <p role="status">{t.saved}</p>}
          {reviewHistory.length > 0 && <div><p><strong>{t.history}</strong></p><ol>{reviewHistory.slice(-5).reverse().map((item, i) => <li key={`${item.reviewedAt}-${i}`}>{t.historyItem(t.rating[item.rating], new Intl.DateTimeFormat(locale, {dateStyle: 'medium', timeStyle: 'short'}).format(item.reviewedAt))}</li>)}</ol></div>}
        </div>}
      </article>
      <div className="actions">
        <button type="button" disabled={visibleLessons.length < 2} onClick={() => move(selectedIndex - 1)}>{t.previous}</button>
        <button type="button" disabled={visibleLessons.length < 2} onClick={() => move(selectedIndex + 1)}>{t.next}</button>
      </div>
    </> : <p role="status">{mistakesOnly ? t.noMistakes : dueOnly ? t.dueEmpty : t.intro}</p>}
  </section></main>;
}
