'use client';

import Link from 'next/link';
import {useState} from 'react';
import {grade} from '../../../lib/case-engine.mjs';
import {LearningProgress} from '../../learning-progress';
import {LanguageSelect, useLocale} from '../../locale';
import {laborCase} from './content';

function Exercise({position, onSelect}: {position: number; onSelect: (position: number) => void}) {
  const t = laborCase.copy[useLocale()];
  const [checked, setChecked] = useState<number | null>(null);
  const result = checked === position ? grade([laborCase.correct], [laborCase.answers[position - 1]]) : null;

  return <article className="tile">
    <p>{t.scenario}</p>
    <fieldset className="case-answers">
      <legend>{t.question}</legend>
      {laborCase.answers.map((answer, index) => (
        <label key={answer}>
          <input type="radio" name="answer" checked={position === index + 1} onChange={() => {
            setChecked(null);
            onSelect(index + 1);
          }}/>
          {t.choices[index]}
        </label>
      ))}
    </fieldset>
    <button type="button" disabled={position === 0} onClick={() => setChecked(position)}>{t.check}</button>
    <div role="status">{result !== null && <p><strong>{result === 100 ? t.right : t.wrong}</strong> {t.explanation}</p>}</div>
    <p><a href={laborCase.source}>{t.source}</a></p>
  </article>;
}

export default function LaborCasePage() {
  const t = laborCase.copy[useLocale()];
  return <main><section>
    <nav className="account-nav" aria-label={t.back}>
      <Link href="/cases">{t.back}</Link>
      <LanguageSelect/>
    </nav>
    <h1>{t.title}</h1>
    <LearningProgress module="cases" item={laborCase.id} maximum={laborCase.answers.length}>
      {(position, setPosition) => <Exercise position={position} onSelect={setPosition}/>}
    </LearningProgress>
  </section></main>;
}
