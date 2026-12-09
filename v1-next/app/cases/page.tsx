'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {hasConfirmedEmail, useAccount} from '../account/auth-client';
import {LanguageSelect, useLocale} from '../locale';
import {caseCategories, cases} from './case-catalog';
import {readLocalLearningData, toggleLocalBookmark} from '../../lib/local-learning-data.mjs';

const pageCopy = {
  kk: {title: 'Оқу кейстері', category: 'Құқық саласы', all: 'Барлық салалар', search: 'Кейс іздеу', none: 'Сұрауыңызға сәйкес кейс табылмады.', count: 'Жарияланған оқу кейстері', clear: 'Сүзгілерді тазарту', favorite: 'Таңдаулыға қосу', unfavorite: 'Таңдаулыдан алу', favoritesOnly: 'Таңдаулыларды көрсету', favoriteNone: 'Таңдаулы кейс жоқ. Кейс карточкасынан таңдаулыға қосыңыз.', results: 'Нәтиже'},
  ru: {title: 'Учебные кейсы', category: 'Отрасль права', all: 'Все отрасли', search: 'Поиск кейсов', none: 'По вашему запросу кейсы не найдены.', count: 'Опубликованные учебные кейсы', clear: 'Сбросить фильтры', favorite: 'В избранное', unfavorite: 'Убрать из избранного', favoritesOnly: 'Показывать избранное', favoriteNone: 'Избранных кейсов пока нет. Добавьте кейс кнопкой в его карточке.', results: 'Результатов'},
  en: {title: 'Practice cases', category: 'Area of law', all: 'All areas', search: 'Search cases', none: 'No cases match your search.', count: 'Published practice cases', clear: 'Clear filters', favorite: 'Add to favorites', unfavorite: 'Remove from favorites', favoritesOnly: 'Show favorites only', favoriteNone: 'No favorite cases yet. Add one from its case card.', results: 'Results'},
};

export default function Cases() {
  const locale = useLocale();
  const {state} = useAccount();
  const t = pageCopy[locale];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const localScope = state.status === 'ready'
    ? (state.session && hasConfirmedEmail(state.session) ? state.session.user.id : 'guest')
    : state.status === 'disabled' ? 'guest' : null;
  useEffect(() => {
    if (!localScope) {
      setBookmarks([]);
      return;
    }
    const refresh = () => {
      try { setBookmarks(readLocalLearningData(window.localStorage, undefined, localScope).bookmarks); }
      catch { setBookmarks([]); }
    };
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('legal-case-local-data-updated', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('legal-case-local-data-updated', refresh);
    };
  }, [localScope]);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('category');
    if (requested && caseCategories.some(value => value.id === requested)) setCategory(requested);
  }, []);
  const search = query.trim().toLocaleLowerCase(locale);
  const matching = cases.filter(item =>
    (category === 'all' || item.category === category) &&
    (item.copy[locale].title.toLocaleLowerCase(locale).includes(search)
      || item.id.toLocaleLowerCase(locale) === search
      || item.copy[locale].scenario.toLocaleLowerCase(locale).includes(search))
  );
  const results = matching.filter(item => !favoritesOnly || bookmarks.includes(item.id));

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
      <label><input type="checkbox" checked={favoritesOnly} disabled={!localScope} onChange={event => setFavoritesOnly(event.target.checked)}/> {t.favoritesOnly}</label>
      <p role="status" aria-live="polite">{t.results}: {results.length}</p>
      {(query || category !== 'all') && <button type="button" onClick={() => {setQuery(''); setCategory('all');}}>{t.clear}</button>}
      {results.length ? (
        <ul className="grid learning-links case-catalog-list">
          {results.map(({id, copy}) => {
            const isBookmarked = bookmarks.includes(id);
            return <li key={id}>
              <Link className="tile" href={'/cases/' + id}>{copy[locale].title}</Link>
              <button className="case-favorite-toggle" type="button" disabled={!localScope} aria-pressed={isBookmarked} onClick={() => {
                if (!localScope) return;
                try { toggleLocalBookmark(window.localStorage, id, undefined, localScope); }
                catch { return; }
                try { setBookmarks(readLocalLearningData(window.localStorage, undefined, localScope).bookmarks); } catch {}
              }}>{isBookmarked ? t.unfavorite : t.favorite}</button>
            </li>;
          })}
        </ul>
      ) : <p role="status">{favoritesOnly && !bookmarks.length ? t.favoriteNone : t.none}</p>}
    </section>
  </section></main>;
}
