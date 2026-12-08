'use client';

import Link from 'next/link';
import DailyCase, {type DailyCaseEntry} from './daily-case';
import HomeFaq from './home-faq';
import {messages} from './messages';
import {LanguageSelect, useLocale} from './locale';
import {ThemeSelect} from './theme';
import {SITE_BASE_PATH} from '../lib/site-path';

const isPreview = SITE_BASE_PATH.endsWith('/candidate');

const featuredRoutes = ['/cases', '/academy', '/legal#legislation', '/simulator', '/exam', '/legal#literacy'];
const routes = [
  ['academy', 'Академия', 'Академия', 'Academy'],
  ['cases', 'Кейсы', 'Кейстер', 'Cases'],
  ['simulator', 'Симулятор', 'Симулятор', 'Simulator'],
  ['exam', 'Экзамены', 'Емтихандар', 'Exams'],
  ['study', 'Учебные инструменты', 'Оқу құралдары', 'Study tools'],
  ['legal', 'Правовые ресурсы', 'Құқықтық ресурстар', 'Legal resources'],
  ['rewards', 'Мой прогресс', 'Оқу үлгерімі', 'My progress'],
  ['community-arena', 'Сообщество и соревнования', 'Қауымдастық және жарыстар', 'Community and arena'],
] as const;

const copy = {
  kk: {
    country: 'ҚАЗАҚСТАН ҚҰҚЫҒЫ',
    sectionLearn: 'ОҚУ',
    sectionPace: 'ӨЗ ҚАРҚЫНЫҢЫЗБЕН',
    sectionExplore: 'ЗЕРТТЕУ',
    footer: 'Қазақстан құқығын үйренуге арналған платформа',
    brand: 'Құқықты түсінікті әрі тәжірибе арқылы үйреніңіз',
    library: '150 оқу кейсі',
    areas: '16 құқық бағыты',
    languages: '3 тіл',
    stats: 'Платформа көрсеткіштері',
    login: 'Кіру',
    featured: 'Оқуды неден бастауға болады',
    steps: 'Қарапайым оқу жолы',
    about: 'Платформа туралы',
    aboutText: 'Қазақстан құқығын өмірлік жағдайлар арқылы үйренуге арналған білім беру жобасы.',
    start: 'Оқуды бастау',
    all: 'Барлық бөлім',
    stepOne: 'Бағытты таңда',
    stepTwo: 'Кейсті талда',
    stepThree: 'Жауапты тексер',
    skip: 'Мазмұнға өту',
    profile: 'Профиль',
    admin: 'Администрирование',
    legalShort: 'Құқық',
    preview: 'Алдын ала нұсқа · тек STAGING тест жобасына қосылған.',
  },
  ru: {
    country: 'ПРАВО КАЗАХСТАНА',
    sectionLearn: 'ОБУЧЕНИЕ',
    sectionPace: 'В СВОЁМ ТЕМПЕ',
    sectionExplore: 'РАЗДЕЛЫ',
    footer: 'Платформа для изучения права Казахстана',
    brand: 'Изучайте право понятным языком и на практике',
    library: '150 учебных кейсов',
    areas: '16 отраслей права',
    languages: '3 языка',
    stats: 'Показатели платформы',
    login: 'Войти',
    featured: 'С чего начать обучение',
    steps: 'Понятный путь обучения',
    about: 'О платформе',
    aboutText: 'Образовательный проект для изучения права Казахстана на жизненных ситуациях.',
    start: 'Начать обучение',
    all: 'Все разделы',
    stepOne: 'Выберите направление',
    stepTwo: 'Разберите кейс',
    stepThree: 'Проверьте ответ',
    skip: 'К содержанию',
    profile: 'Профиль',
    admin: 'Администрирование',
    legalShort: 'Право',
    preview: 'Предварительная версия · данные для проверки размещены в STAGING.',
  },
  en: {
    country: 'KAZAKHSTAN LAW',
    sectionLearn: 'LEARN',
    sectionPace: 'AT YOUR PACE',
    sectionExplore: 'EXPLORE',
    footer: 'A platform for learning Kazakhstan law',
    brand: 'Learn the law through clear explanations and practice',
    library: '150 practice cases',
    areas: '16 areas of law',
    languages: '3 languages',
    stats: 'Platform statistics',
    login: 'Sign in',
    featured: 'Choose where to begin',
    steps: 'A clear learning path',
    about: 'About the platform',
    aboutText: 'An educational project for learning Kazakhstan law through everyday situations.',
    start: 'Start learning',
    all: 'All sections',
    stepOne: 'Choose a topic',
    stepTwo: 'Work through a case',
    stepThree: 'Check your answer',
    skip: 'Skip to content',
    profile: 'Profile',
    admin: 'Administration',
    legalShort: 'Law',
    preview: 'Preview · test data is stored in STAGING.',
  },
} as const;

