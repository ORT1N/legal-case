'use client';

import Link from 'next/link';
import {useState} from 'react';
import {formats, modes, grade} from '../../lib/case-engine.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';
import {caseCategories, cases, type PracticeCase} from './case-catalog';

const labels = [
  ['Юридический тренажёр','Форматы','Режимы','Технический пример, не юридический материал','Выберите символ A','Проверить','Результат','Ниже показана техническая демонстрация классического формата.'],
  ['Құқықтық тренажер','Форматтар','Режимдер','Техникалық мысал, құқықтық материал емес','A таңбасын таңдаңыз','Тексеру','Нәтиже','Төменде классикалық форматтың техникалық көрсетілімі берілген.'],
  ['Legal trainer','Formats','Modes','Technical example, not legal content','Select symbol A','Check','Result','The technical demonstration below shows the classic format.'],
];
const catalogCopy = {
  kk: {title: 'Оқу кейстері', category: 'Құқық саласы', all: 'Барлық салалар', labor: 'Еңбек құқығы', consumer: 'Тұтынушылардың құқықтары', search: 'Кейс іздеу', none: 'Сұрауыңызға сәйкес кейс табылмады.', status: 'Оқу нұсқасы. Құқықтық редактура жалғасуда.'},
  ru: {title: 'Учебные кейсы', category: 'Отрасль права', all: 'Все отрасли', labor: 'Трудовое право', consumer: 'Права потребителей', search: 'Поиск кейсов', none: 'По вашему запросу кейсы не найдены.', status: 'Учебная версия. Правовая редактура продолжается.'},
  en: {title: 'Practice cases', category: 'Area of law', all: 'All areas', labor: 'Labour law', consumer: 'Consumer rights', search: 'Search cases', none: 'No cases match your search.', status: 'Practice edition. Editorial legal review is in progress.'},
};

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
  const catalog = catalogCopy[locale];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<PracticeCase['category'] | 'all'>('all');
  const search = query.trim().toLocaleLowerCase(locale);
  const results = cases.filter(item =>
    (category === 'all' || item.category === category) &&
    (item.copy[locale].title.toLocaleLowerCase(locale).includes(search) || item.id === search)
  );
  return <main><section>
    <LanguageSelect/>
    <h1>{t[0]}</h1>
    <section className="case-catalog">
      <h2>{catalog.title}</h2>
      <p>{catalog.status}</p>
      <label className="case-search">{catalog.search}
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}/>
      </label>
      <label className="case-search">{catalog.category}
        <select value={category} onChange={event => setCategory(event.target.value as typeof category)}>
          <option value="all">{catalog.all}</option>
          {caseCategories.map(value => <option key={value} value={value}>{catalog[value]}</option>)}
        </select>
      </label>
      {results.length ? (
        <ul className="grid learning-links">
          {results.map(({id, copy}) => (
            <li key={id}><Link className="tile" href={'/cases/' + id}>{copy[locale].title}</Link></li>
          ))}
        </ul>
      ) : <p role="status">{catalog.none}</p>}
    </section>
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
