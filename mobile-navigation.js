(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  if (!body || document.querySelector('.lc-mobile-nav')) return;

  const routes = [
    { href: 'index.html', key: 'home', icon: 'M3 11 12 3l9 8M5 10v11h14V10M9 21v-7h6v7' },
    { href: 'cases.html', key: 'cases', icon: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5' },
    { href: 'academy-preview.html', key: 'academy', icon: 'M3 5h18v14H3zM7 9h10M7 13h7M7 16h5' },
    { href: 'legal-code.html', key: 'legal', icon: 'M12 3v18M5 21h14M3 7h18M6 7l-4 8h8zM18 7l-4 8h8z' }
  ];
  const labels = {
    kk: { nav: 'Негізгі навигация', home: 'Басты', cases: 'Кейстер', academy: 'Академия', legal: 'Құқық' },
    ru: { nav: 'Основная навигация', home: 'Главная', cases: 'Кейсы', academy: 'Академия', legal: 'Право' },
    en: { nav: 'Main navigation', home: 'Home', cases: 'Cases', academy: 'Academy', legal: 'Legal' }
  };
  const nav = document.createElement('nav');
  nav.className = 'lc-mobile-nav';
  nav.id = 'lcMobileNav';
  nav.setAttribute('aria-label', labels[root.lang] ? labels[root.lang].nav : labels.kk.nav);

  const links = routes.map((route) => {
    const link = document.createElement('a');
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '1.7');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');
    const path = document.createElementNS(icon.namespaceURI, 'path');
    path.setAttribute('d', route.icon);
    icon.append(path);
    link.append(icon);
    nav.append(link);
    return { link, route };
  });

  function currentRoute() {
    const file = location.pathname.split('/').pop() || 'index.html';
    if (file === 'en.html' || file === 'index.html') return 'home';
    if (file === 'cases.html') return 'cases';
    if (file === 'academy-preview.html') return 'academy';
    if (file === 'legal-code.html' || file.startsWith('legal-ai-')) return 'legal';
    return '';
  }

  function render() {
    const locale = labels[root.lang] ? root.lang : 'kk';
    const text = labels[locale];
    const active = currentRoute();
    nav.setAttribute('aria-label', text.nav);
    for (const { link, route } of links) {
      link.href = route.key === 'home'
        ? (locale === 'en' ? 'en.html' : `index.html?lang=${locale}`)
        : route.href;
      link.replaceChildren(link.firstElementChild, document.createTextNode(text[route.key]));
      if (route.key === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;
    const locale = labels[root.lang] ? root.lang : 'kk';
    try {
      localStorage.setItem('lc_lang', locale);
      if (link.href.includes('academy-preview.html')) localStorage.setItem('lc_academy_lang_v1', locale);
    } catch {}
  });

  body.append(nav);
  body.classList.add('has-mobile-bottom-nav');
  render();
  new MutationObserver(render).observe(root, { attributes: true, attributeFilter: ['lang'] });
})();