export default function Home({caseTitles}: {caseTitles: readonly DailyCaseEntry[]}) {
  const locale = useLocale();
  const t = messages[locale];
  const home = copy[locale];
  const navItems = [
    {label: t[0], href: '#home'},
    {label: t[1], href: '/learning'},
    {label: t[2], href: '/legal#legislation'},
    {label: t[3], href: '/legal#literacy'},
    {label: home.all, href: '#sections'},
  ];
  const nav = (mobile: boolean) => (
    <nav id={mobile ? 'mobile' : 'desktop'} aria-label={home.all}>
      {(mobile ? [navItems[0], navItems[1], {...navItems[2], label: home.legalShort}, {label: home.profile, href: '/profile'}] : navItems)
        .map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
    </nav>
  );

  return <>
    <a className="skip" href="#home">{home.skip}</a>
    <header className="site-header">
      <Link className="brand" href="#home" aria-label="LEGAL CASE">LEGAL CASE</Link>
      {nav(false)}
      <div className="controls"><Link className="header-account" href="/account">{home.login}</Link><LanguageSelect/><ThemeSelect/></div>
    </header>
    {isPreview && <aside className="preview-banner" role="status">{home.preview}</aside>}
    {nav(true)}
    <main id="home" className="home-page" tabIndex={-1}>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="eyebrow">LEGAL CASE · {home.country}</p>
          <h1 id="home-title">{t[5]}</h1>
          <p className="home-lead">{home.brand}. {t[6]}</p>
          <div className="actions home-actions">
            <Link className="button primary" href="/learning">{home.start}</Link>
            <Link className="button" href="#sections">{home.all}</Link>
          </div>
        </div>
        <div className="home-stats" role="group" aria-label={home.stats}>
          <article className="home-stat"><strong>{caseTitles.length}</strong><span>{home.library}</span></article>
          <article className="home-stat"><strong>16</strong><span>{home.areas}</span></article>
          <article className="home-stat"><strong>3</strong><span>{home.languages}</span></article>
        </div>
      </section>

      <section id="learning" className="home-section" aria-labelledby="features-title">
        <div className="section-heading"><p className="eyebrow">01 · {home.sectionLearn}</p><h2 id="features-title">{home.featured}</h2></div>
        <div className="grid home-feature-grid">
          {t.slice(16, 22).map((title, index) => <Link key={title} className="tile home-feature" href={featuredRoutes[index]}>
            <span className="home-feature-number">0{index + 1}</span><h3>{title}</h3><span className="home-arrow" aria-hidden="true">↗</span>
          </Link>)}
        </div>
      </section>

      <DailyCase entries={caseTitles}/>

      <section className="home-section" aria-labelledby="steps-title">
        <div className="section-heading"><p className="eyebrow">02 · {home.sectionPace}</p><h2 id="steps-title">{home.steps}</h2></div>
        <ol className="grid home-steps">
          {[home.stepOne, home.stepTwo, home.stepThree].map((step, index) => <li className="tile" key={step}>
            <span className="home-step-number">{index + 1}</span><h3>{step}</h3>
          </li>)}
        </ol>
      </section>

      <section id="sections" className="home-section" aria-labelledby="sections-title">
        <div className="section-heading"><p className="eyebrow">03 · {home.sectionExplore}</p><h2 id="sections-title">{home.all}</h2></div>
        <div className="grid home-all-sections">{routes.map(route => <Link className="tile" key={route[0]} href={`/${route[0]}`}>
          <span>{route[0] === 'cases' ? caseTitles.length : '→'}</span><strong>{route[locale === 'ru' ? 1 : locale === 'kk' ? 2 : 3]}</strong>
        </Link>)}</div>
      </section>

      <HomeFaq/>

      <section className="home-about" aria-labelledby="about-title">
        <div><p className="eyebrow">LEGAL CASE</p><h2 id="about-title">{home.about}</h2></div>
        <p>{home.aboutText}</p>
      </section>
    </main>
    <footer className="site-footer">LEGAL CASE <span>·</span> {home.footer} <span>·</span> <Link href="/admin">{home.admin}</Link></footer>
  </>;
}
