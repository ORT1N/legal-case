'use client';

import Link from 'next/link';
import {useState} from 'react';
import {formats, modes, grade} from '../../lib/case-engine.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';
import {laborCase} from './lc-1/content';

const labels = [
  ['Юридический тренажёр','Форматы','Режимы','Технический пример, не юридический материал','Выберите символ A','Проверить','Результат','Ниже показана техническая демонстрация классического формата.'],
  ['Құқықтық тренажер','Форматтар','Режимдер','Техникалық мысал, құқықтық материал емес','A таңбасын таңдаңыз','Тексеру','Нәтиже','Төменде классикалық форматтың техникалық көрсетілімі берілген.'],
  ['Legal trainer','Formats','Modes','Technical example, not legal content','Select symbol A','Check','Result','The technical demonstration below shows the classic format.'],
];
const choices = ['', 'A', 'B'];

function CaseDemo({position, setPosition, labels: t}: {
  position: number;
  setPosition: (position: number) => void;
  labels: string[];
}) {
  const [checkedPosition, setCheckedPosition] = useState<number | null>(null);
  const result = checkedPosition === position ? grade(['A'], [choices[position]]) : null;
  return <article className="tile">
    <h2>{t[3]}</h2>
    <p>{t[4]}</p>
    {choices.slice(1).map((choice, index) => (
      <label key={choice}>
        <input type="radio" name="answer" checked={position === index + 1}
          onChange={() => {
            setCheckedPosition(null);
            setPosition(index + 1);
          }}/>{choice}
      </label>
    ))}
    <button disabled={!position} onClick={() => setCheckedPosition(position)}>{t[5]}</button>
    <p aria-live="polite">{result !== null ? t[6] + ': ' + result + '%' : ''}</p>
  </article>;
}

export default function Cases() {
  const locale = useLocale();
  const lang = ['ru', 'kk', 'en'].indexOf(locale);
  const t = labels[lang];
  return <main><section>
    <LanguageSelect/>
    <h1>{t[0]}</h1>
    <p><Link className="button primary" href="/cases/lc-1">{laborCase.copy[locale].title}</Link></p>
    <p>{t[7]}</p>
    <LearningProgress module="cases" item="classic-demo-v1" maximum={choices.length - 1}>
      {(position, setPosition) => (
        <div className="grid">
          <article className="tile"><h2>{t[1]}</h2><ul>{formats.map(row => <li key={row[2]}>{row[lang]}</li>)}</ul></article>
          <article className="tile"><h2>{t[2]}</h2><ul>{modes.map(row => <li key={row[2]}>{row[lang]}</li>)}</ul></article>
          <CaseDemo position={position} setPosition={setPosition} labels={t}/>
        </div>
      )}
    </LearningProgress>
  </section></main>;
}
