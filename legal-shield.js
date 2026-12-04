import { getSafetyProgress, normalizeScenario } from './legal-shield-core.mjs';

(() => {
  'use strict';
  const root = document.documentElement;
  const labels = {
    kk: {
      pageTitle: 'LEGAL SHIELD · Цифрлық қауіпсіздік', navShield: 'Цифрлық қауіпсіздік', navLabel: 'Негізгі навигация', langLabel: 'Тіл', skip: 'Негізгі мазмұнға өту',
      kicker: 'LEGAL SHIELD · ЦИФРЛЫҚ ҚАУІПСІЗДІК', title: 'Цифрлық қауіпсіздігіңізді тексеріңіз', intro: 'Қысқа өзіндік тексеру және күмәнді жағдайдағы бастапқы қадамдар. ЖСН, құпиясөз, банк деректері немесе жеке оқиғаңызды бұл бетке енгізбеңіз.',
      learningNote: 'Оқу материалы. Бұл парақ өтініштерді қабылдамайды және жеке құқықтық не қаржылық кеңес бермейді.',
      checkTitle: 'Қауіпсіздік әдеттері', checkIntro: 'Қазір қолданатын шараларды белгілеңіз. Белгілер тек осы ашық бетте сақталады.',
      check1: 'Сайтты немесе қолданбаны хабарламадағы сілтемеден емес, өзім ашамын.', check2: 'Құпиясөзді, SMS/бір реттік кодты, CVV-ді немесе ЭЦҚ кілтін ешкімге айтпаймын.',
      check3: 'Әр қызметке бөлек құпиясөз қолданамын және қолжетімді жерде көп факторлы қорғанысты қосамын.', check4: 'Қолданбаларды ресми дүкеннен жаңартып, құрылғыны бөгде адамдардан қорғаймын.',
      progressLabel: 'Белгіленген шаралар', progressStatus: '{done}/{total} шара орындалады ({percent}%).', reset: 'Белгілерді тазарту',
      actionTitle: 'Күмәнді жағдай болса', actionIntro: 'Өзіңізге сәйкес жағдайды таңдаңыз. Мұнда еркін мәтін енгізілмейді.', situationLabel: 'Жағдай',
      situationSuspicious: 'Күмәнді сілтеме немесе хабарлама алдым', situationShared: 'Кодты, карта деректерін немесе құпиясөзді айтып қойдым', situationAccess: 'Аккаунтыма кіре алмай қалдым немесе бөтен кіруді байқадым', stepsLabel: 'Бастапқы қадамдар',
      stepSuspicious1: 'Сілтемені ашпаңыз, файлды жүктемеңіз және жауап бермеңіз.', stepSuspicious2: 'Ұйыммен тек оның ресми қолданбасын немесе ресми сайтты өзіңіз ашып байланысыңыз.', stepSuspicious3: 'Хабарламаны пошта не әлеуметтік желідегі шағым құралымен белгілеңіз. Киберинцидент туралы KZ-CERT ресми арнасына хабарлауға болады.',
      stepShared1: 'Карта немесе банк деректері берілсе, банктің ресми қолданбасындағы не картадағы нөмірге дереу хабарласып, қолжетімді қорғау шараларын сұраңыз.', stepShared2: 'Құпиясөз берілсе, сол қызметтің ресми сайтына өзіңіз кіріп ауыстырыңыз; басқа жерде қайталанса, ол жақта да өзгертіңіз.', stepShared3: 'Бір реттік кодты, парольді не ЭЦҚ кілтін ешкімге әрі қарай жібермеңіз. Қажет болса, қызметтің ресми қолдауына және KZ-CERT-ке хабарласыңыз.',
      stepAccess1: 'Аккаунтты қалпына келтіруді тек қызметтің ресми сайты немесе қолданбасы арқылы бастаңыз.', stepAccess2: 'Құпиясөзді жаңартып, белсенді сессияларды аяқтаңыз; мүмкін болса көп факторлы қорғанысты қосыңыз.', stepAccess3: 'Бөтен әрекет байқалса, қызметтің ресми қолдауына хабарласып, хабарламалар мен уақытты өзіңізде сақтап қойыңыз.',
      sourcesTitle: 'Ресми ақпарат және хабарлау', sourcesIntro: 'Сыртқы ресми сайттар ашылады. Ол сайттарға қандай мәлімет беруді өзіңіз шешесіз; LEGAL CASE дерек жібермейді.',
      sourceProsecutor: 'ҚР Бас прокуратурасының цифрлық қауіпсіздік ескертуі', sourceCert: 'KZ-CERT — компьютерлік инцидент туралы хабарлау', sourceCertContacts: 'KZ-CERT — ресми байланыс деректері',
      privacy: 'Бұл бет белгілер мен таңдаған жағдайды серверге жібермейді және браузерге сақтамайды. Бетті жапқанда таңдаулар өшеді.', complete: 'Жақсы: негізгі қорғаныс шараларын белгіледіңіз.', incomplete: 'Белгіленбеген шараларды қарап шығыңыз.', pageDescription: 'Қазақстандағы пайдаланушыларға арналған үш тілдегі цифрлық қауіпсіздік оқу парағы.'
    },
    ru: {
      pageTitle: 'LEGAL SHIELD · Цифровая безопасность', navShield: 'Цифровая безопасность', navLabel: 'Основная навигация', langLabel: 'Язык', skip: 'Перейти к содержимому',
      kicker: 'LEGAL SHIELD · ЦИФРОВАЯ БЕЗОПАСНОСТЬ', title: 'Проверьте свою цифровую безопасность', intro: 'Короткая самопроверка и первые шаги в подозрительной ситуации. Не вводите здесь ИИН, пароль, банковские данные или описание личного случая.',
      learningNote: 'Учебная информация. Эта страница не принимает обращения и не заменяет индивидуальную юридическую или финансовую консультацию.', checkTitle: 'Привычки цифровой безопасности', checkIntro: 'Отметьте меры, которые уже применяете. Отметки остаются только на открытой странице.',
      check1: 'Я открываю сайт или приложение самостоятельно, а не по ссылке из сообщения.', check2: 'Я никому не сообщаю пароль, SMS/одноразовый код, CVV или ключ ЭЦП.', check3: 'Использую отдельные пароли для разных сервисов и включаю многофакторную защиту, где она доступна.', check4: 'Обновляю приложения из официальных магазинов и защищаю устройство от постороннего доступа.',
      progressLabel: 'Отмеченные меры', progressStatus: 'Отмечено {done} из {total} мер ({percent}%).', reset: 'Снять все отметки', actionTitle: 'Если возникла подозрительная ситуация', actionIntro: 'Выберите подходящий вариант. Свободный текст здесь не вводится.', situationLabel: 'Ситуация',
      situationSuspicious: 'Получил подозрительную ссылку или сообщение', situationShared: 'Сообщил код, данные карты или пароль', situationAccess: 'Потерял доступ к аккаунту или заметил чужой вход', stepsLabel: 'Первые шаги',
      stepSuspicious1: 'Не открывайте ссылку, не скачивайте файл и не отвечайте на сообщение.', stepSuspicious2: 'Свяжитесь с организацией через её официальное приложение или сайт, открыв его самостоятельно.', stepSuspicious3: 'Пожалуйтесь на сообщение через инструменты почты или социальной сети. О компьютерном инциденте можно сообщить по официальному каналу KZ-CERT.',
      stepShared1: 'Если раскрыли данные карты или банка, сразу позвоните по номеру из официального приложения банка или на карте и уточните доступные меры защиты.', stepShared2: 'Если сообщили пароль, самостоятельно откройте официальный сайт сервиса и смените его; смените также пароль в других сервисах, где он повторялся.', stepShared3: 'Больше никому не пересылайте одноразовые коды, пароли или ключ ЭЦП. При необходимости обратитесь в официальную поддержку сервиса и KZ-CERT.',
      stepAccess1: 'Начните восстановление аккаунта только через официальный сайт или приложение сервиса.', stepAccess2: 'Обновите пароль, завершите активные сеансы и включите многофакторную защиту, если она доступна.', stepAccess3: 'Если заметили чужие действия, обратитесь в официальную поддержку сервиса. Сохраните сообщения и время событий у себя.',
      sourcesTitle: 'Официальные сведения и сообщение об инциденте', sourcesIntro: 'Откроются внешние официальные сайты. Вы сами решаете, какие сведения сообщать им; LEGAL CASE ничего не отправляет.',
      sourceProsecutor: 'Предупреждение Генеральной прокуратуры РК о цифровой безопасности', sourceCert: 'KZ-CERT — сообщить о компьютерном инциденте', sourceCertContacts: 'KZ-CERT — официальные контакты',
      privacy: 'Страница не отправляет выбранные меры или ситуацию на сервер и не сохраняет их в браузере. После закрытия страницы отметки исчезнут.', complete: 'Хорошо: основные меры защиты отмечены.', incomplete: 'Просмотрите меры, которые пока не отмечены.', pageDescription: 'Трёхъязычная памятка по цифровой безопасности для пользователей в Казахстане.'
    },
    en: {
      pageTitle: 'LEGAL SHIELD · Digital safety', navShield: 'Digital safety', navLabel: 'Primary navigation', langLabel: 'Language', skip: 'Skip to main content', kicker: 'LEGAL SHIELD · DIGITAL SAFETY', title: 'Check your digital safety habits',
      intro: 'A short self-check and first steps for suspicious situations. Do not enter an IIN, password, bank details, or a description of a personal incident here.', learningNote: 'Educational information. This page does not accept reports and is not individual legal or financial advice.',
      checkTitle: 'Safety habits', checkIntro: 'Select the measures you already use. Selections stay only on this open page.', check1: 'I open a website or app myself instead of following a link in a message.', check2: 'I do not share passwords, SMS or one-time codes, CVV, or digital-signature keys.',
      check3: 'I use separate passwords for different services and enable multifactor protection where available.', check4: 'I update apps through official stores and protect my device from unauthorized access.', progressLabel: 'Measures selected', progressStatus: '{done} of {total} measures selected ({percent}%).', reset: 'Clear selections',
      actionTitle: 'If something looks suspicious', actionIntro: 'Choose the situation that fits. There is no free-text field on this page.', situationLabel: 'Situation', situationSuspicious: 'I received a suspicious link or message', situationShared: 'I shared a code, card details, or a password', situationAccess: 'I lost access to an account or noticed an unfamiliar sign-in', stepsLabel: 'First steps',
      stepSuspicious1: 'Do not open the link, download a file, or reply to the message.', stepSuspicious2: 'Contact the organization through its official app or website, opened by you directly.', stepSuspicious3: 'Use the email or social platform’s reporting tools. You can report a cyber incident through an official KZ-CERT channel.',
      stepShared1: 'If you shared card or bank details, contact your bank immediately using the number in its official app or on your card and ask what protective steps are available.', stepShared2: 'If you shared a password, open the service’s official website yourself and change it; also change it anywhere else you reused it.', stepShared3: 'Do not share one-time codes, passwords, or digital-signature keys further. If needed, contact the service through its official support and KZ-CERT.',
      stepAccess1: 'Start account recovery only through the service’s official website or app.', stepAccess2: 'Change your password, end active sessions, and enable multifactor protection if available.', stepAccess3: 'If you notice activity you did not perform, contact the service’s official support. Keep messages and event times for your own records.',
      sourcesTitle: 'Official information and reporting', sourcesIntro: 'These links open official external websites. You decide what information to share there; LEGAL CASE sends nothing.', sourceProsecutor: 'Digital safety notice from the Prosecutor General’s Office of Kazakhstan', sourceCert: 'KZ-CERT — report a computer incident', sourceCertContacts: 'KZ-CERT — official contact details',
      privacy: 'This page does not send your selections or chosen situation to a server or save them in your browser. Selections disappear when you close the page.', complete: 'Good: you selected the core safety measures.', incomplete: 'Review the measures that are not selected yet.', pageDescription: 'A three-language digital safety guide for people in Kazakhstan.'
    }
  };
  const scenarios = {
    'suspicious-message': ['stepSuspicious1', 'stepSuspicious2', 'stepSuspicious3'],
    'shared-data': ['stepShared1', 'stepShared2', 'stepShared3'],
    'account-access': ['stepAccess1', 'stepAccess2', 'stepAccess3']
  };
  const checks = [...document.querySelectorAll('.shield-check-input')];
  const t = key => labels[root.lang] && labels[root.lang][key] || labels.ru[key];
  const format = (value, replacements) => Object.entries(replacements).reduce((out, [key, part]) => out.replaceAll(`{${key}}`, String(part)), value);

  function renderScenario() {
    const select = document.getElementById('shieldSituation');
    const key = normalizeScenario(select.value);
    select.value = key;
    const steps = document.getElementById('shieldSteps');
    steps.replaceChildren();
    const fragment = document.createDocumentFragment();
    for (const stepKey of scenarios[key]) {
      const item = document.createElement('li');
      item.textContent = t(stepKey);
      fragment.append(item);
    }
    steps.append(fragment);
  }

  function renderProgress() {
    const progress = getSafetyProgress(checks.map(input => input.checked), checks.length);
    const bar = document.getElementById('shieldProgress');
    bar.value = progress.completed;
    bar.max = progress.total;
    const message = progress.completed === progress.total ? t('complete') : t('incomplete');
    document.getElementById('shieldProgressStatus').textContent = `${format(t('progressStatus'), { done: progress.completed, total: progress.total, percent: progress.percentage })} ${message}`;
  }

  function render() {
    const language = labels[root.lang] ? root.lang : 'ru';
    document.title = labels[language].pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', labels[language].pageDescription);
    document.querySelectorAll('[data-shield-copy]').forEach(element => {
      const value = labels[language][element.dataset.shieldCopy];
      if (typeof value === 'string') element.textContent = value;
    });
    document.querySelectorAll('[data-shield-aria]').forEach(element => {
      const value = labels[language][element.dataset.shieldAria];
      if (typeof value === 'string') element.setAttribute('aria-label', value);
    });
    renderScenario();
    renderProgress();
  }

  checks.forEach(input => input.addEventListener('change', renderProgress));
  document.getElementById('shieldSituation').addEventListener('change', renderScenario);
  document.getElementById('shieldReset').addEventListener('click', () => {
    checks.forEach(input => { input.checked = false; });
    renderProgress();
    checks[0]?.focus();
  });
  document.querySelectorAll('.lang-btn[data-lang]').forEach(button => button.addEventListener('click', () => {
    root.lang = button.dataset.lang;
    render();
  }));
  new MutationObserver(render).observe(root, { attributes: true, attributeFilter: ['lang'] });
  render();
})();
