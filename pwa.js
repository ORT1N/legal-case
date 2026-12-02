(() => {
  'use strict';
  if (!('serviceWorker' in navigator) || location.protocol !== 'https:') return;

  if (navigator.serviceWorker.controller) {
    let refreshed = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshed) return;
      refreshed = true;
      window.location.reload();
    });
  }

  const status = document.createElement('p');
  status.className = 'lc-network-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const header = document.querySelector('.header');
  if (header) header.after(status);
  else document.body.prepend(status);

  const updateStatus = () => {
    const language = document.documentElement.lang;
    status.textContent = navigator.onLine ? '' : language === 'en'
      ? 'Offline mode: cached learning materials are available. Account and admin sign-in need a connection.'
      : language === 'kk'
        ? 'Офлайн режимі: сақталған оқу материалдары қолжетімді. Аккаунт пен әкімшіге кіру үшін интернет қажет.'
        : 'Офлайн-режим: сохранённые учебные материалы доступны. Для входа в аккаунт и админ-панель нужен интернет.';
    status.hidden = navigator.onLine;
  };

  updateStatus();
  window.addEventListener('online', updateStatus);
  window.addEventListener('offline', updateStatus);
  new MutationObserver(updateStatus).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Offline support is optional; the online learning experience remains available.
    });
  }, { once: true });
})();
