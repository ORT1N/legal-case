'use client';

import Link from 'next/link';
import type {Locale} from '../messages';
import {LanguageSelect, useLocale} from '../locale';

const copy = {
  kk: {
    home: 'Басты бет', account: 'Аккаунт', profile: 'Профиль', title: 'Оқу',
    modules: [
      ['Құқық академиясы', 'Пәндер мен деңгейлер каталогы'],
      ['Құқықтық кейстер', 'Жаттығулар және жауапты тексеру'],
      ['Симулятор', 'Жарияланған кейстерді талдау және таңдалған әрекетті тексеру'],
      ['Емтихандар', 'Жарияланған кейстер бойынша уақытпен оқу сынағы'],
      ['Оқу құралдары', '16 құқық саласы бойынша оқу карточкалары және заң сөздігі'],
    ],
  },
  ru: {
    home: 'На главную', account: 'Аккаунт', profile: 'Профиль', title: 'Обучение',
    modules: [
      ['Академия права', 'Каталог дисциплин и уровней'],
      ['Юридические кейсы', 'Учебные задания с проверкой ответов'],
      ['Симулятор', 'Разбор опубликованных кейсов и проверка выбранного действия'],
      ['Экзамены', 'Учебный экзамен по опубликованным кейсам с ограничением времени'],
      ['Учебные инструменты', 'Карточки по кейсам 16 отраслей права и юридический словарь'],
    ],
  },
  en: {
    home: 'Home', account: 'Account', profile: 'Profile', title: 'Learning',
    modules: [
      ['Law academy', 'Browse disciplines and levels'],
      ['Legal cases', 'Practise with exercises and check your answers'],
      ['Simulator', 'Work through published legal cases and check your chosen action'],
      ['Exams', 'Take a timed practice round from published learning cases'],
      ['Study tools', 'Review case flashcards across 16 areas of law and use the legal dictionary'],
    ],
  },
} satisfies Record<Locale, {home: string; account: string; profile: string; title: string; modules: string[][]}>;

const routes = ['/academy', '/cases', '/simulator', '/exam', '/study'];

export default function Learning() {
  const t = copy[useLocale()];

  return <main id="learning" tabIndex={-1}><section>
    <nav className="account-nav" aria-label={t.title}>
      <Link href="/">{t.home}</Link>
      <div className="controls"><Link href="/account">{t.account}</Link><LanguageSelect/></div>
    </nav>
    <h1>{t.title}</h1>
    <Link className="button" href="/profile">{t.profile}</Link>
    <ul className="grid learning-links">
      {t.modules.map(([name, description], index) => (
        <li key={routes[index]}>
          <Link className="tile" href={routes[index]}>
            <h2>{name}</h2>
            <p>{description}</p>
          </Link>
        </li>
      ))}
    </ul>
  </section></main>;
}
