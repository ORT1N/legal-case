'use client';

import {institutions, evaluate} from '../../lib/simulator.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';

const labels = [
  ['Симулятор','Технический сценарий: вы сотрудник учебного центра. Коллега передал неполную карточку.','Уточнить сведения','Пропустить','Сверьте карточку с учебным образцом.','Подтвердить сверку','Угадать','Результат','Заново','Каталог направлений','Сведения не уточнены. Сверьте карточку.'],
  ['Симулятор','Техникалық сценарий: оқу орталығының қызметкерісіз. Әріптес толық емес карточка берді.','Мәліметті нақтылау','Өткізу','Карточканы оқу үлгісімен салыстырыңыз.','Салыстыруды растау','Болжау','Нәтиже','Қайта бастау','Бағыттар каталогы','Мәлімет нақтыланбады. Карточканы салыстырыңыз.'],
  ['Simulator','Technical scenario: you work at a training centre. A colleague hands you an incomplete card.','Clarify details','Skip','Compare the card with the training sample.','Confirm comparison','Guess','Result','Restart','Institution catalog','Details were not clarified. Compare the card.'],
];
const paths = [[], ['ask'], ['ask', 'confirm'], ['ask', 'guess'], ['skip'], ['skip', 'confirm'], ['skip', 'guess']];

export default function Simulator() {
  const lang = ['ru', 'kk', 'en'].indexOf(useLocale());
  const t = labels[lang];
  return <main><section>
    <LanguageSelect/>
    <h1>{t[0]}</h1>
    <LearningProgress module="simulator" item="training-card-v1" maximum={paths.length - 1}>
      {(position, setPosition) => {
        const state = evaluate(paths[position]);
        return <div className="grid">
          <article className="tile"><h2>{t[9]}</h2><ul>{institutions.map(row => <li key={row[2]}>{row[lang]}</li>)}</ul></article>
          <article className="tile">
            {state?.node === 'start' ? <>
              <p>{t[1]}</p>
              <button onClick={() => setPosition(1)}>{t[2]}</button>
              <button onClick={() => setPosition(4)}>{t[3]}</button>
            </> : state?.node === 'end' ? <>
              <p aria-live="polite">{t[7]}: {state.score}%</p>
              <button onClick={() => setPosition(0)}>{t[8]}</button>
            </> : <>
              <p>{state?.node === 'retry' ? t[10] : t[4]}</p>
              <button onClick={() => setPosition(position + 1)}>{t[5]}</button>
              <button onClick={() => setPosition(position + 2)}>{t[6]}</button>
            </>}
          </article>
        </div>;
      }}
    </LearningProgress>
  </section></main>;
}
