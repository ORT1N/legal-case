(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const translate = (kk, ru, en) => root.lang === 'en' ? en : root.lang === 'ru' ? ru : kk;

  const dialog = document.createElement('dialog');
  dialog.className = 'ed-account-dialog';
  const heading = document.createElement('h2');
  dialog.append(heading);

  const accountActions = [
    ['openLoginBtn', 'Кіру', 'Войти', 'Sign in'],
    ['openRegisterBtn', 'Тіркелу', 'Регистрация', 'Create account'],
    ['openProfileBtn', 'Жеке кабинет', 'Личный кабинет', 'My account'],
    ['logoutUserBtn', 'Шығу', 'Выйти', 'Sign out'],
  ].map(([id, kk, ru, en]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-outline';
    button.addEventListener('click', () => {
      dialog.close();
      $(id)?.click();
    });
    dialog.append(button);
    return { button, id, kk, ru, en };
  });

  const cloudAccount = document.createElement('a');
  cloudAccount.href = 'cloud-auth.html';
  cloudAccount.className = 'btn btn-outline';
  dialog.append(cloudAccount);

  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'btn btn-outline';
  closeButton.addEventListener('click', () => dialog.close());
  dialog.append(closeButton);
  document.body.append(dialog);

  const headerActions = document.querySelector('.header-actions');
  if (!headerActions) return;

  const accountButton = document.createElement('button');
  accountButton.type = 'button';
  accountButton.className = 'btn btn-gold ed-account';
  headerActions.prepend(accountButton);

  function syncAccountDialog() {
    const hasProfile = Boolean($('openProfileBtn'));
    const cloudAuthenticated = window.LEGAL_CASE_HOME_AUTHENTICATED === true;
    accountButton.textContent = hasProfile
      ? translate('Кабинет', 'Кабинет', 'Account')
      : cloudAuthenticated
        ? translate('Аккаунт', 'Аккаунт', 'Account')
        : translate('Войти', 'Войти', 'Sign in');
    heading.textContent = translate('Аккаунт', 'Аккаунт', 'Account');
    cloudAccount.textContent = cloudAuthenticated
      ? translate('Бұлттық аккаунтты басқару', 'Управление облачным аккаунтом', 'Manage cloud account')
      : translate('Бұлттық аккаунт', 'Облачный аккаунт', 'Cloud account');
    closeButton.textContent = translate('Жабу', 'Закрыть', 'Close');

    for (const action of accountActions) {
      const available = Boolean($(action.id));
      action.button.hidden = !available;
      action.button.style.display = available ? 'block' : 'none';
      action.button.textContent = translate(action.kk, action.ru, action.en);
    }
  }

  accountButton.addEventListener('click', () => {
    syncAccountDialog();
    dialog.showModal();
  });

  $('edProfile')?.addEventListener('click', () => {
    if ($('openProfileBtn')) $('openProfileBtn').click();
    else accountButton.click();
  });

  const userArea = $('userStatusArea');
  if (userArea) new MutationObserver(syncAccountDialog).observe(userArea, { childList: true, subtree: true });
  document.addEventListener('legal-case-home-auth-state', syncAccountDialog);

  const publishedCases = Array.isArray(window.INITIAL_CASES)
    ? window.INITIAL_CASES.filter((item) => item.status === 'published')
    : [];
  const caseOfTheDay = publishedCases.length
    ? publishedCases[Math.floor(Date.now() / 86400000) % publishedCases.length]
    : null;
  let selectedAnswer = null;

  function renderContinueLearning() {
    const link = $('homeContinueLink');
    const title = $('homeContinueTitle');
    const description = $('homeContinueDescription');
    if (!link || !title || !description) return;

    let lastCaseId = '';
    try { lastCaseId = sessionStorage.getItem('lc_last_opened_case_v1') || ''; } catch (_) {}
    const lastCase = /^[a-zA-Z0-9_-]{1,80}$/.test(lastCaseId)
      ? publishedCases.find((item) => item.id === lastCaseId)
      : null;
    const locale = root.lang === 'en' ? 'en' : root.lang === 'ru' ? 'ru' : 'kk';

    link.href = lastCase ? `cases.html?view=trainer&case=${encodeURIComponent(lastCase.id)}` : 'cases.html';
    const personalContinue = $('homePersonalContinue');
    if (personalContinue) personalContinue.href = link.href;
    title.textContent = lastCase
      ? translate('Соңғы ашылған кейс', 'Последний открытый кейс', 'Your recent practice')
      : translate('Кейстерді зерттеңіз', 'Выберите практический кейс', 'Explore practice cases');
    description.textContent = lastCase
      ? (locale === 'en'
        ? 'Open the last case you viewed. English translations are available for all 150 published cases.'
        : (lastCase.title[locale] || lastCase.title.ru || lastCase.title.kk))
      : translate('Өмірлік құқықтық жағдайларды талдауды бастаңыз.', 'Начните разбирать практические правовые ситуации.', 'Start with a practical legal scenario.');
    link.setAttribute('aria-label', `${title.textContent}. ${description.textContent}`);
  }

  function renderCaseOfTheDay() {
    const language = root.lang === 'en' ? 'en' : root.lang === 'ru' ? 'ru' : 'kk';
    for (const element of document.querySelectorAll('[data-home-kk]')) {
      element.textContent = translate(element.dataset.homeKk, element.dataset.homeRu, element.dataset.homeEn || element.dataset.homeRu);
      const localizedHref = element.dataset[`homeHref${language[0].toUpperCase()}${language.slice(1)}`];
      if (localizedHref) element.closest('a')?.setAttribute('href', localizedHref);
    }

    syncAccountDialog();
    renderContinueLearning();
    if (!caseOfTheDay || !$('edDailyTitle')) return;

    const englishTranslation = language === 'en'
      ? window.getLegalCaseEnglishTranslation?.(caseOfTheDay)
      : null;
    const content = language === 'en' ? englishTranslation : caseOfTheDay;
    if (!content || (language === 'en' && !window.hasCompleteLegalCaseEnglishTranslation?.(caseOfTheDay))) {
      $('edDailyTitle').textContent = 'English version unavailable';
      $('edDailyDesc').textContent = 'Open the case library to browse available English translations.';
      $('edDailyOptions').replaceChildren();
      $('edDailyFeedback').textContent = '';
      return;
    }
    const localized = (field) => language === 'en' ? content[field] : content[field][language];
    const options = language === 'en' ? content.options : content.options[language];
    $('edDailyTitle').textContent = localized('title');
    $('edDailyDesc').textContent = localized('desc');
    $('edDailyOptions').replaceChildren();

    options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option;
      button.disabled = selectedAnswer !== null;
      if (selectedAnswer !== null && (index === selectedAnswer || index === caseOfTheDay.correct)) {
        button.dataset.result = index === caseOfTheDay.correct ? 'correct' : 'wrong';
      }
      button.addEventListener('click', () => {
        selectedAnswer = index;
        renderCaseOfTheDay();
      });
      $('edDailyOptions').append(button);
    });

    $('edDailyFeedback').textContent = selectedAnswer === null
      ? ''
      : (selectedAnswer === caseOfTheDay.correct
        ? translate('Дұрыс! ', 'Верно! ', 'Correct! ')
        : translate('Қате. ', 'Неверно. ', 'Incorrect. ')) + localized('explanation');
  }

  new MutationObserver(renderCaseOfTheDay).observe(root, { attributes: true, attributeFilter: ['lang'] });
  renderCaseOfTheDay();
})();
