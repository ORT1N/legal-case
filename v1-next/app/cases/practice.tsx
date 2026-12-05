'use client';

import Link from 'next/link';
import {useState} from 'react';
import {grade} from '../../lib/case-engine.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';
import type {PracticeCase} from './case-catalog';

const controls = {
  kk: {back: 'Құқықтық кейстер', check: 'Жауапты тексеру', right: 'Дұрыс.', wrong: 'Жауап қате.', law: 'Құқықтық негіз', source: 'Ресми дереккөзді ашу'},
  ru: {back: 'Юридические кейсы', check: 'Проверить ответ', right: 'Верно.', wrong: 'Ответ неверный.', law: 'Правовая основа', source: 'Открыть официальный источник'},
  en: {back: 'Legal cases', check: 'Check answer', right: 'Correct.', wrong: 'Incorrect.', law: 'Legal reference', source: 'Open official source'},
};

function Exercise({exercise, position, onSelect}: {exercise: PracticeCase; position: number; onSelect: (position: number) => void}) {
  const locale = useLocale();
  const t = exercise.copy[locale];
  const [checked, setChecked] = useState<number | null>(null);
  const result = checked === position ? grade([exercise.correct], [exercise.answers[position - 1]]) : null;

  return <article className="tile">
    <p>{t.scenario}</p>
    <fieldset className="case-answers">
      <legend>{t.question}</legend>
      {exercise.answers.map((answer, index) => (
        <label key={answer}>
          <input type="radio" name="answer" checked={position === index + 1} onChange={() => {
            setChecked(null);
            onSelect(index + 1);
          }}/>
          {t.choices[index]}
        </label>
      ))}
    </fieldset>
    <button type="button" disabled={position === 0} onClick={() => setChecked(position)}>{controls[locale].check}</button>
    <div role="status">{result !== null && <p><strong>{result === 100 ? controls[locale].right : controls[locale].wrong}</strong> {t.explanation}</p>}</div>
    <p><strong>{controls[locale].law}:</strong> {exercise.law[locale]}</p>
    {exercise.sourceUrl && <p><a href={exercise.sourceUrl} target="_blank" rel="noopener noreferrer">{controls[locale].source}</a></p>}
  </article>;
}

export default function Practice({exercise}: {exercise: PracticeCase}) {
  const locale = useLocale();
  const t = exercise.copy[locale];
  return <main><section>
    <nav className="account-nav" aria-label={controls[locale].back}>
      <Link href="/cases">{controls[locale].back}</Link>
      <LanguageSelect/>
    </nav>
    <h1>{t.title}</h1>
    <LearningProgress module="cases" item={exercise.id} maximum={exercise.answers.length}>
      {(position, setPosition) => <Exercise exercise={exercise} position={position} onSelect={setPosition}/>}
    </LearningProgress>
  </section></main>;
}
