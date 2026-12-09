'use client';

import {useLocale} from './locale';
import type {Locale} from './messages';
import {sitePath} from '../lib/site-path';

const copy = {
  kk: {
    tagline: 'Заң. Білім. Әділет.',
    project: 'Жоба туралы',
    admin: 'Әкімшілік панель',
    study: 'Оқу',
    cases: 'Кейстер',
    academy: 'Академия',
    sources: 'Ресми құқықтық ресурстар',
    help: 'Көмек',
    faq: 'Жиі қойылатын сұрақтар',
    accessibility: 'Қолжетімділік',
    privacy: 'Деректер мен құпиялық туралы',
    updates: 'Жаңарту тарихы',
    footerNav: 'Сайттың төменгі навигациясы',
    copyright: 'LEGAL CASE · Қазақстан құқығын үйрену платформасы',
    build: 'Жинақ',
  },
  ru: {
    tagline: 'Закон. Знания. Справедливость.',
    project: 'О проекте',
    admin: 'Администрирование',
    study: 'Обучение',
    cases: 'Кейсы',
    academy: 'Академия',
    sources: 'Официальные правовые ресурсы',
    help: 'Помощь',
    faq: 'Частые вопросы',
    accessibility: 'Доступность',
    privacy: 'Данные и конфиденциальность',
    updates: 'История обновлений',
    footerNav: 'Нижняя навигация сайта',
    copyright: 'LEGAL CASE · Платформа для изучения права Казахстана',
    build: 'Сборка',
  },
  en: {
    tagline: 'Law. Knowledge. Justice.',
    project: 'About the project',
    admin: 'Administration',
    study: 'Learning',
    cases: 'Cases',
    academy: 'Academy',
    sources: 'Official legal resources',
    help: 'Help',
    faq: 'Frequently asked questions',
    accessibility: 'Accessibility',
    privacy: 'Privacy and data notice',
    updates: 'Update history',
    footerNav: 'Footer navigation',
    copyright: 'LEGAL CASE · A platform for learning Kazakhstan law',
    build: 'Build',
  },
} satisfies Record<Locale, Record<string, string>>;

const BUILD_REVISION = process.env.NEXT_PUBLIC_BUILD_REVISION || '';
const SHORT_BUILD_REVISION = /^[a-f0-9]{40}$/i.test(BUILD_REVISION) ? BUILD_REVISION.slice(0, 7) : '';

export default function SiteFooter() {
  const locale = useLocale();
  const t = copy[locale];
  const localized = (path: string) => sitePath(`${path}?lang=${locale}`);

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <a className="footer-brand-link" href={sitePath('/')}>
            <img src={sitePath('/legacy/logo.png')} alt="LEGAL CASE" width="44" height="44"/>
            <strong>LEGAL CASE</strong>
          </a>
          <p>{t.tagline}</p>
        </div>
        <nav className="footer-nav" aria-label={t.footerNav}>
          <div aria-label={t.study}>
            <h2>{t.study}</h2>
            <a href={sitePath('/cases/')}>{t.cases}</a>
            <a href={sitePath('/academy/')}>{t.academy}</a>
            <a href={sitePath('/legal/')}>{t.sources}</a>
          </div>
          <div aria-label={t.help}>
            <h2>{t.help}</h2>
            <a href={localized('/legacy/faq.html')}>{t.faq}</a>
            <a href={`${sitePath('/legacy/index.html')}?openPrivacy=1&lang=${locale}`}>{t.privacy}</a>
            <a href={localized('/legacy/accessibility.html')}>{t.accessibility}</a>
            <a href={localized('/legacy/updates.html')}>{t.updates}</a>
          </div>
          <div aria-label={t.project}>
            <h2>{t.project}</h2>
            <a href={localized('/legacy/project.html')}>{t.project}</a>
            <a href={sitePath('/admin/')}>{t.admin}</a>
          </div>
        </nav>
        <div className="footer-meta">
          <span>{t.copyright}</span>
          {SHORT_BUILD_REVISION && <span>{t.build}: {SHORT_BUILD_REVISION}</span>}
        </div>
      </div>
    </footer>
  );
}
