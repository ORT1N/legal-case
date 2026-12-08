(() => {
  'use strict';

  const routes = {
    'cases.html': 'cases',
    'academy-preview.html': 'academy',
    'university.html': 'university',
    'legal-code.html': 'concepts',
    'legal-shield.html': 'shield',
    'campus.html': 'campus',
    'legal-index.html': 'index',
    'faq.html': 'help',
    'goals.html': 'goals',
    'methodology.html': 'methodology',
    'team.html': 'team',
    'project.html': 'project',
    'responsibility.html': 'responsibility',
    'accessibility.html': 'accessibility',
    'updates.html': 'updates',
    'study-review.html': 'studyReview',
    'legal-ai-kk.html': 'ai',
    'legal-ai-ru.html': 'ai',
    'legal-ai-en.html': 'ai',
    'support.html': 'support'
  };
  const labels = {
    kk: { home: 'Басты бет', cases: 'Кейстер', academy: 'Академия', university: 'Оқу бағыттары', concepts: 'Құқықтық ұғымдар', shield: 'Цифрлық қауіпсіздік', campus: 'Қауіпсіз кампус', index: 'Ресми құқықтық ресурстар', help: 'Көмек', goals: 'Мақсаттар', methodology: 'Әдістеме', team: 'Команда', project: 'Жоба туралы', responsibility: 'Жауапты пайдалану', accessibility: 'Қолжетімділік туралы', updates: 'Жаңартулар', studyReview: 'Кейстерді қайталау', support: 'Қолдау орталығы', ai: 'LEGAL AI', trail: 'Навигациялық жол' },
    ru: { home: 'Главная', cases: 'Кейсы', academy: 'Академия права', university: 'Учебные направления', concepts: 'Правовые понятия', shield: 'Цифровая безопасность', campus: 'Безопасный кампус', index: 'Официальные правовые ресурсы', help: 'Помощь', goals: 'Цели', methodology: 'Методика', team: 'Команда', project: 'О проекте', responsibility: 'Ответственное использование', accessibility: 'Информация о доступности', updates: 'Обновления', studyReview: 'Повторение кейсов', support: 'Центр поддержки', ai: 'LEGAL AI', trail: 'Навигационная цепочка' },
    en: { home: 'Home', cases: 'Cases', academy: 'Academy', university: 'Learning paths', concepts: 'Legal concepts', shield: 'Digital safety', campus: 'Safer campus', index: 'Official legal resources', help: 'Help', goals: 'Goals', methodology: 'Methodology', team: 'Team', project: 'About', responsibility: 'Responsible use', accessibility: 'Accessibility information', updates: 'Updates', studyReview: 'Case review', support: 'Support center', ai: 'LEGAL AI', trail: 'Breadcrumb' }
  };

  const file = window.location.pathname.split('/').pop() || 'index.html';
  const currentKey = routes[file];
  const main = document.querySelector('main');
  if (!currentKey || !main) return;

  const nav = document.createElement('nav');
  nav.className = 'lc-breadcrumbs';
  nav.setAttribute('aria-label', labels[document.documentElement.lang.slice(0, 2)]?.trail || labels.kk.trail);
  const list = document.createElement('ol');
  nav.append(list);

  function render() {
    const locale = labels[document.documentElement.lang.slice(0, 2)] ? document.documentElement.lang.slice(0, 2) : 'kk';
    const words = labels[locale];
    nav.setAttribute('aria-label', words.trail);
    list.replaceChildren();

    const homeItem = document.createElement('li');
    const homeLink = document.createElement('a');
    homeLink.href = 'index.html';
    homeLink.textContent = words.home;
    homeItem.append(homeLink);
    list.append(homeItem);

    const currentItem = document.createElement('li');
    const current = document.createElement('span');
    current.setAttribute('aria-current', 'page');
    current.textContent = words[currentKey];
    currentItem.append(current);
    list.append(currentItem);
  }

  render();
  main.before(nav);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
