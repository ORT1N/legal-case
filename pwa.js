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

  const installLabel = () => document.documentElement.lang === 'en'
    ? 'Install app'
    : document.documentElement.lang === 'ru' ? 'Установить приложение' : 'Қолданбаны орнату';
  const installButton = document.createElement('button');
  installButton.type = 'button';
  installButton.className = 'btn btn-outline btn-sm lc-install-button';
  installButton.textContent = installLabel();
  installButton.hidden = true;
  const actions = document.querySelector('.header-actions');
  const burger = actions && actions.querySelector('.burger');
  if (burger) burger.before(installButton);
  else if (actions) actions.append(installButton);
  else header?.querySelector('.header-inner')?.append(installButton);

  let installPrompt;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });
  installButton.addEventListener('click', async () => {
    if (!installPrompt) return;
    const prompt = installPrompt;
    installPrompt = null;
    await prompt.prompt();
    await prompt.userChoice;
    installButton.hidden = true;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    installButton.hidden = true;
  });

  const updateStatus = () => {
    installButton.textContent = installLabel();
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
