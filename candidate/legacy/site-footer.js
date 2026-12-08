(() => {
  'use strict';

  const copy = {
    kk: {
      tagline: 'Заң. Білім. Әділет.', nav: 'Қосымша сілтемелер', home: 'Басты бет', cases: 'Кейстер', academy: 'Академия', university: 'Оқу бағыттары', arena: 'LEGAL ARENA',
      primaryNav: 'Негізгі навигация', skip: 'Негізгі мазмұнға өту', language: 'Тіл',
      legal: 'Құқықтық ұғымдар', shield: 'Цифрлық қауіпсіздік', index: 'Ресми құқықтық ресурстар', about: 'Жоба туралы', help: 'Көмек', updates: 'Жаңартулар', privacy: 'Дербес деректер туралы ескерту',
      accessibility: 'Қолжетімділік', region: 'Қазақстан Республикасы', version: 'Сайт нұсқасы', checking: 'Нұсқа тексерілуде…', unavailable: 'Нұсқаны анықтау мүмкін болмады',
      accessibilityTitle: 'Қолжетімділік туралы', accessibilityIntro: 'LEGAL CASE негізгі оқу әрекеттерін әртүрлі құрылғыларда және пернетақтамен орындауға қолайлы етуге бағытталған.',
      accessibilityFeatures: 'Қолжетімділік мүмкіндіктері', accessibilityItems: [
        'Мазмұн беттерінде қайталанатын навигацияны өткізіп, негізгі мазмұнға өту сілтемесі бар.',
        'Фокус күйі көрінеді; мәзірлер пернетақтамен ашылып, жабыла алады.',
        'Интерфейс қазақ, орыс және ағылшын тілдерін қолдайды.',
        'Қоғамдық беттер жүйенің азайтылған анимация баптауын ескереді; әкімші панелінде жергілікті анимация баптауы бар.'
      ], accessibilityLimits: 'Тексеру шектеулері', accessibilityLimitsText: 'Бұл бет WCAG сәйкестігін растамайды. Барлық беттерді экраннан оқитын құралдармен, физикалық құрылғыларда және толық WCAG тексерісімен тексеру әлі аяқталған жоқ.',
      accessibilityHelp: 'Қолдану туралы сұрақтарға жауап алу үшін Көмек бетін ашыңыз.'
    },
    ru: {
      tagline: 'Закон. Знания. Справедливость.', nav: 'Разделы сайта', home: 'Главная', cases: 'Кейсы', academy: 'Академия', university: 'Учебные направления', arena: 'LEGAL ARENA',
      primaryNav: 'Основная навигация', skip: 'Перейти к основному содержимому', language: 'Язык',
      legal: 'Правовые понятия', shield: 'Цифровая безопасность', index: 'Официальные правовые ресурсы', about: 'О проекте', help: 'Помощь', updates: 'Обновления', privacy: 'Уведомление о персональных данных',
      accessibility: 'Доступность', region: 'Республика Казахстан', version: 'Версия сайта', checking: 'Проверяем версию…', unavailable: 'Версию определить не удалось',
      accessibilityTitle: 'Доступность сайта', accessibilityIntro: 'LEGAL CASE стремится сделать основные учебные действия удобными на разных устройствах и при работе с клавиатуры.',
      accessibilityFeatures: 'Доступные функции', accessibilityItems: [
        'На страницах с содержимым есть ссылка для перехода к основному содержимому, минуя повторяющуюся навигацию.',
        'Состояние фокуса видно; меню можно открывать и закрывать с клавиатуры.',
        'Интерфейс поддерживает казахский, русский и английский языки.',
        'Публичные страницы учитывают системную настройку уменьшения анимации; в панели администратора есть отдельная локальная настройка.'
      ], accessibilityLimits: 'Ограничения проверки', accessibilityLimitsText: 'Эта страница не подтверждает соответствие WCAG. Проверка всех страниц со средствами чтения с экрана, на физических устройствах и полный аудит WCAG ещё не завершены.',
      accessibilityHelp: 'Вопросы об использовании сайта собраны на странице помощи.'
    },
    en: {
      tagline: 'Law. Knowledge. Justice.', nav: 'Site sections', home: 'Home', cases: 'Cases', academy: 'Academy', university: 'Learning paths', arena: 'LEGAL ARENA',
      primaryNav: 'Primary navigation', skip: 'Skip to main content', language: 'Language',
      legal: 'Legal concepts', shield: 'Digital safety', index: 'Official legal resources', about: 'About the project', help: 'Help', updates: 'Updates', privacy: 'Personal data notice',
      accessibility: 'Accessibility', region: 'Republic of Kazakhstan', version: 'Site version', checking: 'Checking version…', unavailable: 'Version could not be verified',
      accessibilityTitle: 'Accessibility', accessibilityIntro: 'LEGAL CASE aims to make core learning tasks usable across devices and with keyboard navigation.',
      accessibilityFeatures: 'Available features', accessibilityItems: [
        'Content pages provide a skip link to bypass repeated navigation and reach the main content.',
        'Keyboard focus is visible; menus can be opened and closed with the keyboard.',
        'The interface supports Kazakh, Russian, and English.',
        'Public pages respect the system reduced-motion preference; the admin panel has a separate device-local motion setting.'
      ], accessibilityLimits: 'Testing limits', accessibilityLimitsText: 'This page does not claim WCAG conformance. Screen-reader testing across all pages, physical-device testing, and a complete WCAG review are not yet finished.',
      accessibilityHelp: 'For questions about using the site, see the Help page.'
    }
  };

  function getLanguage() {
    const params = new URLSearchParams(location.search);
    const query = params.get('lang');
    if (['kk', 'ru', 'en'].includes(query)) return query;
    const pageLanguage = document.documentElement.lang.toLowerCase().slice(0, 2);
    if (pageLanguage === 'en') return 'en';
    try {
      const stored = localStorage.getItem('lc_lang');
      if (['kk', 'ru', 'en'].includes(stored)) return stored;
    } catch { /* Use the page language when local storage is unavailable. */ }
    return ['kk', 'ru', 'en'].includes(pageLanguage) ? pageLanguage : 'kk';
  }

  let language = getLanguage();
  const text = key => copy[language][key];
  const langHome = () => language === 'en' ? 'en.html' : `index.html?lang=${language}`;
  const privacyHref = () => `${langHome()}${language === 'en' ? '?' : '&'}openPrivacy=1`;
  const linkHref = path => `${path}${path.includes('?') ? '&' : '?'}lang=${language}`;

  function buildFooter() {
    let footer = document.querySelector('footer');
    if (!footer) {
      footer = document.createElement('footer');
      footer.className = 'footer';
      document.body.append(footer);
    }
    if (footer.querySelector('.lc-site-footer-inner')) return footer;

    const legacy = document.createElement('div');
    legacy.className = 'lc-site-footer-legacy';
    while (footer.firstChild) legacy.append(footer.firstChild);
    if (legacy.childNodes.length) footer.append(legacy);

    const inner = document.createElement('div');
    inner.className = 'lc-site-footer-inner';
    const brand = document.createElement('div');
    brand.className = 'lc-site-footer-brand';
    const brandLink = document.createElement('a');
    brandLink.href = langHome();
    brandLink.setAttribute('aria-label', `LEGAL CASE · ${text('home')}`);
    const logo = document.createElement('img');
    logo.src = 'logo.png';
    logo.alt = '';
    logo.width = 34;
    logo.height = 34;
    const wordmark = document.createElement('span');
    wordmark.textContent = 'LEGAL CASE';
    brandLink.append(logo, wordmark);
    const tagline = document.createElement('p');
    tagline.dataset.footerCopy = 'tagline';
    tagline.textContent = text('tagline');
    brand.append(brandLink, tagline);

    const nav = document.createElement('nav');
    nav.className = 'lc-site-footer-nav';
    nav.setAttribute('aria-label', text('nav'));
    const paths = [
      ['home', langHome()], ['cases', linkHref('cases.html')], ['academy', linkHref('academy-preview.html')], ['university', linkHref('university.html')], ['arena', linkHref('arena.html')],
      ['legal', linkHref('legal-code.html')], ['shield', linkHref('legal-shield.html')], ['index', linkHref('legal-index.html')], ['about', linkHref('project.html')], ['help', linkHref('faq.html')],
      ['updates', linkHref('updates.html')], ['accessibility', linkHref('accessibility.html')]
    ];
    for (const [key, href] of paths) {
      const anchor = document.createElement('a');
      anchor.href = href;
      anchor.dataset.footerCopy = key;
      anchor.textContent = text(key);
      nav.append(anchor);
    }
    const privacy = document.createElement('a');
    privacy.href = privacyHref();
    privacy.dataset.footerCopy = 'privacy';
    privacy.textContent = text('privacy');
    nav.append(privacy);

    const meta = document.createElement('div');
    meta.className = 'lc-site-footer-meta';
    const region = document.createElement('span');
    region.dataset.footerCopy = 'region';
    region.textContent = text('region');
    const version = document.createElement('span');
    version.className = 'lc-site-footer-version';
    version.dataset.footerCopy = 'versionChecking';
    version.textContent = `${text('version')}: ${text('checking')}`;
    const revision = document.createElement('a');
    revision.hidden = true;
    revision.target = '_blank';
    revision.rel = 'noopener noreferrer';
    revision.dataset.footerRevision = 'true';
    revision.setAttribute('aria-label', text('version'));
    meta.append(region, version, revision);
    inner.append(brand, nav, meta);
    footer.append(inner);
    fetch('./build-info.json', { cache: 'no-store', credentials: 'omit' }).then(async response => {
      if (!response.ok) throw new Error('release');
      const build = await response.json();
      const hash = typeof build.revision === 'string' && /^[a-f0-9]{40}$/i.test(build.revision) ? build.revision.toLowerCase() : '';
      if (!hash) throw new Error('revision');
      revision.href = `https://github.com/ORT1N/legal-case/commit/${hash}`;
      revision.dataset.revision = hash;
      revision.textContent = `${text('version')}: ${hash.slice(0, 12)}`;
      revision.setAttribute('aria-label', `${text('version')}: ${hash}`);
      revision.hidden = false;
      version.hidden = true;
    }).catch(() => {
      version.dataset.footerCopy = 'versionUnavailable';
      version.textContent = `${text('version')}: ${text('unavailable')}`;
    });
    return footer;
  }

  function renderAccessibilityPage() {
    const page = document.getElementById('accessibilityPage');
    if (!page) return;
    const values = copy[language];
    document.documentElement.lang = language;
    document.title = `LEGAL CASE · ${values.accessibilityTitle}`;
    document.getElementById('accessibilityTitle').textContent = values.accessibilityTitle;
    document.getElementById('accessibilityIntro').textContent = values.accessibilityIntro;
    document.getElementById('accessibilityFeatures').textContent = values.accessibilityFeatures;
    document.getElementById('accessibilityLimits').textContent = values.accessibilityLimits;
    document.getElementById('accessibilityLimitsText').textContent = values.accessibilityLimitsText;
    document.getElementById('accessibilityHelp').textContent = values.accessibilityHelp;
    document.getElementById('accessibilityHelp').href = `faq.html?lang=${language}`;
    document.getElementById('skipLink').textContent = values.skip;
    document.getElementById('accessibilityNav').setAttribute('aria-label', values.primaryNav);
    document.getElementById('accessibilityLanguage').setAttribute('aria-label', values.language);
    for (const [id, key, path] of [
      ['accessibilityHome', 'home', langHome()], ['accessibilityCases', 'cases', `cases.html?lang=${language}`],
      ['accessibilityHelpNav', 'help', `faq.html?lang=${language}`]
    ]) {
      const link = document.getElementById(id);
      link.textContent = values[key];
      link.href = path;
    }
    const list = document.getElementById('accessibilityFeatureList');
    list.replaceChildren(...values.accessibilityItems.map(item => {
      const node = document.createElement('li');
      node.textContent = item;
      return node;
    }));
    document.querySelectorAll('[data-accessibility-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.accessibilityLanguage === language));
    });
  }

  function setLanguage(next) {
    if (!['kk', 'ru', 'en'].includes(next)) return;
    language = next;
    try { localStorage.setItem('lc_lang', language); } catch { /* The page language still changes. */ }
    updateFooterLanguage();
    renderAccessibilityPage();
  }

  function updateFooterLanguage() {
    const inner = document.querySelector('.lc-site-footer-inner');
    if (!inner) return;
    const destinations = {
      home: langHome(), cases: linkHref('cases.html'), academy: linkHref('academy-preview.html'), university: linkHref('university.html'), arena: linkHref('arena.html'),
      legal: linkHref('legal-code.html'), shield: linkHref('legal-shield.html'), index: linkHref('legal-index.html'),
      about: linkHref('project.html'), help: linkHref('faq.html'), updates: linkHref('updates.html'),
      accessibility: linkHref('accessibility.html')
    };
    const nav = inner.querySelector('.lc-site-footer-nav');
    if (nav) nav.setAttribute('aria-label', text('nav'));
    inner.querySelectorAll('[data-footer-copy]').forEach(node => {
      const key = node.dataset.footerCopy;
      if (key === 'versionUnavailable') node.textContent = `${text('version')}: ${text('unavailable')}`;
      else node.textContent = text(key);
      if (Object.hasOwn(destinations, key)) node.href = destinations[key];
    });
    const brandLink = inner.querySelector('.lc-site-footer-brand a');
    if (brandLink) {
      brandLink.href = langHome();
      brandLink.setAttribute('aria-label', `LEGAL CASE · ${text('home')}`);
    }
    const privacyLink = inner.querySelector('[data-footer-copy="privacy"]');
    if (privacyLink) privacyLink.href = privacyHref();
    const revision = inner.querySelector('[data-footer-revision="true"]');
    if (revision?.dataset.revision) {
      revision.textContent = `${text('version')}: ${revision.dataset.revision.slice(0, 12)}`;
      revision.setAttribute('aria-label', `${text('version')}: ${revision.dataset.revision}`);
    }
  }

  buildFooter();
  updateFooterLanguage();
  renderAccessibilityPage();
  document.querySelectorAll('[data-accessibility-language]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.accessibilityLanguage));
  });
  new MutationObserver(() => {
    const next = document.documentElement.lang.toLowerCase().slice(0, 2);
    if (!['kk', 'ru', 'en'].includes(next) || next === language) return;
    language = next;
    updateFooterLanguage();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
