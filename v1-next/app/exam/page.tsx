'use client';

import {useState, useEffect} from 'react';
import {types, questions, modes, remaining, grade} from '../../lib/exam.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';

const labels = [
  ['Экзамен','Типы тестов','Типы вопросов','Режимы','Технический тест','Начать','Выберите символ','Завершить','Результат','Заново','Осталось секунд'],
  ['Емтихан','Тест түрлері','Сұрақ түрлері','Режимдер','Техникалық тест','Бастау','Таңбаны таңдаңыз','Аяқтау','Нәтиже','Қайта бастау','Қалған секунд'],
  ['Exam','Test types','Question types','Modes','Technical test','Start','Select symbol','Finish','Result','Restart','Seconds remaining'],
];
const key = ['A', 'B', 'C'];

function TechnicalExam({index, goTo, labels: t}: {
  index: number;
  goTo: (position: number) => void;
  labels: string[];
}) {
  const [deadline, setDeadline] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [answers, setAnswers] = useState<(string | null)[]>([null, null, null]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!deadline || done) return;
    const tick = () => {
      const left = remaining(deadline, Date.now());
      setSeconds(left);
      if (!left) setDone(true);
    };
    tick();
    const timer = setInterval(tick, 200);
    return () => clearInterval(timer);
  }, [deadline, done]);

  function start(reset: boolean) {
    if (reset) goTo(0);
    setAnswers([null, null, null]);
    setSeconds(60);
    setDone(false);
    setDeadline(Date.now() + 60000);
  }

  return <article className="tile">
    <h2>{t[4]}</h2>
    {!deadline ? <button onClick={() => start(false)}>{t[5]}</button> : done ? <>
      <p>{t[8]}: {grade(key, answers)}%</p>
      <button onClick={() => start(true)}>{t[9]}</button>
    </> : <>
      <p>{t[10]}: {seconds}</p>
      <nav>{key.map((symbol, i) => (
        <button key={symbol} aria-current={index === i ? 'step' : undefined} onClick={() => goTo(i)}>
          {i + 1}{answers[i] ? ' ✓' : ''}
        </button>
      ))}</nav>
      <p>{t[6]} {key[index]}</p>
      {key.map(symbol => (
        <label key={symbol}>
          <input type="radio" name="answer" checked={answers[index] === symbol} onChange={() => {
            if (Date.now() >= deadline) {
              setDone(true);
              return;
            }
            setAnswers(current => current.map((answer, i) => i === index ? symbol : answer));
          }}/>{symbol}
        </label>
      ))}
      <button onClick={() => setDone(true)}>{t[7]}</button>
    </>}
  </article>;
}

export default function Exam() {
  const lang = ['ru', 'kk', 'en'].indexOf(useLocale());
  const t = labels[lang];
  return <main><section>
    <LanguageSelect/>
    <h1>{t[0]}</h1>
    {[types, questions, modes].map((list, index) => (
      <details key={t[index + 1]}>
        <summary>{t[index + 1]} ({list.length})</summary>
        <ul>{list.map(row => <li key={row[2]}>{row[lang]}</li>)}</ul>
      </details>
    ))}
    <LearningProgress module="exam" item="practice-questions-v1" maximum={key.length - 1}>
      {(position, setPosition) => <TechnicalExam index={position} goTo={setPosition} labels={t}/>}
    </LearningProgress>
  </section></main>;
}
