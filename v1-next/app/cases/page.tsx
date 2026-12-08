'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {LanguageSelect, useLocale} from '../locale';
import {caseCategories, cases} from './case-catalog';

const pageCopy = {
  kk: {title: 'Оқу кейстері', category: 'Құқық саласы', all: 'Барлық салалар', search: 'Кейс іздеу', none: 'Сұрауыңызға сәйкес кейс табылмады.', count: 'Жарияланған оқу кейстері', clear: 'Сүзгілерді тазарту'},
  ru: {title: 'Учебные кейсы', category: 'Отрасль права', all: 'Все отрасли', search: 'Поиск кейсов', none: 'По вашему запросу кейсы не найдены.', count: 'Опубликованные учебные кейсы', clear: 'Сбросить фильтры'},
  en: {title: 'Practice cases', category: 'Area of law', all: 'All areas', search: 'Search cases', none: 'No cases match your search.', count: 'Published practice cases', clear: 'Clear filters'},
};

export default function Cases() {
  const locale = useLocale();
  const t = pageCopy[locale];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('category');
    if (requested && caseCategories.some(value => value.id === requested)) setCategory(requested);
  }, []);
  const search = query.trim().toLocaleLowerCase(locale);
  const results = cases.filter(item =>
    (category === 'all' || item.category === category) &&
    (item.copy[locale].title.toLocaleLowerCase(locale).includes(search)
      || item.id.toLocaleLowerCase(locale) === search
      || item.copy[locale].scenario.toLocaleLowerCase(locale).includes(search))
  );

  return <main><section>
    <LanguageSelect/>
    <h1>{t.title}</h1>
    <section className="case-catalog">
      <h2>{t.count}: {cases.length}</h2>
      <label className="case-search">{t.search}
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}/>
      </label>
      <label className="case-search">{t.category}
        <select value={category} onChange={event => setCategory(event.target.value)}>
          <option value="all">{t.all}</option>
          {caseCategories.map(value => <option key={value.id} value={value.id}>{value[locale]}</option>)}
        </select>
      </label>
      {(query || category !== 'all') && <button type="button" onClick={() => {setQuery(''); setCategory('all');}}>{t.clear}</button>}
      {results.length ? (
        <ul className="grid learning-links">
          {results.map(({id, copy}) => (
            <li key={id}><Link className="tile" href={'/cases/' + id}>{copy[locale].title}</Link></li>
          ))}
        </ul>
      ) : <p role="status">{t.none}</p>}
    </section>
  </section></main>;
}
