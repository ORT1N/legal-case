import { academyTrackHref, buildUniversityTracks, filterUniversityTracks } from './university-core.mjs';

(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const copy = {
    kk: {
      home:'Басты бет',cases:'Кейстер',caseWord:'кейс',academy:'Академия',university:'Оқу бағыттары',account:'Кіру / тіркелу',legal:'Құқықтық ұғымдар',
      language:'Тіл',kicker:'LEGAL CASE · ОҚУ ОРТАСЫ',title:'Құқықты өз қарқыныңмен үйрен',intro:'Жарияланған практикалық кейстерді құқық салалары бойынша қарап, Академияда жалғастыр.',
      academyAction:'Академияны ашу',examAction:'Сынақ емтиханы',catalogTitle:'Құқық салалары бойынша оқу бағыттары',catalogIntro:'Бағыттар қолжетімді жарияланған кейстерден құралады. Сан тек жарияланған материалдар бойынша есептеледі.',
      search:'Бағытты іздеу',searchPlaceholder:'Мысалы: еңбек құқығы',category:'Құқық саласы',all:'Барлық салалар',resultCount:'Бағыт',cases:'кейс',empty:'Бұл сүзгі бойынша бағыт табылмады. Іздеуді өшіріп немесе саланы өзгертіп көр.',
      openAcademy:'Оқу бағытын ашу',openCases:'Кейстерді қарау',notice:'LEGAL UNIVERSITY — LEGAL CASE ішіндегі өзіндік оқу бөлімі; бұл аккредиттелген ЖОО немесе диплом бағдарламасы емес. Қазір ресми бағалау мен тексерілетін сертификаттар берілмейді.',skip:'Негізгі мазмұнға өту'
    },
    ru: {
      home:'Главная',cases:'Кейсы',caseWord:'кейсов',academy:'Академия',university:'Учебные направления',account:'Войти / регистрация',legal:'Правовые понятия',
      language:'Язык',kicker:'LEGAL CASE · ОБУЧЕНИЕ',title:'Изучайте право в своём темпе',intro:'Выбирайте опубликованные практические кейсы по отраслям и продолжайте занятия в Академии.',
      academyAction:'Открыть Академию',examAction:'Пробный экзамен',catalogTitle:'Учебные направления по отраслям права',catalogIntro:'Направления собраны из доступных опубликованных кейсов. Счётчик учитывает только опубликованные материалы.',
      search:'Найти направление',searchPlaceholder:'Например: трудовое право',category:'Отрасль права',all:'Все отрасли',resultCount:'направлений',cases:'кейсов',empty:'По этому фильтру ничего не найдено. Очистите поиск или выберите другую отрасль.',
      openAcademy:'Открыть направление в Академии',openCases:'Посмотреть кейсы',notice:'LEGAL UNIVERSITY — самостоятельный учебный раздел LEGAL CASE, а не аккредитованный вуз или программа диплома. Официальные оценки и проверяемые сертификаты сейчас не выдаются.',skip:'Перейти к основному содержимому'
    },
    en: {
      home:'Home',cases:'Cases',caseWord:'cases',academy:'Academy',university:'Learning paths',account:'Sign in',legal:'Legal concepts',
      language:'Language',kicker:'LEGAL CASE · LEARNING',title:'Learn law at your own pace',intro:'Browse published practice cases by area of law, then continue with the Academy lessons.',
      academyAction:'Open the Academy',examAction:'Practice exam',catalogTitle:'Learning paths by area of law',catalogIntro:'Paths are based on published practice cases. Counts include published material only.',
      search:'Find a learning path',searchPlaceholder:'For example: employment law',category:'Area of law',all:'All areas',resultCount:'paths',cases:'cases',empty:'No paths match these filters. Clear the search or choose another area.',
      openAcademy:'Open path in the Academy',openCases:'Browse cases',notice:'LEGAL UNIVERSITY is a self-study area within LEGAL CASE, not an accredited university or degree program. Official grades and verifiable certificates are not currently issued.',skip:'Skip to main content'
    }
  };
  const validLocales = Object.keys(copy);
  function initialLocale() {
    const query = new URLSearchParams(location.search).get('lang');
    if (validLocales.includes(query)) return query;
    const pageLocale = document.documentElement.lang.slice(0, 2);
    if (validLocales.includes(pageLocale)) return pageLocale;
    try { const saved = localStorage.getItem('lc_lang'); if (validLocales.includes(saved)) return saved; } catch {}
    return 'kk';
  }
  let locale = initialLocale();
  const rawCategories = window.LEGAL_CASE_PUBLIC_CATEGORIES;
  const rawCases = window.INITIAL_CASES;
  const tracks = buildUniversityTracks(rawCategories, rawCases);
  const getCopy = key => copy[locale][key] || key;
  const safeLocaleUrl = (path) => `${path}${path.includes('?') ? '&' : '?'}lang=${locale}`;

  function localize() {
    document.documentElement.lang = locale;
    document.title = `${getCopy('university')} · LEGAL CASE`;
    document.querySelectorAll('[data-ui]').forEach(node => { node.textContent = getCopy(node.dataset.ui); });
    document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === locale)));
    const langGroup = document.querySelector('.university-languages');
    if (langGroup) langGroup.setAttribute('aria-label', getCopy('language'));
    for (const node of document.querySelectorAll('[data-university-copy]')) {
      const key = node.dataset.universityCopy;
      if (copy[locale][key]) node.textContent = getCopy(key);
    }
    const search = $('universitySearch');
    if (search) search.placeholder = getCopy('searchPlaceholder');
    const ctaAcademy = $('universityAcademyAction');
    if (ctaAcademy) ctaAcademy.href = safeLocaleUrl('academy-preview.html');
    const ctaExam = $('universityExamAction');
    if (ctaExam) ctaExam.href = safeLocaleUrl('academy-preview.html#examTitle');
    const accountLink = document.querySelector('[data-ui="account"]');
    if (accountLink) accountLink.href = safeLocaleUrl('cloud-auth.html');
    renderTracks();
  }

  function renderTracks() {
    const grid = $('universityTracks');
    if (!grid) return;
    const selected = $('universityArea')?.value || 'all';
    const visible = filterUniversityTracks(tracks, { query: $('universitySearch')?.value || '', category: selected, locale });
    grid.replaceChildren();
    const summary = $('universitySummary');
    if (!tracks.length) {
      summary.textContent = getCopy('empty');
      return;
    }
    summary.textContent = `${visible.length} ${getCopy('resultCount')} · ${tracks.reduce((sum, track) => sum + track.publishedCount, 0)} ${getCopy('caseWord')}`;
    if (!visible.length) {
      const empty = document.createElement('p');
      empty.className = 'university-empty lc-card lc-card__state';
      empty.dataset.lcCardKind = 'help';
      empty.dataset.lcCardState = 'empty';
      empty.setAttribute('role', 'status');
      empty.textContent = getCopy('empty');
      grid.append(empty);
      return;
    }
    for (const track of visible) {
      const card = document.createElement('article');
      card.className = 'university-track lc-card';
      card.dataset.lcCardKind = 'course';
      card.setAttribute('role', 'listitem');
      const heading = document.createElement('h3');
      heading.textContent = track.title[locale] || track.title.ru || track.title.kk;
      const count = document.createElement('p');
      count.className = 'university-track-count';
      count.textContent = `${track.publishedCount} ${getCopy('caseWord')}`;
      const actions = document.createElement('div');
      actions.className = 'university-track-actions';
      const academyLink = document.createElement('a');
      academyLink.className = 'btn btn-gold';
      academyLink.href = academyTrackHref(track.id, locale);
      academyLink.textContent = getCopy('openAcademy');
      const casesLink = document.createElement('a');
      casesLink.className = 'btn btn-outline';
      casesLink.href = safeLocaleUrl(`cases.html?category=${encodeURIComponent(track.id)}`);
      casesLink.textContent = getCopy('openCases');
      actions.append(academyLink, casesLink);
      card.append(heading, count, actions);
      grid.append(card);
    }
  }

  const select = $('universityArea');
  if (select) {
    const labels = new Map((Array.isArray(rawCategories) ? rawCategories : []).map(category => [category.id, category]));
    const options = [{ id: 'all' }, ...tracks.map(track => ({ id: track.id }))];
    for (const data of options) {
      const option = document.createElement('option');
      option.value = data.id;
      option.textContent = data.id === 'all' ? getCopy('all') : (labels.get(data.id)?.[locale] || labels.get(data.id)?.ru || data.id);
      select.append(option);
    }
    select.addEventListener('change', renderTracks);
  }
  $('universitySearch')?.addEventListener('input', renderTracks);
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
    if (!validLocales.includes(button.dataset.lang)) return;
    locale = button.dataset.lang;
    try { localStorage.setItem('lc_lang', locale); } catch {}
    if (select) {
      const current = select.value;
      select.replaceChildren();
      for (const data of [{ id: 'all' }, ...tracks.map(track => ({ id: track.id }))]) {
        const option = document.createElement('option');
        option.value = data.id;
        option.textContent = data.id === 'all' ? getCopy('all') : ((Array.isArray(rawCategories) ? rawCategories.find(category => category.id === data.id)?.[locale] : '') || data.id);
        select.append(option);
      }
      select.value = current;
    }
    localize();
  }));

  localize();
})();
