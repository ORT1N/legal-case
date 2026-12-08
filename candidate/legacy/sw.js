/* Offline shell for the public learning experience. Auth/admin are always network-only. */
'use strict';

const CACHE_NAME = 'legal-case-learning-shell-v180';
const SHELL = [
  './', './index.html', './en.html', './cases.html', './goals.html', './methodology.html', './accessibility.html', './responsibility.html', './responsibility.css?v=1', './responsibility.js?v=1',
  './faq.html', './team.html', './project.html', './updates.html', './updates.css?v=updates-1', './updates.js?v=updates-16', './legal-code.html',
  './legal-shield.html', './legal-shield.css?v=legal-shield-3', './legal-shield.js?v=legal-shield-3', './legal-shield-core.mjs', './legal-shield-drills.mjs?v=assessment-1',
  './legal-index.html', './legal-index.css?v=legal-index-2', './legal-index.js?v=legal-index-3', './legal-index-core.mjs', './legal-index-assessment.mjs',
  './legal-ai-kk.html', './legal-ai-ru.html', './legal-ai-en.html', './legal-ai.css?v=secure-ai-4', './legal-ai-client.js?v=secure-ai-6', './academy-preview.html', './university.html', './university.css?v=1', './university.js?v=1', './university-core.mjs', './arena.html', './arena.css?v=2', './arena-v3.js', './arena-v4.js', './arena-core.mjs',
  './campus.html', './campus.css?v=campus-1', './campus.js?v=campus-1', './campus-core.mjs',
  './favicon.svg', './logo.png', './legal-icons.js?v=icons-2', './style.css?v=v1-design-3', './legal-help.css?v=2', './legal-help.js?v=3', './visual.css?v=global-redesign-14', './trainer-responsive.css?v=1', './mobile-navigation.js?v=2', './site-footer.css?v=1', './site-footer.js?v=7', './home-question.css?v=1', './home-question-core.mjs', './home-question-of-day.mjs?v=1',
  './ed-home.css?v=home-25-redesign-1', './home-recommendation-core.js?v=1', './home-feedback.mjs?v=1', './global-design.css?v=phase13', './typography-fonts.css?v=local-fonts-1', './fonts/inter-cyrillic-ext.woff2', './fonts/inter-cyrillic.woff2', './fonts/inter-latin-ext.woff2', './fonts/inter-latin.woff2', './fonts/notoserif-cyrillic-ext.woff2', './fonts/notoserif-cyrillic.woff2', './fonts/notoserif-latin-ext.woff2', './fonts/notoserif-latin.woff2', './card-system.css?v=card-system-2', './breadcrumbs.css?v=breadcrumbs-1', './legal-help-data.js?v=1', './app.js?v=global-redesign-40-casepro-clear-isolation&modal-a11y=1',
  './case-publication-client.js?v=1', './case-publication-core.mjs', './admin-case-draft-core.mjs',
  './cases.js?v=5.2.4', './case-translations.en.js?v=25', './case-language-filter.js?v=1', './case-explorer-metadata.js?v=2', './glossary.js?v=6.0', './visual.js?v=design-system-16',
  './design-controls.js?v=5', './navigation-preferences.js?v=2', './navigation-preferences-core.mjs', './site-search.js?v=7', './ed-home.js?v=global-redesign-6', './home-cloud-session.js?v=2',
  './home-layout-controls.mjs?v=12', './home-layout-core.mjs', './recent-pages-core.mjs', './breadcrumbs-v2.js?v=1', './breadcrumbs-v4.js',
  './academy-preview-v1.1.15.css?v=v1.1.15', './academy-preview-v1.5.3.mjs?v=v1.5.4', './academy-lesson-guide.mjs', './academy-local-progress-core.mjs', './academy-active-exam-core.mjs', './academy-answer-sync-core.mjs', './vendor/supabase-js-2.120.0.js',
  './cloud-config.js?v=production-1', './local-learning-export.mjs?v=1', './local-learning-import.mjs?v=4', './academy-cloud-progress-core.mjs', './academy-cloud-progress.mjs?v=v1.2.0',
  './legal-code.css', './legal-code.js?v=v7-legal-code-4', './study-review.html', './study-review.css?v=1', './study-review-page.mjs?v=1', './study-review-core.mjs', './study-review-profile.mjs', './pwa.js?v=3'
];
const NETWORK_ONLY = /(?:^|\/)(?:admin|cloud-auth|support)(?:\.html)?$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith('legal-case-learning-shell-') && key !== CACHE_NAME)
      .map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const relativePath = url.pathname.slice(new URL(self.registration.scope).pathname.length);
  if (NETWORK_ONLY.test(relativePath)) return;

  const isShellAsset = SHELL.some((path) => {
    const shellUrl = new URL(path, self.registration.scope);
    return shellUrl.pathname === url.pathname;
  });
  if (!isShellAsset) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => {
      if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
      return response;
    }).catch(async () => (await caches.match(request, { ignoreSearch: true })) || caches.match('./index.html')));
    return;
  }

  event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {
    if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
    return response;
  })));
});
