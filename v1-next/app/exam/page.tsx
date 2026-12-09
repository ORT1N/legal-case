'use client';

import {useState, useEffect, useRef} from 'react';
import {remaining} from '../../lib/exam.mjs';
import {lessons, published, score} from '../../lib/academy.mjs';
import {selectPracticeQuestions} from '../../lib/exam.mjs';
import {LearningProgress} from '../learning-progress';
import {LanguageSelect, useLocale} from '../locale';
import type {Locale} from '../messages';

const copy = {
  ru: {title:'Пробный экзамен', intro:'10 заданий по опубликованным учебным кейсам. Ответы и результат остаются в этой вкладке.', start:'Начать с таймером', untimed:'Без таймера', finish:'Завершить и посмотреть результат', restart:'Пройти ещё раз', seconds:'Осталось секунд', question:'Вопрос', scenario:'Ситуация', choose:'Выберите один ответ', result:'Результат тренировки', correct:'Правильный ответ', selected:'Ваш ответ', explanation:'Разбор', law:'Правовая основа', source:'Открыть официальный источник', empty:'Ответ не выбран', answered:'ответ дан', unanswered:'без ответа', disclaimer:'Тренировочный результат не является официальной оценкой или юридическим заключением.'},
  kk: {title:'Сынақ емтиханы', intro:'Жарияланған оқу кейстері бойынша 10 тапсырма. Жауаптар мен нәтиже осы қойындыда ғана сақталады.', start:'Таймермен бастау', untimed:'Таймерсіз', finish:'Аяқтау және нәтижені көру', restart:'Қайта тапсыру', seconds:'Қалған секунд', question:'Сұрақ', scenario:'Жағдай', choose:'Бір жауапты таңдаңыз', result:'Жаттығу нәтижесі', correct:'Дұрыс жауап', selected:'Сіздің жауабыңыз', explanation:'Түсіндірме', law:'Құқықтық негіз', source:'Ресми дереккөзді ашу', empty:'Жауап таңдалмады', answered:'жауап берілді', unanswered:'жауап жоқ', disclaimer:'Жаттығу нәтижесі ресми баға немесе заң қорытындысы болып саналмайды.'},
  en: {title:'Practice exam', intro:'10 questions based on published learning cases. Answers and results stay in this tab.', start:'Start with timer', untimed:'Untimed practice', finish:'Finish and view result', restart:'Try again', seconds:'Seconds remaining', question:'Question', scenario:'Scenario', choose:'Select one answer', result:'Practice result', correct:'Correct answer', selected:'Your answer', explanation:'Explanation', law:'Legal reference', source:'Open official source', empty:'No answer selected', answered:'answered', unanswered:'unanswered', disclaimer:'This practice result is not an official assessment or legal opinion.'},
} satisfies Record<Locale, Record<string, string>>;
const practiceQuestions = selectPracticeQuestions(published(lessons), 10);

function PracticeExam({index, goTo, locale}: {
  index: number;
  goTo: (position: number) => void;
  locale: Locale;
}) {
  const t = copy[locale];
  const [started, setStarted] = useState(false);
  const [deadline, setDeadline] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(practiceQuestions.length).fill(null));
  const [done, setDone] = useState(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const focusQuestion = useRef(false);

  useEffect(() => {
    if (started && !done && focusQuestion.current) {
      focusQuestion.current = false;
      questionHeading.current?.focus();
    }
  }, [started, done, index]);

  useEffect(() => {
    if (done) resultHeading.current?.focus();
  }, [done]);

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

  function start(timed: boolean) {
    focusQuestion.current = true;
    if (started) goTo(0);
    setStarted(true);
    setAnswers(Array(practiceQuestions.length).fill(null));
    setSeconds(practiceQuestions.length * 60);
    setDone(false);
    setDeadline(timed ? Date.now() + practiceQuestions.length * 60000 : 0);
  }

  return <article className="tile">
    <h2>{t.title}</h2>
    {!started ? <>
      <button type="button" onClick={() => start(true)}>{t.start}</button>{' '}
      <button type="button" onClick={() => start(false)}>{t.untimed}</button>
    </> : done ? <>
      <h3 ref={resultHeading} tabIndex={-1}>{t.result}: {score(practiceQuestions.map(item => item.correct), answers)}%</h3>
      <p>{t.disclaimer}</p>
      <ol>{practiceQuestions.map((item, questionIndex) => <li key={item.id}>
        <strong>{item.title[locale]}</strong>
        <p>{t.selected}: {answers[questionIndex] === null ? t.empty : item.choices[locale][answers[questionIndex]]}</p>
        <p>{t.correct}: {item.choices[locale][item.correct]}</p>
        <p><strong>{t.explanation}:</strong> {item.explanation[locale]}</p>
        <p><strong>{t.law}:</strong> {item.law[locale]}</p>
        {item.sourceUrl && <p><a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{t.source}</a></p>}
      </li>)}</ol>
      <button type="button" onClick={() => start(deadline !== 0)}>{t.restart}</button>
    </> : <>
      {deadline !== 0 && <p role="timer" aria-live="off">{t.seconds}: {seconds}</p>}
      <nav aria-label={t.title}>{practiceQuestions.map((item, i) => (
        <button type="button" key={item.id} aria-label={`${t.question} ${i + 1}: ${answers[i] === null ? t.unanswered : t.answered}`} aria-current={index === i ? 'step' : undefined} onClick={() => {
          if (index === i) {
            questionHeading.current?.focus();
            return;
          }
          focusQuestion.current = true;
          goTo(i);
        }}>
          {i + 1}{answers[i] !== null ? ' ✓' : ''}
        </button>
      ))}</nav>
      <h3 ref={questionHeading} tabIndex={-1}>{t.question} {index + 1} / {practiceQuestions.length}: {practiceQuestions[index].title[locale]}</h3>
      <p><strong>{t.scenario}:</strong> {practiceQuestions[index].scenario[locale]}</p>
      <fieldset className="case-answers">
        <legend>{practiceQuestions[index].question[locale] || t.choose}</legend>
        {practiceQuestions[index].choices[locale].map((choice, optionIndex) => (
        <label key={optionIndex}>
          <input type="radio" name={`exam-${practiceQuestions[index].id}`} checked={answers[index] === optionIndex} onChange={() => {
            if (deadline !== 0 && Date.now() >= deadline) {
              setDone(true);
              return;
            }
            setAnswers(current => current.map((answer, i) => i === index ? optionIndex : answer));
          }}/>{choice}
        </label>
        ))}
      </fieldset>
      <button type="button" onClick={() => setDone(true)}>{t.finish}</button>
    </>}
  </article>;
}

export default function Exam() {
  const locale = useLocale();
  const t = copy[locale];
  return <main><section>
    <LanguageSelect/>
    <h1>{t.title}</h1>
    <p>{t.intro}</p>
    <p role="note">{t.disclaimer}</p>
    <LearningProgress module="exam" item="published-case-practice-v1" maximum={practiceQuestions.length - 1}>
      {(position, setPosition) => <PracticeExam index={Math.min(position, practiceQuestions.length - 1)} goTo={setPosition} locale={locale}/>}
    </LearningProgress>
  </section></main>;
}
