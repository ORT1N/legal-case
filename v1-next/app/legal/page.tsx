'use client';

import Link from 'next/link';
import {useMemo, useState} from 'react';
import {LanguageSelect, useLocale} from '../locale';
import {messages, type Locale} from '../messages';

type Resource = {
  id: string;
  group: 'official' | 'learning';
  title: string;
  description: string;
  href: string;
  external?: boolean;
};

const copy = {
  kk: {
    title: 'Құқықтық ресурстар', intro: 'Қазақстан құқығын өз бетіңізше зерттеуге және ресми сервистерді табуға арналған каталог.',
    search: 'Ресурстарды іздеу', searchHint: 'Атауы немесе сипаттамасы бойынша', group: 'Ресурс түрі',
    all: 'Барлық ресурстар', official: 'Ресми ақпарат пен қызметтер', learning: 'Оқу материалдары',
    legislation: 'ҚР заңнамасы', consultations: 'Құқықтық консультациялар', services: 'Мемлекеттік қызметтер',
    appeals: 'Мемлекеттік органдарға өтініштер', cases: 'Оқу кейстері', academy: 'Құқық академиясы',
    dictionary: 'Заң сөздігі', flashcards: 'Карточкалармен қайталау',
    adiletText: 'Қазақстан Республикасының нормативтік құқықтық актілерін іздеу және тексеру.',
    adviceText: '«Әділет» ақпараттық-құқықтық жүйесіндегі консультациялар бөлімі. Сұрақ немесе құжат жібермес бұрын сыртқы сервистің талаптарын тексеріңіз.',
    egovText: 'Қазақстанның электрондық үкіметі және онлайн мемлекеттік қызметтері.',
    eotinishText: 'Мемлекеттік органға электрондық өтініш беріп, оның қаралуын бақылаңыз. Ресми сервис дербес деректерді сұрауы мүмкін; өтініш LEGAL CASE-ке жіберілмейді.',
    casesText: 'Жарияланған 150 оқу кейсін 16 құқық саласы бойынша іздеңіз.',
    academyText: 'Жарияланған кейстер негізіндегі сабақтарда жауап пен құқықтық негізді тексеріңіз.',
    dictionaryText: 'Қазақ, орыс және ағылшын тілдеріндегі құқықтық терминдерді қараңыз.',
    flashcardsText: 'Жарияланған кейстерден алынған сұрақтарды ашып, қайталау кестесін сақтаңыз.',
    noResults: 'Сұрауыңыз бойынша ресурс табылмады.', count: 'Табылған ресурс саны',
    reset: 'Сүзгілерді тазарту', disclaimer: 'Оқу материалдары жеке заңгерлік кеңесті алмастырмайды. Қолданыстағы талаптарды ресми дереккөзден тексеріңіз.',
    external: 'Сыртқы ресми сервис',
  },
  ru: {
    title: 'Правовые ресурсы', intro: 'Каталог для самостоятельного изучения права Казахстана и поиска официальных сервисов.',
    search: 'Поиск ресурсов', searchHint: 'По названию или описанию', group: 'Тип ресурса',
    all: 'Все ресурсы', official: 'Официальная информация и услуги', learning: 'Учебные материалы',
    legislation: 'Законодательство РК', consultations: 'Правовые консультации', services: 'Государственные услуги',
    appeals: 'Обращения в государственные органы', cases: 'Учебные кейсы', academy: 'Правовая академия',
    dictionary: 'Юридический словарь', flashcards: 'Повторение по карточкам',
    adiletText: 'Поиск и проверка нормативных правовых актов Республики Казахстан.',
    adviceText: 'Раздел консультаций Информационно-правовой системы «Әділет». Перед отправкой вопроса или документа проверьте правила внешнего сервиса.',
    egovText: 'Электронное правительство Казахстана и государственные онлайн-услуги.',
    eotinishText: 'Подайте электронное обращение в государственный орган и отслеживайте его рассмотрение. Официальный сервис может запросить персональные данные; обращение не отправляется в LEGAL CASE.',
    casesText: 'Ищите 150 опубликованных учебных кейсов по 16 отраслям права.',
    academyText: 'Проверяйте ответы и правовые основания в уроках на основе опубликованных кейсов.',
    dictionaryText: 'Смотрите правовые термины на казахском, русском и английском языках.',
    flashcardsText: 'Открывайте вопросы из опубликованных кейсов и сохраняйте расписание повторения.',
    noResults: 'По вашему запросу ресурсы не найдены.', count: 'Найдено ресурсов',
    reset: 'Сбросить фильтры', disclaimer: 'Учебные материалы не заменяют индивидуальную консультацию юриста. Проверяйте действующие требования по официальным источникам.',
    external: 'Внешний официальный сервис',
  },
  en: {
    title: 'Legal resources', intro: 'A directory for independent study of Kazakhstan law and for finding official services.',
    search: 'Search resources', searchHint: 'By name or description', group: 'Resource type',
    all: 'All resources', official: 'Official information and services', learning: 'Learning materials',
    legislation: 'Kazakhstan legislation', consultations: 'Legal consultations', services: 'Government services',
    appeals: 'Appeals to government agencies', cases: 'Practice cases', academy: 'Legal Academy',
    dictionary: 'Legal dictionary', flashcards: 'Flashcard review',
    adiletText: 'Search and check regulatory legal acts of the Republic of Kazakhstan.',
    adviceText: 'The consultation section of the Adilet legal information system. Check the external service terms before sending a question or document.',
    egovText: 'Kazakhstan’s e-government portal and online public services.',
    eotinishText: 'Submit an electronic appeal to a government agency and track its review. The official service may request personal data; the appeal is not sent to LEGAL CASE.',
    casesText: 'Search 150 published practice cases across 16 areas of law.',
    academyText: 'Check answers and legal references in lessons based on published cases.',
    dictionaryText: 'Browse legal terms in Kazakh, Russian, and English.',
    flashcardsText: 'Reveal questions from published cases and save a review schedule.',
    noResults: 'No resources match your search.', count: 'Resources found',
    reset: 'Clear filters', disclaimer: 'Learning materials do not replace individual legal advice. Check current requirements against official sources.',
    external: 'External official service',
  },
} satisfies Record<Locale, Record<string, string>>;

