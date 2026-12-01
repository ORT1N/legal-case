'use client';

import Link from 'next/link';
import {useState} from 'react';
import {searchTerms} from '../../../lib/study-tools.mjs';
import {LanguageSelect, useLocale} from '../../locale';
import {terms} from './terms';

const copy = {
  ru: {title: 'Юридический словарь', back: 'Учебные инструменты', search: 'Поиск по терминам', empty: 'Термины по запросу не найдены.', source: 'Официальный источник', exercise: 'Связанный кейс'},
  kk: {title: 'Заң сөздігі', back: 'Оқу құралдары', search: 'Терминдерді іздеу', empty: 'Сұрауыңызға сәйкес термин табылмады.', source: 'Ресми дереккөз', exercise: 'Байланысты кейс'},
  en: {title: 'Legal dictionary', back: 'Study tools', search: 'Search terms', empty: 'No terms match your search.', source: 'Official source', exercise: 'Related practice case'},
};

export default function Dictionary() {
  const locale = useLocale();
  const t = copy[locale];
  const lang = ['ru', 'kk', 'en'].indexOf(locale);
  const [query, setQuery] = useState('');
  const matching: typeof terms = query.trim()
    ? searchTerms(terms, query, lang)
    : terms.filter(term => term.reviewed);
  const sorted = [...matching].sort((a, b) => a.labels[lang].localeCompare(b.labels[lang], locale));

  return <main><section>
    <nav className="account-nav" aria-label={t.title}>
      <Link href="/study">{t.back}</Link>
      <LanguageSelect/>
    </nav>
    <h1>{t.title}</h1>
    <label className="case-search">{t.search}
      <input type="search" value={query} onChange={event => setQuery(event.target.value)}/>
    </label>
    {sorted.length === 0 ? <p role="status">{t.empty}</p> : <dl className="dictionary-terms">
      {sorted.map(({id, labels, definitions, source, caseId}) => (
        <div id={id} className="tile" key={id}>
          <dt>{labels[lang]}</dt>
          <dd>
            <p>{definitions[lang]}</p>
            <div className="dictionary-links">
              <a className="button" href={source}>{t.source} ↗</a>
              <Link className="button" href={'/cases/' + caseId}>{t.exercise}</Link>
            </div>
          </dd>
        </div>
      ))}
    </dl>}
  </section></main>;
}
