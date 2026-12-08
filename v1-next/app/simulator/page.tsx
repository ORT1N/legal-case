'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {academyCategories, lessons, published, score} from '../../lib/academy.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';
import type {Locale} from '../messages';

const copy = {
  ru: {
    title: 'Кейс-симулятор', intro: 'Разберите опубликованный учебный кейс: оцените ситуацию, выберите действие и сверьте его с разбором.',
    area: 'Отрасль права', case: 'Учебный кейс', choose: 'Выберите действие', check: 'Проверить ответ',
    right: 'Выбранный ответ совпадает с учебным ключом.', wrong: 'Этот вариант не совпадает с учебным ключом.',
    yourChoice: 'Ваш выбор', correct: 'Ответ по кейсу', explanation: 'Разбор', law: 'Правовая основа',
    source: 'Открыть официальный источник', openCase: 'Открыть полное задание',
    disclaimer: 'Учебный материал не заменяет индивидуальную юридическую помощь. Сверяйте действующую редакцию закона с официальным источником.',
  },
  kk: {
    title: 'Кейс-симулятор', intro: 'Жарияланған оқу кейсін талдаңыз: жағдайды бағалап, әрекетті таңдап, түсіндірмемен салыстырыңыз.',
    area: 'Құқық саласы', case: 'Оқу кейсі', choose: 'Әрекетті таңдаңыз', check: 'Жауапты тексеру',
    right: 'Таңдалған жауап оқу кілтімен сәйкес келеді.', wrong: 'Бұл нұсқа оқу кілтімен сәйкес келмейді.',
    yourChoice: 'Сіздің таңдауыңыз', correct: 'Кейс бойынша жауап', explanation: 'Түсіндірме', law: 'Құқықтық негіз',
    source: 'Ресми дереккөзді ашу', openCase: 'Толық тапсырманы ашу',
    disclaimer: 'Оқу материалы жеке заң көмегін алмастырмайды. Заңның қолданыстағы редакциясын ресми дереккөзден тексеріңіз.',
  },
  en: {
    title: 'Case simulator', intro: 'Work through a published learning case: assess the situation, choose an action, and compare it with the explanation.',
    area: 'Area of law', case: 'Learning case', choose: 'Choose an action', check: 'Check answer',
    right: 'Your choice matches the learning key.', wrong: 'This choice does not match the learning key.',
    yourChoice: 'Your choice', correct: 'Case answer', explanation: 'Explanation', law: 'Legal reference',
    source: 'Open official source', openCase: 'Open the full exercise',
    disclaimer: 'Learning material is not individual legal advice. Check the current law against an official source.',
  },
} satisfies Record<Locale, Record<string, string>>;

const available = published(lessons);

function CaseExercise({lesson, locale}: {lesson: (typeof available)[number]; locale: Locale}) {
  const t = copy[locale];
  const [checked, setChecked] = useState(false);
  return <LearningProgress module="simulator" item={lesson.id} maximum={lesson.choices[locale].length}>
    {(position, setPosition) => {
      const result = checked && position > 0 ? score([lesson.correct], [position - 1]) : null;
      return <article className="tile">
        <h3>{lesson.title[locale]}</h3>
        <p>{lesson.scenario[locale]}</p>
        <fieldset className="case-answers">
          <legend>{t.choose}</legend>
          {lesson.choices[locale].map((choice, index) => (
            <label key={`${lesson.id}-${index}`}>
              <input type="radio" name={`simulator-${lesson.id}`} checked={position === index + 1}
                onChange={() => {setPosition(index + 1); setChecked(false);}}/>{choice}
            </label>
          ))}
        </fieldset>
        <button type="button" disabled={!position} onClick={() => setChecked(true)}>{t.check}</button>
        <div role="status" aria-live="polite">
          {result !== null && <p><strong>{result === 100 ? t.right : t.wrong}</strong> {lesson.explanation[locale]}</p>}
        </div>
        {result !== null && <>
          <p><strong>{t.yourChoice}:</strong> {lesson.choices[locale][position - 1]}</p>
          <p><strong>{t.correct}:</strong> {lesson.choices[locale][lesson.correct]}</p>
          <p><strong>{t.law}:</strong> {lesson.law[locale]}</p>
          {lesson.sourceUrl && <p><a href={lesson.sourceUrl} target="_blank" rel="noopener noreferrer">{t.source} ↗</a></p>}
        </>}
        <p><Link className="button" href={'/cases/' + lesson.id}>{t.openCase}</Link></p>
      </article>;
    }}
  </LearningProgress>;
}

export default function Simulator() {
  const locale = useLocale();
  const t = copy[locale];
  const [category, setCategory] = useState(academyCategories[0]?.id || '');
  const categoryLessons = available.filter(item => item.category === category);
  const [caseId, setCaseId] = useState(categoryLessons[0]?.id || '');
  const [routeReady, setRouteReady] = useState(false);
  useEffect(() => {
    const requestedId = new URLSearchParams(window.location.search).get('caseId');
    const requested = available.find(item => item.id === requestedId);
    if (requested) {
      setCategory(requested.category);
      setCaseId(requested.id);
    }
    setRouteReady(true);
  }, []);

  const selected = available.find(item => item.id === caseId);
  const casesForCategory = available.filter(item => item.category === category);
  const chooseCategory = (id: string) => {
    setCategory(id);
    setCaseId(available.find(item => item.category === id)?.id || '');
  };

  return <main><section>
    <nav className="account-nav" aria-label={t.title}><LanguageSelect/><Link className="button" href="/cases">{t.openCase}</Link></nav>
    <h1>{t.title}</h1>
    <p>{t.intro}</p>
    <label className="case-search">{t.area}
      <select value={category} onChange={event => chooseCategory(event.target.value)}>
        {academyCategories.map(item => <option key={item.id} value={item.id}>{item[locale]}</option>)}
      </select>
    </label>
    <label className="case-search">{t.case}
      <select value={selected?.id || ''} onChange={event => setCaseId(event.target.value)}>
        {casesForCategory.map(item => <option key={item.id} value={item.id}>{item.title[locale]}</option>)}
      </select>
    </label>
    {routeReady && selected && <CaseExercise key={selected.id} lesson={selected} locale={locale}/>}
    <p role="note">{t.disclaimer}</p>
  </section></main>;
}