function resources(t: typeof copy[Locale]): Resource[] {
  return [
    {id: 'adilet', group: 'official', title: t.legislation, description: t.adiletText, href: 'https://adilet.zan.kz/', external: true},
    {id: 'consultations', group: 'official', title: t.consultations, description: t.adviceText, href: 'https://advices.adilet.zan.kz/', external: true},
    {id: 'egov', group: 'official', title: t.services, description: t.egovText, href: 'https://egov.kz/', external: true},
    {id: 'eotinish', group: 'official', title: t.appeals, description: t.eotinishText, href: 'https://eotinish.kz/', external: true},
    {id: 'cases', group: 'learning', title: t.cases, description: t.casesText, href: '/cases'},
    {id: 'academy', group: 'learning', title: t.academy, description: t.academyText, href: '/academy'},
    {id: 'dictionary', group: 'learning', title: t.dictionary, description: t.dictionaryText, href: '/study/dictionary'},
    {id: 'flashcards', group: 'learning', title: t.flashcards, description: t.flashcardsText, href: '/study'},
  ];
}

export default function Legal() {
  const locale = useLocale();
  const t = copy[locale];
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<'all' | Resource['group']>('all');
  const items = useMemo(() => {
    const search = query.trim().toLocaleLowerCase(locale);
    return resources(t).filter(item => (group === 'all' || item.group === group)
      && (!search || `${item.title} ${item.description}`.toLocaleLowerCase(locale).includes(search)));
  }, [group, locale, query, t]);

  return <main>
    <nav className="account-nav legal-nav" aria-label={t.title}>
      <Link href="/">{messages[locale][0]}</Link>
      <LanguageSelect/>
    </nav>
    <div className="legal-index-heading">
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
    </div>
    <section className="legal-index-controls" aria-label={t.search}>
      <label className="case-search">{t.search}
        <input type="search" value={query} placeholder={t.searchHint} onChange={event => setQuery(event.target.value)}/>
      </label>
      <label className="case-search">{t.group}
        <select value={group} onChange={event => setGroup(event.target.value as typeof group)}>
          <option value="all">{t.all}</option>
          <option value="official">{t.official}</option>
          <option value="learning">{t.learning}</option>
        </select>
      </label>
      <p aria-live="polite">{t.count}: {items.length}</p>
    </section>
    <section className="legal-index-grid" aria-label={t.title}>
      {items.length ? <div className="grid learning-links">
        {items.map(item => <article className="tile legal-resource-card" key={item.id}>
          <span>{item.group === 'official' ? t.official : t.learning}</span>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
          {item.external
            ? <a className="button" href={item.href} target="_blank" rel="noopener noreferrer">{item.title} ↗</a>
            : <Link className="button" href={item.href}>{item.title} →</Link>}
        </article>)}
      </div> : <div className="tile" role="status">
        <p>{t.noResults}</p>
        <button type="button" onClick={() => {setQuery(''); setGroup('all');}}>{t.reset}</button>
      </div>}
    </section>
    <p className="legal-index-disclaimer">{t.disclaimer}</p>
  </main>;
}
