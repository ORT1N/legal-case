'use client';

import {useEffect, useState} from 'react';
import {academyCategories, lessons, published, score} from '../../lib/academy.mjs';
import {recordLocalAnswerAttempt} from '../../lib/local-learning-data.mjs';
import {hasConfirmedEmail, useAccount} from '../account/auth-client';
import type {Locale} from '../messages';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';

const copy = {
  kk: {title: 'Құқық академиясы', intro: '16 құқық бағыты бойынша жарияланған оқу кейстері.', search: 'Кейстерді іздеу', all: 'Кейс-сабақтар', empty: 'Бұл іздеу бойынша сабақ табылмады.', choose: 'Жауап нұсқалары', check: 'Жауапты тексеру', right: 'Дұрыс жауап.', wrong: 'Жауап дұрыс емес.', law: 'Құқықтық негіз', source: 'Ресми дереккөзді ашу', note: 'Оқу материалы жеке заң көмегін алмастырмайды. Заңның қолданыстағы редакциясын ресми дереккөзден тексеріңіз.'},
  ru: {title: 'Академия права', intro: 'Опубликованные учебные кейсы по 16 отраслям права.', search: 'Поиск учебных кейсов', all: 'Кейсы-уроки', empty: 'По этому запросу уроки не найдены.', choose: 'Варианты ответа', check: 'Проверить ответ', right: 'Ответ верный.', wrong: 'Ответ неверный.', law: 'Правовая основа', source: 'Открыть официальный источник', note: 'Учебный материал не заменяет индивидуальную юридическую помощь. Сверяйте действующую редакцию закона с официальным источником.'},
  en: {title: 'Legal Academy', intro: 'Published practice cases across 16 areas of law.', search: 'Search practice cases', all: 'Case lessons', empty: 'No lessons match this search.', choose: 'Answer choices', check: 'Check answer', right: 'Correct answer.', wrong: 'That answer is incorrect.', law: 'Legal reference', source: 'Open official source', note: 'Learning material is not individual legal advice. Check the current law against an official source.'},
} satisfies Record<Locale, Record<string, string>>;

function LessonExercise({lesson, position, setPosition, locale, localScope}: {
  lesson: (typeof lessons)[number];
  position: number;
  setPosition: (value: number) => void;
  locale: Locale;
  localScope: string | null;
}) {
  const t = copy[locale];
  const [checked, setChecked] = useState(false);
  const result = checked && position > 0 ? score([lesson.correct], [position - 1]) : null;
  return <article className="tile">
    <p>{lesson.scenario[locale]}</p>
    <fieldset className="case-answers">
      <legend>{lesson.question[locale] || t.choose}</legend>
      {lesson.choices[locale].map((choice, index) => (
        <label key={`${lesson.id}-${index}`}>
          <input type="radio" name={`academy-${lesson.id}`} checked={position === index + 1} onChange={() => {
            setPosition(index + 1);
            setChecked(false);
          }}/>{choice}
        </label>
      ))}
    </fieldset>
    <button type="button" disabled={!position} onClick={() => {
      setChecked(true);
      try { if (localScope) recordLocalAnswerAttempt(window.localStorage, 'academy', lesson.id, position - 1, position - 1 === lesson.correct, Date.now(), undefined, localScope); } catch {}
    }}>{t.check}</button>
    <div role="status" aria-live="polite">
      {result !== null && <p><strong>{result === 100 ? t.right : t.wrong}</strong> {lesson.explanation[locale]}</p>}
    </div>
    <p><strong>{t.law}:</strong> {lesson.law[locale]}</p>
    {lesson.sourceUrl && <p><a href={lesson.sourceUrl} target="_blank" rel="noopener noreferrer">{t.source}</a></p>}
  </article>;
}

export default function Academy() {
  const locale = useLocale();
  const {state} = useAccount();
  const localScope = state.status === 'ready'
    ? (state.session && hasConfirmedEmail(state.session) ? state.session.user.id : 'guest')
    : state.status === 'disabled' ? 'guest' : null;
  const t = copy[locale];
  const available = published(lessons);
  const [category, setCategory] = useState(academyCategories[0]?.id || '');
  const [query, setQuery] = useState('');
  const [lessonIndex, setLessonIndex] = useState(0);
  useEffect(() => {
    const caseId = new URLSearchParams(window.location.search).get('caseId');
    if (!caseId) return;
    const lesson = available.find(item => item.id === caseId);
    if (!lesson) return;
    const index = available.filter(item => item.category === lesson.category).findIndex(item => item.id === lesson.id);
    if (index < 0) return;
    setCategory(lesson.category);
    setLessonIndex(index);
  }, []);
  const search = query.trim().toLocaleLowerCase(locale);
  const categoryLessons = available.filter(item => item.category === category);
  const results = categoryLessons.filter(item => item.title[locale].toLocaleLowerCase(locale).includes(search)
    || item.scenario[locale].toLocaleLowerCase(locale).includes(search)
    || item.id.toLocaleLowerCase(locale) === search);
  const selected = results[Math.min(lessonIndex, Math.max(0, results.length - 1))];

  return <main><section>
    <LanguageSelect/>
    <h1>{t.title}</h1>
    <p>{t.intro}</p>
    <p role="note">{t.note}</p>
    <label className="case-search">{t.search}
      <input type="search" value={query} onChange={event => {setQuery(event.target.value); setLessonIndex(0);}}/>
    </label>
    <div className="grid learning-links" aria-label={t.all}>
      {academyCategories.map(item => (
        <button key={item.id} type="button" className="tile" aria-pressed={category === item.id} onClick={() => {setCategory(item.id); setLessonIndex(0);}}>
          {item[locale]} · {available.filter(lesson => lesson.category === item.id).length}
        </button>
      ))}
    </div>
    {results.length ? <>
      <h2>{academyCategories.find(item => item.id === category)?.[locale]} · {results.length}</h2>
      <nav aria-label={t.all} className="grid learning-links">
        {results.map((lesson, index) => (
          <button key={lesson.id} type="button" className="tile" aria-pressed={selected?.id === lesson.id} onClick={() => setLessonIndex(index)}>
            {lesson.title[locale]}
          </button>
        ))}
      </nav>
      {selected && <>
        <h2>{selected.title[locale]}</h2>
        <LearningProgress module="academy" item={selected.id} maximum={selected.choices[locale].length}>
          {(position, setPosition) => <LessonExercise key={selected.id} lesson={selected} position={position} setPosition={setPosition} locale={locale} localScope={localScope}/>}
        </LearningProgress>
      </>}
    </> : <p role="status">{t.empty}</p>}
  </section></main>;
}
