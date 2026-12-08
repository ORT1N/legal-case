/* LEGAL CASE original inline SVG icon set; no third-party icon assets or fonts. */
(() => {
  'use strict';

  const paths = Object.freeze({
    all: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    labor: 'M3 7h18v14H3z M8 7V3h8v4 M3 12h18',
    civil: 'M12 3v18 M5 21h14 M3 7h18 M6 7l-4 8h8z M18 7l-4 8h8z',
    consumer: 'M3 3h2l3 12h11l2-9H6 M9 20h1 M18 20h1',
    digital: 'M3 4h18v13H3z M8 21h8 M12 17v4',
    admin: 'M2 8l10-5 10 5 M4 10h16 M6 10v9 M12 10v9 M18 10v9 M3 21h18',
    criminal: 'M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z',
    constitutional: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h6',
    roman: 'M3 7l9-4 9 4 M5 10h14 M7 10v8 M17 10v8 M3 21h18',
    family: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M2 20v-2a5 5 0 0 1 10 0v2 M12 18a5 5 0 0 1 10 0v2',
    land: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16',
    environment: 'M20 4C10 4 4 7 4 14a6 6 0 0 0 6 6c7 0 10-6 10-16Z M3 21c3-5 7-8 13-11',
    tax: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',
    procedure: 'M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7 M9 16h5',
    international: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M2 12h20 M12 2a15 15 0 0 1 0 20 M12 2a15 15 0 0 0 0 20',
    ip: 'M12 3a6 6 0 0 0-3 11v3h6v-3a6 6 0 0 0-3-11Z M9 21h6 M10 17h4',
    business: 'M3 8h18v13H3z M8 8V4h8v4 M3 13h18 M10 13v2h4v-2',
    home: 'M3 11l9-8 9 8 M5 10v11h14V10',
    help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M9 8a3 3 0 1 1 4 3c-1 1-1 2-1 3 M12 18h.01',
    team: 'M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21v-3a6 6 0 0 1 12 0v3 M16 4a4 4 0 0 1 0 8 M17 15a5 5 0 0 1 5 5',
    academy: 'M2 9l10-5 10 5-10 5L2 9z M6 11v5c4 3 8 3 12 0v-5 M22 9v7',
    ai: 'M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2.1 2.1 M16.3 16.3l2.1 2.1 M18.4 5.6l-2.1 2.1 M7.7 16.3l-2.1 2.1 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    shield: 'M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M9 12l2 2 4-4',
    book: 'M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z M7 20V7a3 3 0 0 1 3-3 M8 9h8 M8 13h8',
    search: 'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15z M16 16l5 5',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0',
    settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.8 1.8 0 0 0-1.9.3l-.1.1h-3.4l-.1-.2a1.8 1.8 0 0 0-1.5-1.1l-.2 0-2.9-1.7.1-.2a1.8 1.8 0 0 0-.3-1.9l-.1-.1v-3.4l.2-.1a1.8 1.8 0 0 0 1.1-1.5l0-.2 1.7-2.9.2.1a1.8 1.8 0 0 0 1.9-.3l.1-.1h3.4l.1.2a1.8 1.8 0 0 0 1.5 1.1l.2 0 2.9 1.7-.1.2a1.8 1.8 0 0 0 .3 1.9l.1.1v3.4z',
    notification: 'M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',
    check: 'M5 12l4 4L19 6',
    close: 'M6 6l12 12 M18 6L6 18',
    'arrow-right': 'M4 12h15 M13 5l7 7-7 7',
    lock: 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',
    calendar: 'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16',
    certificate: 'M5 3h14v13H5z M9 16l-1 5 4-2 4 2-1-5 M8 8h8 M8 11h5',
    trophy: 'M8 4h8v5a4 4 0 0 1-8 0z M12 13v5 M8 21h8 M8 6H4v2a4 4 0 0 0 4 4 M16 6h4v2a4 4 0 0 1-4 4',
    campus: 'M3 9l9-5 9 5 M5 10v9 M9 10v9 M15 10v9 M19 10v9 M3 20h18 M12 4v16',
    university: 'M2 9l10-6 10 6 M4 10h16 M6 10v9 M12 10v9 M18 10v9 M3 21h18',
    index: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h6',
    responsibility: 'M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M12 8v5 M12 16h.01',
    privacy: 'M12 3l8 4v5c0 5-8 9-8 9s-8-4-8-9V7z M9 12l2 2 4-4',
    support: 'M4 13v-2a8 8 0 0 1 16 0v2 M4 13h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2z M20 13h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2z M17 20a5 5 0 0 1-5 2',
    accessibility: 'M12 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z M4 8h16 M12 8v5 M8 21l4-8 4 8 M7 8l1 5 M17 8l-1 5',
    scale: 'M12 3v18 M5 6h14 M4 6l-3 7h6z M20 6l-3 7h6z M5 21h14',
    sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2 M12 20v2 M4.93 4.93l1.42 1.42 M17.65 17.65l1.42 1.42 M2 12h2 M20 12h2 M4.93 19.07l1.42-1.42 M17.65 6.35l1.42-1.42',
    moon: 'M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z'
  });

  const navigationRoutes = Object.freeze({
    'index.html':'home', 'en.html':'home', 'goals.html':'constitutional', 'methodology.html':'roman',
    'cases.html':'all', 'faq.html':'help', 'team.html':'team', 'project.html':'team',
    'academy-preview.html':'academy', 'university.html':'university', 'legal-code.html':'book',
    'arena.html':'trophy', 'campus.html':'campus', 'legal-ai-kk.html':'ai', 'legal-ai-ru.html':'ai',
    'legal-ai-en.html':'ai', 'legal-shield.html':'shield', 'legal-index.html':'index',
    'responsibility.html':'responsibility', 'updates.html':'calendar', 'study-review.html':'book', 'support.html':'support',
    'accessibility.html':'accessibility', 'cloud-auth.html':'user', 'admin.html':'settings'
  });

  function navigationIconForHref(href, baseHref = 'https://legal-case.invalid/') {
    if (typeof href !== 'string' || !href.trim()) return null;
    try {
      const route = new URL(href, baseHref).pathname.split('/').pop().toLowerCase();
      const icon = navigationRoutes[route];
      return icon && Object.prototype.hasOwnProperty.call(paths, icon) ? icon : null;
    } catch {
      return null;
    }
  }

  const sizes = new Set([16, 20, 24, 32]);

  function createIcon(name, options = {}) {
    const path = paths[name] || paths.help;
    const size = sizes.has(options.size) ? options.size : 24;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.7');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('focusable', 'false');
    if (options.className) svg.setAttribute('class', options.className);

    if (typeof options.label === 'string' && options.label.trim()) {
      const title = document.createElementNS(svg.namespaceURI, 'title');
      title.textContent = options.label.trim();
      svg.append(title);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', options.label.trim());
    } else {
      svg.setAttribute('aria-hidden', 'true');
    }

    const shape = document.createElementNS(svg.namespaceURI, 'path');
    shape.setAttribute('d', path);
    svg.append(shape);
    return svg;
  }

  window.LEGAL_CASE_ICONS = Object.freeze({
    names: Object.freeze(Object.keys(paths)),
    createIcon,
    navigationIconForHref,
    has: (name) => Object.prototype.hasOwnProperty.call(paths, name)
  });
})();
