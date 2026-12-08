'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {lessons, published, score} from '../../lib/academy.mjs';
import {selectPracticeQuestions, remaining} from '../../lib/exam.mjs';
import {LanguageSelect, useLocale} from '../locale';
import type {Locale} from '../messages';

const copy = {
  ru: {
    title: 'LEGAL ARENA', intro: 'Короткий тренировочный раунд по опубликованным учебным кейсам.',
    start: 'Начать раунд', finish: 'Завершить раунд', restart: 'Пройти ещё раз', seconds: 'Секунд осталось',
    question: 'Вопрос', scenario: 'Ситуация', choose: 'Выберите один ответ', result: 'Результат тренировки',
    correct: 'Правильный ответ', selected: 'Ваш ответ', explanation: 'Разбор', law: 'Правовая основа',
    source: 'Открыть официальный источник', unanswered: 'Ответ не выбран', answered: 'ответ выбран',
    rules: 'Это личная тренировка. Она не создаёт запись участника, команду, рейтинг или официальный результат.',
    closed: 'Регистрация, форум, публикации и сообщения пока закрыты: для соревнований ещё требуются утверждённые правила, модерация и защита участников.',
    exam: 'Открыть полный пробный экзамен',
  },
  kk: {
    title: 'LEGAL ARENA', intro: 'Жарияланған оқу кейстері бойынша қысқа жаттығу раунды.',
    start: 'Раундты бастау', finish: 'Раундты аяқтау', restart: 'Қайта өту', seconds: 'Қалған секунд',
    question: 'Сұрақ', scenario: 'Жағдай', choose: 'Бір жауапты таңдаңыз', result: 'Жаттығу нәтижесі',
    correct: 'Дұрыс жауап', selected: 'Сіздің жауабыңыз', explanation: 'Түсіндірме', law: 'Құқықтық негіз',
    source: 'Ресми дереккөзді ашу', unanswered: 'Жауап таңдалмады', answered: 'жауап таңдалды',
    rules: 'Бұл — жеке жаттығу. Ол қатысушыны, команданы, рейтингті немесе ресми нәтижені тіркемейді.',
    closed: 'Тіркелу, форум, жарияланымдар және хабарламалар әзірге жабық: жарыс өткізу үшін бекітілген ережелер, модерация және қатысушыларды қорғау қажет.',
    exam: 'Толық сынақ емтиханын ашу',
  },
  en: {
    title: 'LEGAL ARENA', intro: 'A short practice round based on published learning cases.',
    start: 'Start round', finish: 'Finish round', restart: 'Try again', seconds: 'Seconds remaining',
    question: 'Question', scenario: 'Scenario', choose: 'Select one answer', result: 'Practice result',
    correct: 'Correct answer', selected: 'Your answer', explanation: 'Explanation', law: 'Legal reference',
    source: 'Open official source', unanswered: 'No answer selected', answered: 'answer selected',
    rules: 'This is individual practice. It does not register a participant or team, create a ranking, or issue an official result.',
    closed: 'Registration, forums, publications, and messages are closed for now. A real competition still needs approved rules, moderation, and participant safeguards.',
    exam: 'Open the full practice exam',
  },
} satisfies Record<Locale, Record<string, string>>;

const questions = selectPracticeQuestions(published(lessons), 3);
const durationSeconds = questions.length * 45;

function PracticeRound({locale}: {locale: Locale}) {
  const t = copy[locale];
  const [started, setStarted] = useState(false);
  const [deadline, setDeadline] = useState(0);
  const [seconds, setSeconds] = useState(durationSeconds);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(questions.length).fill(null));
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!deadline || done) return;
    const tick = () => {
      const left = remaining(deadline, Date.now());
      setSeconds(left);
      if (!left) setDone(true);
    };
    tick();
    const timer = window.setInterval(tick, 200);
    return () => window.clearInterval(timer);
  }, [deadline, done]);

  function start() {
    setAnswers(Array(questions.length).fill(null));
    setIndex(0);
    setSeconds(durationSeconds);
    setDone(false);
    setStarted(true);
    setDeadline(Date.now() + durationSeconds * 1000);
  }

  const current = questions[index];
  return <article className="tile">
    {!started ? <button type="button" className="primary" onClick={start}>{t.start}</button> : done ? <>
      <h2>{t.result}: {score(questions.map(item => item.correct), answers)}%</h2>
      <ol>{questions.map((item, questionIndex) => <li key={item.id}>
        <h3>{item.title[locale]}</h3>
        <p><strong>{t.selected}:</strong> {answers[questionIndex] === null ? t.unanswered : item.choices[locale][answers[questionIndex]]}</p>
        <p><strong>{t.correct}:</strong> {item.choices[locale][item.correct]}</p>
        <p><strong>{t.explanation}:</strong> {item.explanation[locale]}</p>
        <p><strong>{t.law}:</strong> {item.law[locale]}</p>
        {item.sourceUrl && <p><a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{t.source} ↗</a></p>}
      </li>)}</ol>
      <p role="note">{t.rules}</p>
      <button type="button" onClick={start}>{t.restart}</button>
    </> : <>
      <p role="timer" aria-live="off">{t.seconds}: {seconds}</p>
      <nav aria-label={t.title}>{questions.map((item, questionIndex) => (
        <button type="button" key={item.id}
          aria-label={`${t.question} ${questionIndex + 1}: ${answers[questionIndex] === null ? t.unanswered : t.answered}`}
          aria-current={index === questionIndex ? 'step' : undefined}
          onClick={() => setIndex(questionIndex)}>{questionIndex + 1}{answers[questionIndex] !== null ? ' ✓' : ''}</button>
      ))}</nav>
      <h2>{t.question} {index + 1} / {questions.length}: {current.title[locale]}</h2>
      <p><strong>{t.scenario}:</strong> {current.scenario[locale]}</p>
      <fieldset className="case-answers">
        <legend>{current.question[locale] || t.choose}</legend>
        {current.choices[locale].map((choice, optionIndex) => (
          <label key={optionIndex}>
            <input type="radio" name={`arena-${current.id}`} checked={answers[index] === optionIndex}
              onChange={() => {
                if (Date.now() >= deadline) {
                  setDone(true);
                  return;
                }
                setAnswers(values => values.map((value, i) => i === index ? optionIndex : value));
              }}/>{choice}
          </label>
        ))}
      </fieldset>
      <button type="button" onClick={() => setDone(true)}>{t.finish}</button>
    </>}
  </article>;
}

export default function CommunityArena() {
  const locale = useLocale();
  const t = copy[locale];
  return <main><section>
    <nav className="account-nav" aria-label={t.title}><LanguageSelect/><Link className="button" href="/exam">{t.exam}</Link></nav>
    <h1>{t.title}</h1>
    <p>{t.intro}</p>
    <p role="note">{t.closed}</p>
    <PracticeRound key={locale} locale={locale}/>
  </section></main>;
}
