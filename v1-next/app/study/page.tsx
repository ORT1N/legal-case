'use client';

import Link from 'next/link';
import {useState} from 'react';
import {academyCategories, lessons, published} from '../../lib/academy.mjs';
import type {Locale} from '../messages';
import {LanguageSelect, useLocale} from '../locale';

const copy = {
  ru: {
    title: 'Учебные инструменты', intro: 'Выберите отрасль права и повторите опубликованные учебные кейсы.',
    paths: 'Учебные направления', cards: 'Карточки по кейсам', case: 'Кейс', of: 'из', reveal: 'Показать ответ', hide: 'Скрыть ответ',
    correct: 'Ответ по учебному кейсу', explanation: 'Разбор', law: 'Правовая основа', source: 'Открыть официальный источник',
    openCase: 'Решить кейс', previous: 'Предыдущий', next: 'Следующий', dictionary: 'Юридический словарь',
    note: 'Материалы предназначены для обучения и не заменяют индивидуальную юридическую помощь. Проверяйте действующую редакцию закона по официальному источнику.',
  },
  kk: {
    title: 'Оқу құралдары', intro: 'Құқық саласын таңдап, жарияланған оқу кейстерін қайталаңыз.',
    paths: 'Оқу бағыттары', cards: 'Кейстер бойынша карточкалар', case: 'Кейс', of: '/', reveal: 'Жауапты көрсету', hide: 'Жауапты жасыру',
    correct: 'Оқу кейсінің жауабы', explanation: 'Түсіндірме', law: 'Құқықтық негіз', source: 'Ресми дереккөзді ашу',
    openCase: 'Кейсті шешу', previous: 'Алдыңғы', next: 'Келесі', dictionary: 'Заң сөздігі',
    note: 'Материалдар оқуға арналған және жеке заң көмегін алмастырмайды. Заңның қолданыстағы редакциясын ресми дереккөзден тексеріңіз.',
  },
  en: {
    title: 'Study tools', intro: 'Choose an area of law and review published learning cases.',
    paths: 'Learning paths', cards: 'Case flashcards', case: 'Case', of: 'of', reveal: 'Show answer', hide: 'Hide answer',
    correct: 'Answer for this learning case', explanation: 'Explanation', law: 'Legal reference', source: 'Open official source',
    openCase: 'Solve the case', previous: 'Previous', next: 'Next', dictionary: 'Legal dictionary',
    note: 'These materials are for learning and are not individual legal advice. Check the current law against an official source.',
  },
} satisfies Record<Locale, Record<string, string>>;

const available = published(lessons);

export default function Study() {
  const locale = useLocale();
  const t = copy[locale];
  const [category, setCategory] = useState(academyCategories[0]?.id || '');
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const categoryLessons = available.filter(lesson => lesson.category === category);
  const lesson = categoryLessons[index];
  const move = (next: number) => {
    setIndex((next + categoryLessons.length) % categoryLessons.length);
    setRevealed(false);
  };
  const chooseCategory = (id: string) => {
    setCategory(id);
    setIndex(0);
    setRevealed(false);
  };

  return <main><section>
    <nav className="account-nav" aria-label={t.title}><LanguageSelect/><Link className="button" href="/study/dictionary">{t.dictionary}</Link></nav>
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
    {lesson ? <>
      <p>{t.case} {index + 1} {t.of} {categoryLessons.length}</p>
      <article className="tile" aria-live="polite">
        <h3>{lesson.title[locale]}</h3>
        <p>{lesson.scenario[locale]}</p>
        <p><strong>{lesson.question[locale]}</strong></p>
        {revealed && <div className="tile" role="status">
          <p><strong>{t.correct}:</strong> {lesson.choices[locale][lesson.correct]}</p>
          <p><strong>{t.explanation}:</strong> {lesson.explanation[locale]}</p>
          <p><strong>{t.law}:</strong> {lesson.law[locale]}</p>
          {lesson.sourceUrl && <p><a href={lesson.sourceUrl} target="_blank" rel="noopener noreferrer">{t.source} ↗</a></p>}
        </div>}
        <div className="actions">
          <button type="button" onClick={() => setRevealed(value => !value)}>{revealed ? t.hide : t.reveal}</button>
          <Link className="button" href={'/cases/' + lesson.id}>{t.openCase}</Link>
        </div>
      </article>
      <div className="actions">
        <button type="button" disabled={categoryLessons.length < 2} onClick={() => move(index - 1)}>{t.previous}</button>
        <button type="button" disabled={categoryLessons.length < 2} onClick={() => move(index + 1)}>{t.next}</button>
      </div>
    </> : <p role="status">{t.intro}</p>}
  </section></main>;
}
