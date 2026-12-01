'use client';

import {useState} from 'react';
import {modules, pathProgress, nextReview, searchTerms, libraryItems, reviewQueue, compareSkills} from '../../lib/study-tools.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';

const labels = [
  ['Учебные инструменты','Техническая демонстрация','Отметить шаг','Прогресс','Повторить','Следующее повторение (мин.)','Поиск','Проверенных материалов нет','Ошибок','Недостающих навыков'],
  ['Оқу құралдары','Техникалық көрсетілім','Қадамды белгілеу','Үлгерім','Қайталау','Келесі қайталау (мин.)','Іздеу','Тексерілген материалдар жоқ','Қателер','Жетіспейтін дағдылар'],
  ['Study tools','Technical demonstration','Mark step','Progress','Review','Next review (min.)','Search','No reviewed materials','Errors','Missing skills'],
];

function StudyTools({position, setPosition, lang}: {
  position: number;
  setPosition: (position: number) => void;
  lang: number;
}) {
  const [tab, setTab] = useState(0);
  const [due, setDue] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [fixed, setFixed] = useState(false);
  const t = labels[lang];

  const tools = [
    <><label><input type="checkbox" checked={position === 1}
      onChange={event => setPosition(Number(event.target.checked))}/>{t[2]}</label>
      <p>{t[3]}: {pathProgress(['a', 'b'], position === 1 ? ['a'] : [])}%</p></>,
    <><p>A → A</p><button onClick={() => setDue(nextReview(0, 0))}>{t[4]}</button>
      {due !== null && <p>{t[5]}: {due / 60000}</p>}</>,
    <><label>{t[6]}<input value={query} onChange={event => setQuery(event.target.value)}/></label>
      {searchTerms([], query, lang).length === 0 && <p>{t[7]}</p>}</>,
    <p>{libraryItems([]).length === 0 ? t[7] : ''}</p>,
    <><p>{t[8]}: {reviewQueue([{id: 'a', correct: false}, ...(fixed ? [{id: 'a', correct: true}] : [])]).length}</p>
      <button onClick={() => setFixed(true)}>{t[4]}</button></>,
    <p>{t[9]}: {compareSkills(['a', 'b'], ['a'])?.length}</p>,
  ];

  return <>
    <div className="grid">
      {modules.map((entry, index) => (
        <button key={entry[0]} aria-pressed={tab === index} onClick={() => setTab(index)}>{entry[lang + 1]}</button>
      ))}
    </div>
    <article className="tile">
      <h2>{modules[tab][lang + 1]}</h2>
      <p>{t[1]}</p>
      {tools[tab]}
    </article>
  </>;
}

export default function Study() {
  const lang = ['ru', 'kk', 'en'].indexOf(useLocale());
  return <main><section>
    <h1>{labels[lang][0]}</h1>
    <LanguageSelect/>
    <LearningProgress module="study" item="learning-path-demo-v1" maximum={1}>
      {(position, setPosition) => <StudyTools position={position} setPosition={setPosition} lang={lang}/>}
    </LearningProgress>
  </section></main>;
}
