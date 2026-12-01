'use client';

import Link from 'next/link';
import {useLocale} from './locale';
import {messages} from './messages';

const groups = [
  {id: 'project', href: '/learning'},
  {id: 'progress', href: '/profile'},
  {id: 'sources', href: '/legal#legislation'},
] as const;

const copy = {
  kk: [
    ['Жоба және оқу', 'LEGAL CASE кімге арналған?', 'Платформа Қазақстан құқығын оқитын оқушыларға, студенттерге және практикалық білімін дамытқысы келетін азаматтарға арналған.', 'Оқу бөлімін ашу'],
    ['Аккаунт және үлгерім', 'Сақталған оқу орнына қалай ораламын?', 'Аккаунтқа кіріп, тапсырмадағы оқу орнын сақтаңыз. Профильден тапсырманы ашсаңыз, сақталған орын автоматты түрде жүктеледі.', 'Профильді ашу'],
    ['Құқықтық дереккөздер', 'Заңның ресми мәтінін қайдан табамын?', 'Ресми мәтінді Әділет жүйесінен іздеңіз. Оқу кейстерінде жауапты түсіндіретін дереккөзге сілтеме бар.', 'Құқықтық ресурстарды ашу'],
  ],
  ru: [
    ['Проект и обучение', 'Для кого создан LEGAL CASE?', 'Платформа предназначена для школьников, студентов и граждан, которые изучают право Казахстана и хотят применять знания на практике.', 'Открыть обучение'],
    ['Аккаунт и прогресс', 'Как вернуться к сохранённой позиции?', 'Войдите в аккаунт и сохраните позицию в задании. Откройте задание из профиля, чтобы автоматически восстановить сохранённую позицию.', 'Открыть профиль'],
    ['Правовые источники', 'Где найти официальный текст закона?', 'Ищите официальный текст в системе «Әділет». Учебные кейсы содержат ссылки на источники, на которых основаны объяснения.', 'Открыть правовые ресурсы'],
  ],
  en: [
    ['Project and learning', 'Who is LEGAL CASE for?', 'The platform is for school pupils, students and anyone studying Kazakhstan law who wants to apply it in practice.', 'Open learning'],
    ['Account and progress', 'How do I return to a saved position?', 'Sign in and save your place in an exercise. Open that exercise from your profile to restore the saved position automatically.', 'Open profile'],
    ['Legal sources', 'Where can I find the official text of a law?', 'Look up the official text in the Adilet system. Practice cases link to the sources used in their explanations.', 'Open legal resources'],
  ],
};

export default function HomeFaq() {
  const locale = useLocale();
  return <section id="faq" aria-labelledby="home-faq-title">
    <h2 id="home-faq-title">{messages[locale][14]}</h2>
    <div className="faq-groups">
      {groups.map(({id, href}, index) => {
        const [category, question, answer, label] = copy[locale][index];
        return <div key={id}>
          <h3>{category}</h3>
          <details>
            <summary>{question}</summary>
            <p>{answer}</p>
            <Link className="button" href={href}>{label}</Link>
          </details>
        </div>;
      })}
    </div>
  </section>;
}
