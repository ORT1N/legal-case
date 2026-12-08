'use client';

import Link from 'next/link';
import {LanguageSelect, useLocale} from '../locale';
import {messages} from '../messages';

const copy = {
  kk: {
    title: 'Құқықтық ресурстар', code: 'ҚР заңнамасы', literacy: 'Құқықтық сауаттылық',
    sources: 'Ресми құқықтық ақпарат', services: 'Мемлекеттік қызметтер', appeals: 'Мемлекеттік органдарға өтініштер', exercises: 'Оқу кейстері',
    adiletText: 'Қазақстан Республикасының нормативтік құқықтық актілерін іздеу және тексеру.',
    egovText: 'Қазақстанның электрондық үкіметі және онлайн мемлекеттік қызметтері.',
    eotinishText: 'Мемлекеттік органдарға электрондық өтініш жіберіп, оның қаралуын бақылаңыз. Қызметтің өзі деректерді сұрауы мүмкін; өтініш LEGAL CASE-ке жіберілмейді.',
    adilet: 'Әділет', egov: 'eGov.kz', eotinish: 'eOtinish',
    educational: 'Бұл бөлім заңгердің жеке кеңесін алмастырмайды.',
  },
  ru: {
    title: 'Правовые ресурсы', code: 'Законодательство РК', literacy: 'Правовая грамотность',
    sources: 'Официальная правовая информация', services: 'Государственные услуги', appeals: 'Обращения в государственные органы', exercises: 'Учебные кейсы',
    adiletText: 'Поиск и проверка нормативных правовых актов Республики Казахстан.',
    egovText: 'Электронное правительство Казахстана и государственные онлайн-услуги.',
    eotinishText: 'Подайте электронное обращение в государственный орган и отслеживайте его рассмотрение. Сам официальный сервис может запросить данные; обращение не отправляется в LEGAL CASE.',
    adilet: 'Әділет', egov: 'eGov.kz', eotinish: 'eOtinish',
    educational: 'Раздел не заменяет индивидуальную консультацию юриста.',
  },
  en: {
    title: 'Legal resources', code: 'Kazakhstan legislation', literacy: 'Legal literacy',
    sources: 'Official legal information', services: 'Government services', appeals: 'Contacting government agencies', exercises: 'Practice cases',
    adiletText: 'Search and check regulatory legal acts of the Republic of Kazakhstan.',
    egovText: 'Kazakhstan’s e-government portal and online public services.',
    eotinishText: 'Submit an electronic appeal to a government agency and track its review. The official service may request personal details; the appeal is not sent to LEGAL CASE.',
    adilet: 'Adilet', egov: 'eGov.kz', eotinish: 'eOtinish',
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
        <p>{t.adiletText}</p>
        <a className="button" href="https://adilet.zan.kz/" target="_blank" rel="noopener noreferrer">{t.adilet} ↗</a>
      </article>
    </section>
    <section id="literacy" aria-labelledby="literacy-title">
      <h2 id="literacy-title">{t.literacy}</h2>
      <article className="tile">
        <h3>{t.services}</h3>
        <p>{t.egovText}</p>
        <a className="button" href="https://egov.kz/" target="_blank" rel="noopener noreferrer">{t.egov} ↗</a>
        <h3>{t.appeals}</h3>
        <p>{t.eotinishText}</p>
        <a className="button" href="https://eotinish.kz/" target="_blank" rel="noopener noreferrer">{t.eotinish} ↗</a>
        <p>{t.educational}</p>
        <Link className="button" href="/cases">{t.exercises}</Link>
      </article>
    </section>
  </main>;
}
