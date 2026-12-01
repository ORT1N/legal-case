'use client';

import {disciplines, levels, lessons, published} from '../../lib/academy.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';

const labels = [
  ['Құқық академиясы', 'Пән', 'Деңгей', 'Тексерілген сабақтар әзірге жоқ'],
  ['Академия права', 'Дисциплина', 'Уровень', 'Проверенные уроки пока отсутствуют'],
  ['Law academy', 'Discipline', 'Level', 'No reviewed lessons yet'],
];

export default function Academy() {
  const lang = ['kk', 'ru', 'en'].indexOf(useLocale());
  const t = labels[lang];

  return <main><section>
    <LanguageSelect/>
    <h1>{t[0]}</h1>
    <LearningProgress module="academy" item="catalog-v1" maximum={disciplines.length * levels.length - 1}>
      {(position, setPosition) => {
        const subject = Math.floor(position / levels.length);
        const level = position % levels.length;
        return <>
          <label>{t[1]} <select value={subject} onChange={event => setPosition(Number(event.target.value) * levels.length + level)}>
            {disciplines.map((name, index) => <option key={name[2]} value={index}>{name[lang]}</option>)}
          </select></label>
          <label>{t[2]} <select value={level} onChange={event => setPosition(subject * levels.length + Number(event.target.value))}>
            {levels.map((name, index) => <option key={name[2]} value={index}>{name[lang]}</option>)}
          </select></label>
          <article className="tile">
            <h2>{disciplines[subject][lang]}</h2>
            <p>{levels[level][lang]}</p>
            {published(lessons).length === 0 && <p>{t[3]}</p>}
          </article>
        </>;
      }}
    </LearningProgress>
  </section></main>;
}
