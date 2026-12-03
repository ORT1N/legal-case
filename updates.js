(() => {
  'use strict';

  const copy = {
    kk: {
      skip: 'Мазмұнға өту', brand: 'Құқықтық тренажер', language: 'Тіл', navLabel: 'Негізгі навигация',
      home: 'Басты бет', cases: 'Кейстер', academy: 'Академия', legal: 'Құқықтық ұғымдар', updates: 'Жаңартулар',
      signIn: 'Кіру', notice: 'Бұл — сайт интерфейсінің жаңартулары. Заңнама өзгерістері туралы хабарлама емес.',
      eyebrow: 'LEGAL CASE · САЙТ ЖАҢАРТУЛАРЫ', title: 'Сайт жаңартулары', intro: 'Сайтқа енгізілген соңғы өзгерістер. Бұл бөлім заңнама жаңалықтарын жарияламайды.',
      list: 'Жаңартулар тізімі', homeLink: 'Басты бетке оралу', region: 'Қазақстан Республикасы', project: 'Жоба туралы', help: 'Көмек', description: 'LEGAL CASE сайтындағы соңғы өзгерістер. Заңнама жаңалықтары емес.', brandLabel: 'LEGAL CASE — басты бет',
      entries: [        ['Сайт жаңартулары туралы хабарлама', 'Баптауларда осы құрылғыда жаңа сайт нұсқасы жарияланғанын көрсететін белгі пайда болды. Ол осы жаңарту тарихына апарады. Бұл — сайт интерфейсінің өзгерісі, заңнама жаңалықтары емес.'],
        ['Ағылшын тіліндегі басты бет және құқықтық ұғымдар сөздігі', 'Ағылшын тіліндегі басты бетте күн кейсі толық аудармасымен көрсетіледі. Legal Code сөздігінде 20 ұғымның ағылшын тіліндегі оқу анықтамалары қосылды.'],
        ['Кейстер толық ағылшын тілінде: авторлық құқық және өкілдің өкілеттігі', 'Толық ағылшын мәтіні бар жарияланған кейстер саны 150/150-ге жетті. Барлық жалпы сценарийлерде нақты бап пен қолданыстағы ережелерді бөлек тексеру қажеттігі көрсетілген.'],
        ['Ағылшын тіліндегі кейстер: азаматтық істердегі дәлелдер және трансшекаралық шарттар', 'Толық ағылшын мәтіні тағы 12 кейске қосылды: барлығы 138/150. Дәлелдемелер мен трансшекаралық шарттар туралы жалпы сценарийлерде қолданылатын рәсім мен құқықты анықтау қажеттігі көрсетілген.'],
        ['Ағылшын тіліндегі кейстер: экологиялық оқиғалар және салық хабарламалары', 'Толық ағылшын мәтіні тағы 12 кейске қосылды: барлығы 126/150. Қоршаған орта қауіпсіздігі мен салық рәсімдері туралы жалпы сценарийлерде актуалды ережелерді тексеру қажеттігі көрсетілген.'],
        ['Ағылшын тіліндегі кейстер: баланың мүдделері және жер учаскесінің шекаралары', 'Толық ағылшын мәтіні тағы 12 кейске қосылды: барлығы 114/150. Балалар мен жер даулары бойынша жағдайлар жалпы оқу материалы болып қалады; қолданылатын нормалар мен ерекшеліктерді тексеру қажет.'],
        ['Ағылшын тіліндегі кейстер: теңдік және рим құқығы ұғымдары', 'Толық ағылшын мәтіні тағы 12 кейске қосылды: барлығы 102/150. Рим құқығы кейстері тарихи оқу материалы екенін және қазіргі Қазақстан құқығы емес екенін ашық көрсетеді.'],
        ['Ағылшын тіліндегі кейстер: әкімшілік шешімдер және кінәсіздік презумпциясы', 'Ағылшын тіліндегі толық мәтін тағы 12 кейске қосылды: барлығы 90/150. Бұл жалпы оқу сценарийлері нақты бап көрсетпейді; қолданыстағы заң мен ерекшеліктерді тексеру қажет.'],

        ['Ағылшын тіліндегі кейстер: дербес деректер және онлайн мәмілелер', 'Толық ағылшын мәтіні бар кейстер 66-дан 78-ге дейін көбейді. Жалпы оқу сценарийлерінде нақты бап көрсетілмеген; қолданылатын заң мен ерекшеліктерді бөлек тексеру керек.'],
        ['Ағылшын тіліндегі кейстер: тауар және қызмет', 'Толық ағылшын мәтіні бар кейстер 54-тен 66-ға дейін көбейді. Жалпы оқу сценарийлеріне нақты бап немесе Әділет сілтемесі қосылған жоқ; қолданылатын заң нормалары мен ерекшеліктерін бөлек тексеру қажет.'],
        ['Ағылшын тіліндегі тағы 12 оқу кейсі', 'Толық ағылшын мәтіні бар оқу кейстері 30-дан 42-ге дейін көбейді. Бұл жалпы оқу сценарийлері нақты бапқа сілтеме жасамайды; қолданыстағы заң мен ерекшеліктерді тексеру қажет.'],
        ['Ағылшын тіліндегі 14 жаңа кейс', 'Ағылшын тіліндегі толық мәтіні бар кейстер саны 16-дан 30-ға өсті. Заңға қатысты кейстерде Әділет сілтемелері мен сараптамалық тексеру туралы ескертпелер бар.'],
        ['Бұрын сақталған кейстерді жаңарту', 'Сақталған кіріктірілген кейстер енді мәтіні ресми алдыңғы нұсқамен дәл сәйкес келсе ғана түзетілген нұсқаға көшеді. Қолданушының жеке мәтіні мен оқу прогресі сақталады.'],
        ['1414 кодына қатысты кейс', 'lc-6 кейсінде SMS-кодты сұраудың өзі автоматты түрде қылмыс болып саналмайтыны нақтыланды. Қауіпсіз әрекет пен нақты ниет пен әрекеттерге тәуелді құқықтық баға бөлек көрсетілді; ағылшынша толық нұсқа қосылды.'],
        ['Жоба туралы', 'Басты бетке жоба сипаттамасы, ТЗ-да көрсетілген сайт әзірлеушісі және жоба бетіне сілтеме қосылды.'],
        ['Таңдаулы кейстер', 'Басты бет енді осы браузерде сақталған жарияланған кейстердің үшеуіне дейін көрсетеді.'],
        ['Оқуды жалғастыру', 'Басты беттегі карточка осы қойындыда соңғы ашылған жарияланған кейске қайтарады.'],
        ['Навигациялық жол', 'Кейстер каталогы, академия, құқықтық ұғымдар және басқа мазмұн беттеріне тілге сай навигация қосылды.']
      ]
    },
    ru: {
      skip: 'Перейти к содержимому', brand: 'Правовой тренажёр', language: 'Язык', navLabel: 'Основная навигация',
      home: 'Главная', cases: 'Кейсы', academy: 'Академия права', legal: 'Правовые понятия', updates: 'Обновления',
      signIn: 'Войти', notice: 'Здесь перечислены обновления сайта. Это не уведомления об изменениях законодательства.',
      eyebrow: 'LEGAL CASE · ОБНОВЛЕНИЯ САЙТА', title: 'История обновлений', intro: 'Последние изменения сайта. Этот раздел не публикует новости об изменениях законодательства.',
      list: 'Список обновлений', homeLink: 'Вернуться на главную', region: 'Республика Казахстан', project: 'О проекте', help: 'Помощь', description: 'Последние изменения сайта LEGAL CASE. Не новости законодательства.', brandLabel: 'LEGAL CASE — главная',
      entries: [        ['Уведомление о новой версии сайта', 'В настройках появился значок новой версии сайта на этом устройстве со ссылкой на историю обновлений. Это изменение интерфейса сайта, а не новость об изменении законодательства.'],
        ['Английская главная и словарь правовых понятий', 'На английской главной теперь отображается кейс дня с проверенным переводом. В словаре Legal Code появились учебные определения на английском для всех 20 терминов.'],
        ['Все кейсы на английском: авторское право и полномочия представителя', 'Полный английский текст теперь есть у всех опубликованных кейсов — 150 из 150. В общих сценариях указано, что конкретные нормы и исключения нужно проверять отдельно.'],
        ['Кейсы на английском: доказательства в гражданском споре и трансграничные договоры', 'Полный английский текст добавлен ещё для 12 кейсов: теперь он есть у 138 из 150. Общие сценарии напоминают проверять применимые правила доказывания, право и компетентный форум.'],
        ['Кейсы на английском: экологические инциденты и налоговые уведомления', 'Полный английский текст добавлен ещё для 12 кейсов: теперь он есть у 126 из 150. Общие сценарии об экологической безопасности и налоговых процедурах напоминают проверять действующие правила.'],
        ['Кейсы на английском: интересы ребёнка и границы участков', 'Полный английский текст добавлен ещё для 12 кейсов: теперь он есть у 114 из 150. Сценарии о детях и земельных границах остаются общими учебными материалами; применимые нормы и исключения нужно проверить.'],
        ['Кейсы на английском: равенство и понятия римского права', 'Полный английский текст добавлен ещё для 12 кейсов: теперь он есть у 102 из 150. Для кейсов по римскому праву указано, что это исторический учебный материал, а не современное право Казахстана.'],
        ['Кейсы на английском: административные решения и презумпция невиновности', 'Полный английский текст добавлен ещё для 12 кейсов: теперь он есть у 90 из 150. В этих общих учебных сценариях не указана конкретная статья; применимое право и исключения нужно проверить.'],

        ['Кейсы на английском: персональные данные и электронные сделки', 'Число кейсов с полным английским текстом выросло с 66 до 78. Общие учебные сценарии не содержат конкретной статьи закона; применимые нормы и исключения нужно проверять отдельно.'],
        ['Ещё 12 кейсов на английском: товары и услуги', 'Число кейсов с полным английским текстом выросло с 54 до 66. Общие учебные сценарии не привязаны к конкретной статье или ссылке «Әділет»; применимое право и исключения нужно проверять отдельно.'],
        ['Ещё 12 учебных кейсов на английском', 'Полный английский текст появился ещё у 12 учебных кейсов; теперь таких кейсов 42 из 150. Это общие сценарии без ссылки на конкретную статью — применимое право и исключения нужно уточнять.'],
        ['Ещё 14 кейсов на английском', 'Число кейсов с полным английским текстом выросло с 16 до 30. Для кейсов о законодательстве приведены ссылки на «Әділет» и оговорки о необходимости экспертной сверки.'],
        ['Обновление сохранённых кейсов', 'Сохранённые встроенные кейсы обновляются только при точном совпадении со старой официальной редакцией. Пользовательский текст и учебный прогресс сохраняются.'],
        ['Кейс о коде 1414', 'В кейсе lc-6 уточнено, что сама просьба назвать SMS-код автоматически не означает состав преступления. Безопасные действия отделены от квалификации, зависящей от умысла и конкретных действий; добавлен полный английский перевод.'],
        ['О проекте', 'На главной появились описание проекта, указанное в ТЗ имя разработчика сайта и ссылка на страницу проекта.'],
        ['Избранные кейсы', 'Главная показывает до трёх опубликованных кейсов, сохранённых в закладках этого браузера.'],
        ['Продолжить обучение', 'Карточка на главной возвращает к последнему открытому опубликованному кейсу в текущей вкладке.'],
        ['Навигационная цепочка', 'На каталоге кейсов, в академии, правовых понятиях и других страницах появилась навигация на выбранном языке.']
      ]
    },
    en: {
      skip: 'Skip to main content', brand: 'Learn law through practice', language: 'Language', navLabel: 'Main navigation',
      home: 'Home', cases: 'Cases', academy: 'Legal Academy', legal: 'Legal concepts', updates: 'Updates',
      signIn: 'Sign in', notice: 'These are website interface updates. They are not notices about changes to the law.',
      eyebrow: 'LEGAL CASE · SITE UPDATES', title: 'Update history', intro: 'Recent changes to the website. This page does not report legal changes.',
      list: 'Update list', homeLink: 'Back to home', region: 'Republic of Kazakhstan', project: 'About the project', help: 'Help', description: 'Recent LEGAL CASE website updates. Not legal news.', brandLabel: 'LEGAL CASE home',
      entries: [        ['Notice about a new site release', 'Settings now mark a new website release on this device and link to the update history. This describes a site interface change, not a change in the law.'],
        ['English homepage and Legal Code glossary', 'The English homepage now shows a daily case with its verified translation. The Legal Code glossary now includes educational English definitions for all 20 terms.'],
        ['English catalog complete: copyright and representative authority', 'Complete English text is now available for all 150 published cases. General scenarios flag that specific legal provisions and exceptions must be verified separately.'],
        ['English cases: civil evidence and cross-border contracts', 'Complete English text is now available for 12 more cases, bringing coverage to 138 of 150. General scenarios remind learners to verify applicable evidence rules, governing law, and forum.'],
        ['English cases: environmental incidents and tax notices', 'Complete English text is now available for 12 more cases, bringing coverage to 126 of 150. General environmental safety and tax procedure scenarios remind learners to verify current rules.'],
        ['English cases: children’s interests and land boundaries', 'Complete English text is now available for 12 more cases, bringing coverage to 114 of 150. The child-related and land-boundary scenarios remain general learning materials; verify applicable law and exceptions.'],
        ['English cases: equality and Roman law concepts', 'Complete English text is now available for 12 more cases, bringing coverage to 102 of 150. Roman law cases are clearly marked as historical learning material, not current Kazakhstan law.'],
        ['English cases: administrative decisions and presumption of innocence', 'Complete English text is now available for 12 more cases, bringing coverage to 90 of 150. These general learning scenarios do not identify a specific statutory article; verify applicable law and exceptions.'],

        ['English cases: personal data and online transactions', 'The English catalog now provides complete text for 78 cases, up from 66. These general learning scenarios do not identify a specific statutory article; verify applicable law and exceptions separately.'],
        ['12 more cases in English: products and services', 'Complete English text is now available for 12 more cases, bringing the total from 54 to 66. These general practice scenarios do not cite a specific article or Adilet provision; check applicable law and exceptions separately.'],
        ['12 more practice cases in English', 'Complete English text is now available for 12 additional practice cases, bringing the total to 42 of 150. These general scenarios do not cite a specific statutory article; verify the applicable law and exceptions.'],
        ['14 more cases in English', 'The number of cases with complete English text has increased from 16 to 30. Statutory cases link to Adilet and retain a note that expert review is needed.'],
        ['Refresh for saved case copies', 'Saved built-in cases now pick up verified corrections when their text exactly matches an earlier official version. Custom case text and learner progress remain unchanged.'],
        ['The 1414 code case', 'Case lc-6 now distinguishes a suspicious request for an SMS code from a legal finding of attempted fraud: classification depends on intent and specific conduct. It gives safe response steps and links to the law and official guidance. A complete English translation is available.'],
        ['About the project', 'The homepage now includes a project summary, the developer credit specified in the brief, and a link to the project page.'],
        ['Saved cases', 'The homepage now shows up to three published cases saved in this browser.'],
        ['Continue learning', 'The homepage card returns to the last published case opened in the current tab.'],
        ['Breadcrumb navigation', 'Localized navigation trails are now available on the case catalog, Academy, legal concepts, and other content pages.']
      ]
    }
  };

  const queryLanguage = new URLSearchParams(location.search).get('lang');
  let language = ['kk', 'ru', 'en'].includes(queryLanguage) ? queryLanguage : 'kk';
  if (!queryLanguage) {
    try {
      const saved = localStorage.getItem('lc_lang');
      if (['kk', 'ru', 'en'].includes(saved)) language = saved;
    } catch { /* The page remains available with its default language. */ }
  }
  try { localStorage.setItem('lc_lang', language); } catch { /* Language still works for this page. */ }

  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const updates = $('updatesList');

  function render() {
    const text = copy[language];
    root.lang = language;
    document.title = `LEGAL CASE · ${text.title}`;
    document.querySelector('meta[name="description"]').content = text.description;
    $('skipLink').textContent = text.skip;
    document.querySelector('.brand').href = language === 'en' ? 'en.html' : `index.html?lang=${language}`;
    document.querySelector('.brand').setAttribute('aria-label', text.brandLabel);
    $('brandSubtitle').textContent = text.brand;
    $('mainNav').setAttribute('aria-label', text.navLabel);
    $('updatesNotice').textContent = text.notice;
    $('updatesEyebrow').textContent = text.eyebrow;
    $('updatesTitle').textContent = text.title;
    $('updatesIntro').textContent = text.intro;
    updates.setAttribute('aria-label', text.list);
    $('updatesHomeLink').textContent = text.homeLink;
    $('updatesHomeLink').href = language === 'en' ? 'en.html' : `index.html?lang=${language}`;
    $('footerRegion').textContent = text.region;
    $('footerProject').textContent = text.project;
    $('footerHelp').textContent = text.help;
    $('mainNav').querySelector('[data-copy="navHome"]').textContent = text.home;
    $('mainNav').querySelector('[data-copy="navHome"]').href = language === 'en' ? 'en.html' : `index.html?lang=${language}`;
    $('mainNav').querySelector('[data-copy="navCases"]').textContent = text.cases;
    $('mainNav').querySelector('[data-copy="navAcademy"]').textContent = text.academy;
    $('mainNav').querySelector('[data-copy="navLegal"]').textContent = text.legal;
    $('mainNav').querySelector('[data-copy="navUpdates"]').textContent = text.updates;
    $('mainNav').querySelector('[data-copy="navUpdates"]').href = `updates.html?lang=${language}`;
    document.querySelector('.lang-switch').setAttribute('aria-label', text.language);
    $('burgerBtn').setAttribute('aria-label', text.navLabel);
    document.querySelector('.updates-signin').textContent = text.signIn;
    for (const link of document.querySelectorAll('.lang-switch a')) {
      const selected = link.lang === language;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }

    updates.replaceChildren(...text.entries.map(([title, description]) => {
      const item = document.createElement('li');
      item.className = 'lc-update-card lc-card';
      item.dataset.lcCardKind = 'update';
      const time = document.createElement('time');
      time.dateTime = '2026-12-03';
      time.textContent = language === 'en' ? 'December 3, 2026' : language === 'ru' ? '3 декабря 2026' : '2026 жылғы 3 желтоқсан';
      const heading = document.createElement('h2');
      heading.textContent = title;
      const summary = document.createElement('p');
      summary.textContent = description;
      item.append(time, heading, summary);
      return item;
    }));
  }

  render();
})();
