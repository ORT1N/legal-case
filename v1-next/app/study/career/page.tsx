'use client';

import Link from 'next/link';
import {useState} from 'react';
import {careerPaths} from '../../../lib/career-paths.mjs';
import type {Locale} from '../../messages';
import {LanguageSelect, useLocale} from '../../locale';

const copy = {
  kk: {
    title: 'Құқық саласындағы оқу бағыттары', intro: 'Қызығушылығыңызға сай оқу бағытын таңдап, LEGAL CASE бөлімдері арқылы негізгі дағдыларды байқап көріңіз.',
    interests: 'Оқу бағытын таңдаңыз', plan: 'Оқу қадамдары', back: 'Оқу құралдарына қайту', disclaimer: 'Бұл — өз қызығушылығыңызды зерттеуге арналған оқу құралы. Ол жұмысқа орналасуға, кәсіби біліктілікке немесе заң көмегіне кепілдік бермейді. Таңдауыңыз сақталмайды.',
  },
  ru: {
    title: 'Учебные направления в праве', intro: 'Выберите интересующее направление и попробуйте развить базовые навыки в разделах LEGAL CASE.',
    interests: 'Выберите направление', plan: 'Шаги для обучения', back: 'Вернуться к учебным инструментам', disclaimer: 'Это учебный материал для знакомства со своими интересами. Он не гарантирует трудоустройство, профессиональную квалификацию или юридическую помощь. Ваш выбор не сохраняется.',
  },
  en: {
    title: 'Legal learning pathways', intro: 'Choose an area of interest and explore foundational skills through LEGAL CASE learning sections.',
    interests: 'Choose an area', plan: 'Learning steps', back: 'Back to study tools', disclaimer: 'This learning guide helps you explore areas of interest. It does not guarantee employment, professional qualifications, or legal assistance. Your choice is not saved.',
  },
} satisfies Record<Locale, Record<string, string>>;

export default function CareerGuide() {
  const locale = useLocale();
  const t = copy[locale];
  const [selectedId, setSelectedId] = useState<string>(careerPaths[0].id);
  const selected = careerPaths.find(path => path.id === selectedId) ?? careerPaths[0];

  return <main>
    <nav className="account-nav" aria-label={t.title}>
      <Link href="/study">{t.back}</Link>
      <LanguageSelect/>
    </nav>
    <section>
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
      <div className="grid learning-links career-path-choices" role="group" aria-label={t.interests}>
        {careerPaths.map(path => <button key={path.id} type="button" className="tile" aria-pressed={path.id === selected.id} onClick={() => setSelectedId(path.id)}>
          {path.title[locale]}
        </button>)}
      </div>
      <article className="tile career-path-plan" aria-live="polite">
        <h2>{selected.title[locale]}</h2>
        <p>{selected.summary[locale]}</p>
        <h3>{t.plan}</h3>
        <ol>{selected.steps.map((step, index) => <li key={`${selected.id}-${step.href}`}>
          <span>{index + 1}. </span><Link href={step.href}>{step.label[locale]}</Link>
        </li>)}</ol>
      </article>
      <p className="legal-index-disclaimer" role="note">{t.disclaimer}</p>
    </section>
  </main>;
}
