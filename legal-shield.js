import { getSafetyProgress, normalizeScenario } from './legal-shield-core.mjs';
import { evaluateLegalShieldAssessment, evaluateLegalShieldDrill, getLegalShieldDrill, LEGAL_SHIELD_DRILL_IDS } from './legal-shield-drills.mjs?v=assessment-1';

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
  const drillUi = {
    kk: { title: 'Қауіпсіздік жағдайларын жаттықтыру', intro: 'Оқу жағдайын таңдап, жауабыңызды белгілеңіз. Ешқандай жеке мәлімет енгізбеңіз.', selectLabel: 'Тақырып', checkAnswer: 'Жауапты тексеру', chooseAnswer: 'Жалғастыру үшін бір жауапты таңдаңыз.', correct: 'Дұрыс таңдау.', retry: 'Бұл қауіпсіз қадам емес.', nextHabit: 'Келесіде мына қауіпсіздік әдетіне назар аударыңыз:', nextScenario: 'Келесіде басқа жағдайды байқап көріңіз.', review: 'Дұрыс қадамды қарап, осы жағдайды қайта орындаңыз.' },
    ru: { title: 'Тренажёр цифровой безопасности', intro: 'Выберите учебную ситуацию и отметьте ответ. Не вводите личные данные.', selectLabel: 'Тема', checkAnswer: 'Проверить ответ', chooseAnswer: 'Выберите один ответ, чтобы продолжить.', correct: 'Верный выбор.', retry: 'Этот вариант небезопасен.', nextHabit: 'В следующей практике уделите внимание этой привычке безопасности:', nextScenario: 'Для следующей практики выберите другую ситуацию.', review: 'Изучите безопасный шаг и попробуйте эту ситуацию ещё раз.' },
    en: { title: 'Digital safety practice', intro: 'Choose a learning scenario and select an answer. Do not enter personal data.', selectLabel: 'Topic', checkAnswer: 'Check answer', chooseAnswer: 'Select one answer to continue.', correct: 'Good choice.', retry: 'This option is not safe.', nextHabit: 'In your next practice, focus on this safety habit:', nextScenario: 'Choose another situation for your next practice.', review: 'Review the safer step and try this scenario again.' }
  };
  const assessmentUi = {
    kk: { title:'Қорытынды өзіндік тексеру', intro:'Сегіз оқу жағдайының әрқайсысына жауап беріңіз. Нәтиже осы бетте ғана есептеледі және ресми емтихан емес.', submit:'Нәтижені есептеу', incomplete:'Алдымен барлық 8 жағдайға жауап беріңіз.', score:'Нәтиже: {correct}/{total} ({percent}%).', perfect:'Керемет нәтиже. Қауіпсіздік әдеттерін қолданып, ресми дереккөздерді тексеруді жалғастырыңыз.', gaps:'Қайталауға ұсынылатын тақырыптар:', adviceLabel:'Қайталауға арналған пайдалы кеңестер', none:'Барлық жағдайға жауап берілді. Нәтиже серверге жіберілмейді және бет жабылғанда өшеді.' },
    ru: { title:'Итоговая самопроверка', intro:'Ответьте на все восемь учебных ситуаций. Результат считается только на этой странице и не является официальным экзаменом.', submit:'Подсчитать результат', incomplete:'Сначала ответьте на все 8 ситуаций.', score:'Результат: {correct}/{total} ({percent}%).', perfect:'Отличный результат. Продолжайте применять привычки безопасности и сверяться с официальными источниками.', gaps:'Темы, которые стоит повторить:', adviceLabel:'Полезные рекомендации по темам', none:'Все ситуации отвечены. Результат не отправляется на сервер и исчезнет после закрытия страницы.' },
    en: { title:'Digital safety self-assessment', intro:'Answer all eight learning scenarios. Your result is calculated on this page only and is not an official exam.', submit:'Calculate result', incomplete:'Answer all 8 scenarios first.', score:'Result: {correct}/{total} ({percent}%).', perfect:'Great result. Keep using safe habits and checking official sources.', gaps:'Topics to review:', adviceLabel:'Helpful topic recommendations', none:'All scenarios are answered. The result is not sent to a server and disappears when you close this page.' }
  };
  const scenarios = {
    'suspicious-message': ['stepSuspicious1', 'stepSuspicious2', 'stepSuspicious3'],
    'shared-data': ['stepShared1', 'stepShared2', 'stepShared3'],
    'account-access': ['stepAccess1', 'stepAccess2', 'stepAccess3']
  };
  const checks = [...document.querySelectorAll('.shield-check-input')];
  const drillSelect = document.getElementById('shieldDrillSelect');
  let drillAnswer = null;
  let drillSubmitted = false;
  let assessmentSubmitted = false;
  const assessmentAnswers = Object.create(null);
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

  function showDrillResult(language) {
    if (!drillSubmitted || drillAnswer === null) return;
    const result = evaluateLegalShieldDrill(drillSelect.value, drillAnswer, language);
    if (!result) return;
    const words = drillUi[language] || drillUi.ru;
    const feedback = document.getElementById('shieldDrillFeedback');
    feedback.classList.add('shield-drill-result');
    feedback.textContent = `${result.correct ? words.correct : words.retry} ${result.feedback}`;
    const nextHabit = checks.find(input => !input.checked)?.closest('label')?.querySelector('span')?.textContent;
    const recommendation = document.getElementById('shieldDrillRecommendation');
    recommendation.textContent = nextHabit ? `${words.nextHabit} ${nextHabit}` : result.correct ? words.nextScenario : words.review;
  }

  function renderDrill(language) {
    const words = drillUi[language] || drillUi.ru;
    document.querySelectorAll('[data-shield-drill-copy]').forEach(element => {
      const value = words[element.dataset.shieldDrillCopy];
      if (typeof value === 'string') element.textContent = value;
    });
    for (const option of drillSelect.options) {
      const drill = getLegalShieldDrill(option.value, language);
      option.textContent = drill ? drill.title : option.value;
    }
    const drill = getLegalShieldDrill(drillSelect.value, language);
    const root = document.getElementById('shieldDrillQuestion');
    root.replaceChildren();
    if (!drill) return;
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'shield-drill-question';
    fieldset.setAttribute('aria-describedby', 'shieldDrillPrompt');
    const legend = document.createElement('legend');
    legend.textContent = drill.title;
    const question = document.createElement('p');
    question.id = 'shieldDrillPrompt';
    question.textContent = drill.question;
    fieldset.append(legend, question);
    drill.options.forEach((answer, index) => {
      const label = document.createElement('label');
      label.className = 'shield-drill-answer';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'shieldDrillAnswer';
      input.value = String(index);
      input.checked = drillAnswer === index;
      input.addEventListener('change', () => {
        drillAnswer = index;
        drillSubmitted = false;
        document.getElementById('shieldDrillFeedback').textContent = '';
        document.getElementById('shieldDrillRecommendation').textContent = '';
      });
      const copy = document.createElement('span');
      copy.textContent = answer;
      label.append(input, copy);
      fieldset.append(label);
    });
    root.append(fieldset);
    showDrillResult(language);
  }

  function renderAssessment(language) {
    const words = assessmentUi[language] || assessmentUi.ru;
    const form = document.getElementById('shieldAssessmentForm');
    const groups = document.getElementById('shieldAssessmentQuestions');
    groups.replaceChildren();
    for (const id of LEGAL_SHIELD_DRILL_IDS) {
      const drill = getLegalShieldDrill(id, language);
      const fieldset = document.createElement('fieldset');
      fieldset.id = `shieldAssessmentGroup-${id}`;
      fieldset.className = 'shield-assessment-question';
      fieldset.setAttribute('aria-describedby', `shieldAssessmentPrompt-${id}`);
      const legend = document.createElement('legend');
      legend.textContent = drill.title;
      const prompt = document.createElement('p');
      prompt.id = `shieldAssessmentPrompt-${id}`;
      prompt.textContent = drill.question;
      fieldset.append(legend, prompt);
      drill.options.forEach((answer, index) => {
        const label = document.createElement('label');
        label.className = 'shield-drill-answer';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `shieldAssessment-${id}`;
        input.value = String(index);
        input.checked = assessmentAnswers[id] === index;
        input.addEventListener('change', () => {
          assessmentAnswers[id] = index;
          assessmentSubmitted = false;
          document.getElementById('shieldAssessmentResult').textContent = '';
          document.getElementById('shieldAssessmentAdvice').replaceChildren();
        });
        const copy = document.createElement('span');
        copy.textContent = answer;
        label.append(input, copy);
        fieldset.append(label);
      });
      groups.append(fieldset);
    }
    document.getElementById('shieldAssessmentTitle').textContent = words.title;
    document.getElementById('shieldAssessmentIntro').textContent = words.intro;
    document.getElementById('shieldAssessmentSubmit').textContent = words.submit;
    document.getElementById('shieldAssessmentAdvice').setAttribute('aria-label', words.adviceLabel);
    if (assessmentSubmitted) showAssessmentResult(language);
  }

  function showAssessmentResult(language) {
    if (!assessmentSubmitted) return;
    const words = assessmentUi[language] || assessmentUi.ru;
    const result = evaluateLegalShieldAssessment(assessmentAnswers, language);
    const status = document.getElementById('shieldAssessmentResult');
    const advice = document.getElementById('shieldAssessmentAdvice');
    advice.replaceChildren();
    if (!result.complete) {
      status.textContent = words.incomplete;
      return;
    }
    status.textContent = `${format(words.score, { correct:result.correct, total:result.total, percent:result.percentage })} ${words.none}`;
    const fragment = document.createDocumentFragment();
    if (result.missed.length === 0) {
      const item = document.createElement('li');
      item.textContent = words.perfect;
      fragment.append(item);
    } else {
      const heading = document.createElement('li');
      heading.textContent = words.gaps;
      fragment.append(heading);
      for (const missed of result.missed) {
        const item = document.createElement('li');
        item.textContent = `${missed.title}: ${missed.feedback}`;
        fragment.append(item);
      }
    }
    advice.append(fragment);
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
    renderDrill(language);
    renderAssessment(language);
    renderProgress();
  }

  checks.forEach(input => input.addEventListener('change', () => {
    renderProgress();
    showDrillResult(labels[root.lang] ? root.lang : 'ru');
  }));
  document.getElementById('shieldSituation').addEventListener('change', renderScenario);
  drillSelect.addEventListener('change', () => {
    drillAnswer = null;
    drillSubmitted = false;
    document.getElementById('shieldDrillFeedback').textContent = '';
    document.getElementById('shieldDrillRecommendation').textContent = '';
    renderDrill(labels[root.lang] ? root.lang : 'ru');
  });
  document.getElementById('shieldDrillForm').addEventListener('submit', event => {
    event.preventDefault();
    if (drillAnswer === null) {
      document.getElementById('shieldDrillFeedback').textContent = drillUi[labels[root.lang] ? root.lang : 'ru'].chooseAnswer;
      return;
    }
    drillSubmitted = true;
    showDrillResult(labels[root.lang] ? root.lang : 'ru');
  });
  document.getElementById('shieldAssessmentForm').addEventListener('submit', event => {
    event.preventDefault();
    assessmentSubmitted = true;
    showAssessmentResult(labels[root.lang] ? root.lang : 'ru');
    if (!evaluateLegalShieldAssessment(assessmentAnswers, labels[root.lang] ? root.lang : 'ru').complete) {
    const missing = LEGAL_SHIELD_DRILL_IDS.find(id => !Object.prototype.hasOwnProperty.call(assessmentAnswers, id));
      if (missing) document.querySelector(`#shieldAssessmentGroup-${missing} input`)?.focus();
    }
  });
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
