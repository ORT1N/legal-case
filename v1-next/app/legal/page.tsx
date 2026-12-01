'use client';

import Link from 'next/link';
import {LanguageSelect, useLocale} from '../locale';
import {messages} from '../messages';

const copy = {
  kk: {
    title: 'Құқықтық ресурстар', code: 'ҚР заңнамасы', literacy: 'Құқықтық сауаттылық',
    sources: 'Ресми құқықтық ақпарат', services: 'Мемлекеттік қызметтер', exercises: 'Оқу кейстері',
    educational: 'Бұл бөлім заңгердің жеке кеңесін алмастырмайды.',
  },
  ru: {
    title: 'Правовые ресурсы', code: 'Законодательство РК', literacy: 'Правовая грамотность',
    sources: 'Официальная правовая информация', services: 'Государственные услуги', exercises: 'Учебные кейсы',
    educational: 'Раздел не заменяет индивидуальную консультацию юриста.',
  },
  en: {
    title: 'Legal resources', code: 'Kazakhstan legislation', literacy: 'Legal literacy',
    sources: 'Official legal information', services: 'Government services', exercises: 'Practice cases',
    educational: 'This section does not replace individual legal advice.',
  },
};

export default function Legal() {
  const locale = useLocale();
  const t = copy[locale];

  return <main>
    <nav className="account-nav legal-nav" aria-label={t.title}>
      <Link href="/">{messages[locale][0]}</Link>
      <LanguageSelect/>
    </nav>
    <h1>{t.title}</h1>
    <section id="legislation" aria-labelledby="legislation-title">
      <h2 id="legislation-title">{t.code}</h2>
      <article className="tile">
        <h3>{t.sources}</h3>
        <a className="button" href="https://adilet.zan.kz/">Әділет ↗</a>
      </article>
    </section>
    <section id="literacy" aria-labelledby="literacy-title">
      <h2 id="literacy-title">{t.literacy}</h2>
      <article className="tile">
        <h3>{t.services}</h3>
        <a className="button" href="https://egov.kz/">eGov ↗</a>
        <p>{t.educational}</p>
        <Link className="button" href="/cases">{t.exercises}</Link>
      </article>
    </section>
  </main>;
}
