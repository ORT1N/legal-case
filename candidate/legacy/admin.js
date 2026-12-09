(() => {
  'use strict';

  const copy = {
    kk: {
      admin:'Әкімші панелі',home:'Басты бет',skip:'Негізгі мазмұнға өту',language:'Тіл',loginTitle:'Әкімшілік панельге кіру',loginIntro:'LEGAL CASE расталған аккаунтын пайдаланыңыз. Панельге кіру үшін аутентификатор қолданбасы қажет.',email:'Электрондық пошта',password:'Құпиясөз',login:'Кіру',securityNote:'Құпиясөз тек Supabase Auth жүйесіне жіберіледі және бұл бетте сақталмайды.',mfaTitle:'Кіруді растаңыз',mfaIntro:'Аутентификатор қолданбасындағы бір реттік кодты енгізіңіз.',enrollNotice:'OWNER рөлі үшін көп факторлы аутентификация қажет. LEGAL CASE жүйесін аутентификаторға қосып, кодпен растаңыз.',manualKey:'Қолмен орнату кілті',copyKey:'Кілтті көшіру',otpLabel:'Қолданбадағы код',verify:'Растау',cancel:'Шығу',deniedTitle:'Әкімші құқықтары белсенді емес',deniedIntro:'Аккаунтқа кірдіңіз, бірақ белсенді әкімші модульдері табылмады.',logout:'Шығу',loading:'Қорғалған сессия тексерілуде…',dashboardTitle:'Басқару орталығы',dashboardIntro:'Ағымдағы көп факторлы сессия мен құқықтар серверде тексерілді.',signedInAs:'Кірген аккаунт',secureSession:'Қорғалған сессия',mfaVerified:'MFA расталды',activeModules:'Белсенді модульдер',modulesTitle:'Әкімшілік модульдер',modulesIntro:'Тізім Supabase жүйесінен сессия мен өкілеттіктер тексерілгеннен кейін алынды.',refresh:'Тізімді жаңарту',moduleRoadmap:'Модуль панельдері тексерілген құқықтарға сай қолжетімді құралдарды ашады. Кейбір бөлімдер тек шолу үшін, ал черновиктер автоматты түрде жарияланбайды.',privatePanel:'Жабық әкімшілік аймақ',groupOverview:'Шолу',groupUsers:'Пайдаланушылар және қолжетімділік',groupEducation:'Білім және тәжірибе',groupLegal:'Құқықтық сервистер',groupContent:'Контент және дизайн',groupCommunication:'Байланыс',groupSecurity:'Қауіпсіздік',groupAnalytics:'Аналитика',groupInfra:'Инфрақұрылым',loadError:'Әкімші құқықтарын тексеру мүмкін болмады. Қосылымды тексеріп, қайта көріңіз.',noModules:'Бұл аккаунтта жарамды әкімші құқықтары жоқ.',authError:'Кіру сәтсіз аяқталды. Электрондық пошта мен құпиясөзді тексеріңіз.',mfaError:'Кодты растау мүмкін болмады. Жаңа кодты енгізіңіз.',enrollError:'Аутентификаторды орнату мүмкін болмады. Қайта жүктеп көріңіз.',copied:'Кілт көшірілді.',copyError:'Көшіру мүмкін болмады. Кілтті қолмен таңдаңыз.',signedOut:'Аккаунттан шықтыңыз.',expired:'Сессия аяқталды. Қайта кіріңіз.'
    },
    ru: {
      admin:'Администрирование',home:'На главную',skip:'Перейти к содержимому',language:'Язык',loginTitle:'Вход в административную панель',loginIntro:'Используйте подтверждённый аккаунт LEGAL CASE. Для входа потребуется приложение-аутентификатор.',email:'Электронная почта',password:'Пароль',login:'Войти',securityNote:'Пароль отправляется только в Supabase Auth и не сохраняется этой страницей.',mfaTitle:'Подтвердите вход',mfaIntro:'Введите одноразовый код из приложения-аутентификатора.',enrollNotice:'Для доступа OWNER требуется многофакторная авторизация. Добавьте LEGAL CASE в приложение-аутентификатор и подтвердите код.',manualKey:'Ключ для ручной настройки',copyKey:'Скопировать ключ',otpLabel:'Код из приложения',verify:'Подтвердить',cancel:'Выйти',deniedTitle:'Нет активных прав администратора',deniedIntro:'Аккаунт авторизован, но активные административные модули не найдены.',logout:'Выйти',loading:'Проверяем защищённую сессию…',dashboardTitle:'Центр управления',dashboardIntro:'Текущая многофакторная сессия и права проверены сервером.',signedInAs:'Вы вошли как',secureSession:'Защищённая сессия',mfaVerified:'MFA подтверждена',activeModules:'Активные модули',modulesTitle:'Административные модули',modulesIntro:'Список получен из Supabase после проверки сессии и полномочий.',refresh:'Обновить список',moduleRoadmap:'Панели модулей открывают инструменты в пределах проверенных прав. Некоторые разделы доступны только для просмотра, а черновики не публикуются автоматически.',privatePanel:'Закрытая административная зона',groupOverview:'Обзор',groupUsers:'Пользователи и доступ',groupEducation:'Образование и практика',groupLegal:'Правовые сервисы',groupContent:'Контент и оформление',groupCommunication:'Коммуникации',groupSecurity:'Безопасность',groupAnalytics:'Аналитика',groupInfra:'Инфраструктура',loadError:'Не удалось проверить права администратора. Проверьте соединение и повторите попытку.',noModules:'У этого аккаунта нет действующих прав администратора.',authError:'Не удалось войти. Проверьте почту и пароль.',mfaError:'Не удалось подтвердить код. Введите новый код.',enrollError:'Не удалось настроить приложение-аутентификатор. Обновите страницу и попробуйте снова.',copied:'Ключ скопирован.',copyError:'Не удалось скопировать. Выделите ключ вручную.',signedOut:'Вы вышли из аккаунта.',expired:'Сессия завершена. Войдите снова.'
    },
    en: {
      admin:'Administration',home:'Home',skip:'Skip to main content',language:'Language',loginTitle:'Sign in to the admin panel',loginIntro:'Use your confirmed LEGAL CASE account. An authenticator app is required for access.',email:'Email address',password:'Password',login:'Sign in',securityNote:'Your password is sent only to Supabase Auth and is not stored by this page.',mfaTitle:'Verify your sign-in',mfaIntro:'Enter the one-time code from your authenticator app.',enrollNotice:'OWNER access requires multi-factor authentication. Add LEGAL CASE to an authenticator app, then verify the code.',manualKey:'Manual setup key',copyKey:'Copy key',otpLabel:'Authenticator code',verify:'Verify',cancel:'Sign out',deniedTitle:'No active admin permissions',deniedIntro:'You are signed in, but no active admin modules were found for this account.',logout:'Sign out',loading:'Checking your secure session…',dashboardTitle:'Control center',dashboardIntro:'The server verified your current multi-factor session and permissions.',signedInAs:'Signed in as',secureSession:'Secure session',mfaVerified:'MFA verified',activeModules:'Active modules',modulesTitle:'Admin modules',modulesIntro:'This list came from Supabase after session and permission checks.',refresh:'Refresh modules',moduleRoadmap:'Module panels open tools allowed by verified permissions. Some sections are read-only, and drafts are not published automatically.',privatePanel:'Restricted administration area',groupOverview:'Overview',groupUsers:'Users and access',groupEducation:'Education and practice',groupLegal:'Legal services',groupContent:'Content and design',groupCommunication:'Communications',groupSecurity:'Security',groupAnalytics:'Analytics',groupInfra:'Infrastructure',loadError:'Could not verify admin permissions. Check your connection and try again.',noModules:'This account has no active admin permissions.',authError:'Sign-in failed. Check your email and password.',mfaError:'Could not verify the code. Enter a fresh code.',enrollError:'Could not set up the authenticator app. Refresh the page and try again.',copied:'Key copied.',copyError:'Could not copy the key. Select it manually.',signedOut:'You have signed out.',expired:'Your session ended. Sign in again.'
    }
  };
  Object.assign(copy.kk, { moduleRoadmap:'Модуль панельдері тексерілген құқықтарға сай қолжетімді құралдарды ашады. Кейбір бөлімдер тек шолу үшін, ал черновиктер автоматты түрде жарияланбайды.', translationTitle:'Аударма орталығы', translationDraftOnly:'Сақталған нұсқалар черновик болып қалады және жарияланған сайтты өзгертпейді.', translationClose:'Модульдерге оралу', translationKey:'Ресурс кілті', translationLocale:'Тіл', translationLoad:'Нұсқалар тарихын жүктеу', translationBody:'Черновик мәтіні', translationLimit:'4 000 таңбаға дейін', translationSave:'Жаңа нұсқаны сақтау', translationHistory:'Нұсқалар тарихы', translationEmpty:'Бұл кілт пен тіл үшін черновик жоқ.', translationLoaded:'Черновик тарихы жүктелді.', translationSaved:'Жаңа черновик нұсқасы сақталды.', translationConflict:'Нұсқаны басқа біреу өзгерткен. Қайта жүктеп, жаңартыңыз.', translationError:'Черновикті жүктеу не сақтау мүмкін болмады.', translationReloadConfirm:'Қайта жүктеу сақталмаған мәтінді алмастырады. Жалғастыру керек пе?', translationOpen:'Аудармаларды өңдеу' });
  Object.assign(copy.ru, { moduleRoadmap:'Панели модулей открывают инструменты в пределах проверенных прав. Некоторые разделы доступны только для просмотра, а черновики не публикуются автоматически.', translationTitle:'Центр переводов', translationDraftOnly:'Сохранённые версии остаются черновиками и не меняют опубликованный сайт.', translationClose:'К модулям', translationKey:'Ключ ресурса', translationLocale:'Язык', translationLoad:'Загрузить историю', translationBody:'Текст черновика', translationLimit:'До 4 000 символов', translationSave:'Сохранить новую версию', translationHistory:'История версий', translationEmpty:'Для этого ключа и языка черновиков пока нет.', translationLoaded:'История черновиков загружена.', translationSaved:'Новая версия черновика сохранена.', translationConflict:'Версия уже изменилась. Загрузите историю и повторите правку.', translationError:'Не удалось загрузить или сохранить черновик.', translationReloadConfirm:'Загрузка истории заменит несохранённый текст. Продолжить?', translationOpen:'Открыть переводы' });
  Object.assign(copy.en, { moduleRoadmap:'Module panels open tools allowed by verified permissions. Some sections are read-only, and drafts are not published automatically.', translationTitle:'Translation center', translationDraftOnly:'Saved revisions stay as drafts and do not change the published site.', translationClose:'Back to modules', translationKey:'Resource key', translationLocale:'Language', translationLoad:'Load revision history', translationBody:'Draft text', translationLimit:'Up to 4,000 characters', translationSave:'Save new revision', translationHistory:'Revision history', translationEmpty:'No draft exists for this key and language yet.', translationLoaded:'Draft history loaded.', translationSaved:'New draft revision saved.', translationConflict:'This draft changed elsewhere. Reload the history before saving.', translationError:'Could not load or save the draft.', translationReloadConfirm:'Reloading history will replace unsaved text. Continue?', translationOpen:'Open translations' });
  Object.assign(copy.kk, { auditTitle:'Әкімшілік әрекеттер журналы', auditIntro:'Тек қорғалған MFA сессиясы және Audit Center құқығы бар аккаунттар көре алады. Журнал аударма черновигінің нұсқасын тіркейді, мәтінін сақтамайды.', auditOpen:'Журналды ашу', auditClose:'Модульдерге оралу', auditRefresh:'Жаңарту', auditOlder:'Ескі жазбалар', auditLoading:'Журнал жүктелуде…', auditError:'Журналды жүктеу мүмкін болмады.', auditEmpty:'Әзірге журнал жазбалары жоқ.', auditTime:'Уақыты', auditActor:'Аккаунт ID', auditAction:'Әрекет', auditResource:'Ресурс', auditRevision:'Нұсқа', auditDraftSaved:'Аударма черновигінің нұсқасы сақталды' });
  Object.assign(copy.ru, { auditTitle:'Журнал действий администраторов', auditIntro:'Доступен только аккаунтам с защищённой MFA-сессией и правом Audit Center. Журнал фиксирует сохранение версии черновика перевода, но не хранит его текст.', auditOpen:'Открыть журнал', auditClose:'К модулям', auditRefresh:'Обновить', auditOlder:'Более старые записи', auditLoading:'Загружаем журнал…', auditError:'Не удалось загрузить журнал.', auditEmpty:'Записей пока нет.', auditTime:'Время', auditActor:'ID аккаунта', auditAction:'Действие', auditResource:'Ресурс', auditRevision:'Версия', auditDraftSaved:'Сохранена версия черновика перевода' });
  Object.assign(copy.en, { auditTitle:'Admin activity log', auditIntro:'Only accounts with a verified MFA session and Audit Center permission can view this log. It records translation draft revisions, not their text.', auditOpen:'Open audit log', auditClose:'Back to modules', auditRefresh:'Refresh', auditOlder:'Older entries', auditLoading:'Loading audit log…', auditError:'Could not load the audit log.', auditEmpty:'There are no audit entries yet.', auditTime:'Time', auditActor:'Account ID', auditAction:'Action', auditResource:'Resource', auditRevision:'Revision', auditDraftSaved:'Translation draft revision saved' });
  Object.assign(copy.kk, { healthTitle:'Жүйе күйі', healthIntro:'Тек сайттың ашық қолжетімділігі мен қорғалған сессияңыз тексеріледі. Пайдаланушы деректері оқылмайды.', healthClose:'Модульдерге оралу', healthRefresh:'Қайта тексеру', healthLoading:'Жүйе күйі тексерілуде…', healthChecked:'Соңғы тексеру', healthChecks:'Жүйе күйін тексеру', healthSite:'Жарияланған сайт', healthBuild:'Жарияланған нұсқа', healthPwa:'Офлайн қабық', healthAccess:'Әкімші сессиясы', healthReady:'Қолжетімді', healthUnavailable:'Қолжетімсіз', healthRevision:'Нұсқа', healthNoSite:'Жарияланған сайтқа қол жеткізу мүмкін болмады.', healthNoRevision:'Жарияланым нұсқасын растау мүмкін болмады.', healthNoShell:'Офлайн қабық нұсқасын растау мүмкін болмады.', healthNoAccess:'Қорғалған сессияны растау мүмкін болмады.', healthOpen:'Тексеру', theme:'Әкімші панелінің тақырыбы', themeSystem:'Жүйелік', themeLight:'Жарық', themeDark:'Қараңғы', motion:'Әкімші панеліндегі қозғалыс', motionSystem:'Жүйелік баптау', motionOff:'Анимацияны өшіру' });
  Object.assign(copy.ru, { healthTitle:'Состояние системы', healthIntro:'Проверяются только публичная доступность сайта и ваша защищённая сессия. Данные пользователей не читаются.', healthClose:'К модулям', healthRefresh:'Проверить снова', healthLoading:'Проверяем состояние системы…', healthChecked:'Последняя проверка', healthChecks:'Проверки состояния системы', healthSite:'Опубликованный сайт', healthBuild:'Опубликованная версия', healthPwa:'Офлайн-оболочка', healthAccess:'Сессия администратора', healthReady:'Доступно', healthUnavailable:'Недоступно', healthRevision:'Ревизия', healthNoSite:'Не удалось открыть опубликованный сайт.', healthNoRevision:'Не удалось подтвердить ревизию публикации.', healthNoShell:'Не удалось подтвердить версию офлайн-оболочки.', healthNoAccess:'Не удалось подтвердить защищённую сессию.', healthOpen:'Проверить', theme:'Тема административной панели', themeSystem:'Системная', themeLight:'Светлая', themeDark:'Тёмная', motion:'Анимация административной панели', motionSystem:'Как в системе', motionOff:'Отключить анимацию' });
  Object.assign(copy.en, { healthTitle:'System health', healthIntro:'Checks only public site availability and your protected session. No learner records are read.', healthClose:'Back to modules', healthRefresh:'Check again', healthLoading:'Checking system health…', healthChecked:'Last checked', healthChecks:'System health checks', healthSite:'Published site', healthBuild:'Published revision', healthPwa:'Offline shell', healthAccess:'Admin session', healthReady:'Available', healthUnavailable:'Unavailable', healthRevision:'Revision', healthNoSite:'Could not open the published site.', healthNoRevision:'Could not confirm the published revision.', healthNoShell:'Could not confirm the offline shell version.', healthNoAccess:'Could not confirm the protected session.', healthOpen:'Check', theme:'Admin panel theme', themeSystem:'System', themeLight:'Light', themeDark:'Dark', motion:'Admin panel motion', motionSystem:'System setting', motionOff:'Turn off animation' });
  Object.assign(copy.kk, { releaseTitle:'Релиздер орталығы', releaseIntro:'Жарияланған сайттың ашық ревизиясы көрсетіледі. Аккаунт деректері оқылмайды.', releaseClose:'Модульдерге оралу', releaseRefresh:'Қайта тексеру', releaseCurrent:'Сайттың қазіргі жарияланған ревизиясы', releaseChecked:'Тексерілген уақыт', releaseLoading:'Жарияланған ревизия тексерілуде…', releaseUnavailable:'Жарияланған ревизияны немесе осы модульге қолжетімділікті растау мүмкін болмады.', releaseCommitLabel:'Жарияланған код ревизиясын ашу', releaseHistory:'Сайт жаңартуларының тарихы', releaseOpen:'Релизді көру' });
  Object.assign(copy.ru, { releaseTitle:'Центр релизов', releaseIntro:'Показывается публичная ревизия опубликованного сайта. Данные аккаунтов не читаются.', releaseClose:'К модулям', releaseRefresh:'Проверить снова', releaseCurrent:'Текущая опубликованная ревизия сайта', releaseChecked:'Время проверки', releaseLoading:'Проверяем опубликованную ревизию…', releaseUnavailable:'Не удалось подтвердить опубликованную ревизию или доступ к модулю.', releaseCommitLabel:'Открыть ревизию опубликованного кода', releaseHistory:'История обновлений сайта', releaseOpen:'Открыть релиз' });
  Object.assign(copy.en, { releaseTitle:'Release center', releaseIntro:'Shows the public revision of the deployed site. Account data is not read.', releaseClose:'Back to modules', releaseRefresh:'Check again', releaseCurrent:'Current deployed site revision', releaseChecked:'Checked at', releaseLoading:'Checking the deployed revision…', releaseUnavailable:'Could not verify the deployed revision or access to this module.', releaseCommitLabel:'Open the deployed code revision', releaseHistory:'Website update history', releaseOpen:'View release' });
  Object.assign(copy.kk, { notificationTitle:'Хабарландыру орталығы',notificationIntro:'Жарияланған хабар сайтқа кірген адамдарға көрінеді. Автоматты жіберілім жоқ.',notificationClose:'Модульдерге оралу',notificationOpen:'Хабарландыруларды басқару',notificationTitleKk:'Тақырып · Қазақша',notificationTitleRu:'Тақырып · Русский',notificationTitleEn:'Тақырып · English',notificationBodyKk:'Хабарлама · Қазақша',notificationBodyRu:'Хабарлама · Русский',notificationBodyEn:'Хабарлама · English',notificationSeverity:'Маңыздылығы',notificationInfo:'Ақпарат',notificationWarning:'Ескерту',notificationCritical:'Маңызды',notificationLink:'Ішкі сілтеме (міндетті емес)',notificationStarts:'Көрсету басталады',notificationEnds:'Көрсету аяқталады',notificationSaveDraft:'Черновикті сақтау',notificationPublish:'Хабарды жариялау',notificationList:'Хабарлар',notificationLoading:'Хабарлар жүктелуде…',notificationLoaded:'Хабарлар жүктелді.',notificationEmpty:'Хабарлар әлі жоқ.',notificationSaved:'Черновик сақталды.',notificationPublished:'Хабар жарияланды.',notificationArchived:'Хабар мұрағатталды.',notificationError:'Хабарды сақтау немесе жүктеу мүмкін болмады.',notificationConflict:'Хабар өзгерген. Тізімді жаңартып, қайталап көріңіз.',notificationPublishConfirm:'Осы үш тілдегі хабарды келушілерге жариялайсыз ба?',notificationArchive:'Мұрағаттау' });
  Object.assign(copy.ru, { notificationTitle:'Центр уведомлений',notificationIntro:'Опубликованное сообщение будет видно посетителям сайта. Автоматической рассылки нет.',notificationClose:'К модулям',notificationOpen:'Управлять уведомлениями',notificationTitleKk:'Заголовок · Қазақша',notificationTitleRu:'Заголовок · Русский',notificationTitleEn:'Заголовок · English',notificationBodyKk:'Сообщение · Қазақша',notificationBodyRu:'Сообщение · Русский',notificationBodyEn:'Сообщение · English',notificationSeverity:'Важность',notificationInfo:'Информация',notificationWarning:'Предупреждение',notificationCritical:'Критическое',notificationLink:'Внутренняя ссылка (необязательно)',notificationStarts:'Начало показа',notificationEnds:'Конец показа',notificationSaveDraft:'Сохранить черновик',notificationPublish:'Опубликовать сообщение',notificationList:'Сообщения',notificationLoading:'Загружаем сообщения…',notificationLoaded:'Сообщения загружены.',notificationEmpty:'Сообщений пока нет.',notificationSaved:'Черновик сохранён.',notificationPublished:'Сообщение опубликовано.',notificationArchived:'Сообщение перемещено в архив.',notificationError:'Не удалось загрузить или сохранить сообщение.',notificationConflict:'Сообщение изменилось. Обновите список и повторите действие.',notificationPublishConfirm:'Опубликовать это сообщение на трёх языках для посетителей?',notificationArchive:'В архив' });
  Object.assign(copy.en, { notificationTitle:'Notification center',notificationIntro:'Published messages are visible to site visitors. Nothing is sent automatically.',notificationClose:'Back to modules',notificationOpen:'Manage notifications',notificationTitleKk:'Title · Қазақша',notificationTitleRu:'Title · Русский',notificationTitleEn:'Title · English',notificationBodyKk:'Message · Қазақша',notificationBodyRu:'Message · Русский',notificationBodyEn:'Message · English',notificationSeverity:'Importance',notificationInfo:'Information',notificationWarning:'Warning',notificationCritical:'Critical',notificationLink:'Internal link (optional)',notificationStarts:'Display starts',notificationEnds:'Display ends',notificationSaveDraft:'Save draft',notificationPublish:'Publish message',notificationList:'Messages',notificationLoading:'Loading messages…',notificationLoaded:'Messages loaded.',notificationEmpty:'No messages yet.',notificationSaved:'Draft saved.',notificationPublished:'Message published.',notificationArchived:'Message archived.',notificationError:'Could not load or save the message.',notificationConflict:'The message changed. Refresh the list and try again.',notificationPublishConfirm:'Publish this message in all three languages for site visitors?',notificationArchive:'Archive' });
  Object.assign(copy.kk, { notificationRestore:'Черновикке қайтару' });
  Object.assign(copy.ru, { notificationRestore:'Вернуть в черновики' });
  Object.assign(copy.en, { notificationRestore:'Restore to drafts' });
  Object.assign(copy.kk, { notificationEdit:'Хабарды өңдеу',notificationArchiveConfirm:'Хабарды келушілерден жасырып, мұрағаттайсыз ба?' });
  Object.assign(copy.ru, { notificationEdit:'Изменить сообщение',notificationArchiveConfirm:'Скрыть сообщение от посетителей и переместить в архив?' });
  Object.assign(copy.en, { notificationEdit:'Edit message',notificationArchiveConfirm:'Hide this message from visitors and archive it?' });
  Object.assign(copy.kk, { maintenanceOpen:'Жұмыс кестесі',maintenanceTitle:'Жоспарлы жұмыстар',maintenanceIntro:'Мұнда келушілерге жоспарлы жұмыстар туралы хабарлама жариялауға болады. Бұл сайтты өшірмейді және қызметтің қолжетімділігін өзгертпейді.',maintenanceEmpty:'Жоспарлы жұмыстар туралы хабарлама әлі жоқ.',maintenancePublishConfirm:'Үш тілдегі жоспарлы жұмыс хабарламасын сайтқа кіргендерге жариялайсыз ба?' });
  Object.assign(copy.ru, { maintenanceOpen:'Плановые работы',maintenanceTitle:'Плановые работы',maintenanceIntro:'Здесь можно опубликовать посетителям сообщение о плановых работах. Этот инструмент не отключает сайт и не меняет доступность сервисов.',maintenanceEmpty:'Сообщений о плановых работах пока нет.',maintenancePublishConfirm:'Опубликовать сообщение о плановых работах на трёх языках для посетителей сайта?' });
  Object.assign(copy.en, { maintenanceOpen:'Planned work',maintenanceTitle:'Planned work notices',maintenanceIntro:'Publish a notice about planned work for visitors. This tool does not take the site offline or change service availability.',maintenanceEmpty:'There are no planned work notices yet.',maintenancePublishConfirm:'Publish this planned work notice in all three languages for site visitors?' });
  Object.assign(copy.kk, { setupMfa:'Аутентификаторды баптау' });
  Object.assign(copy.ru, { setupMfa:'Настроить приложение-аутентификатор' });
  Object.assign(copy.en, { setupMfa:'Set up authenticator app' });
  Object.assign(copy.kk, { moduleSearchLabel:'Қолжетімді модульдерді іздеу', moduleSearchPlaceholder:'Модуль атауы', moduleSearchShortcut:'Жылдам ашу: Ctrl+K немесе ⌘K', moduleGroupLabel:'Модуль тобы', moduleAllGroups:'Барлық топ', moduleResults:'{shown} / {total} модуль' });
  Object.assign(copy.ru, { moduleSearchLabel:'Поиск по доступным модулям', moduleSearchPlaceholder:'Название модуля', moduleSearchShortcut:'Быстрый поиск: Ctrl+K или ⌘K', moduleGroupLabel:'Группа модулей', moduleAllGroups:'Все группы', moduleResults:'Показано {shown} из {total} модулей' });
  Object.assign(copy.en, { moduleSearchLabel:'Search available modules', moduleSearchPlaceholder:'Module name', moduleSearchShortcut:'Quick search: Ctrl+K or ⌘K', moduleGroupLabel:'Module group', moduleAllGroups:'All groups', moduleResults:'Showing {shown} of {total} modules' });
  Object.assign(copy.kk, { savedModuleFilters:'Сақталған сүзгілер', savedModuleFiltersEmpty:'Сақталған көріністер жоқ', saveModuleFilter:'Ағымдағы сүзгіні сақтау', removeModuleFilter:'Сүзгіні өшіру', moduleFilterSaved:'Сүзгі осы құрылғыда сақталды.', moduleFilterRemoved:'Сақталған сүзгі өшірілді.', moduleFilterExists:'Бұл сүзгі бұрыннан сақталған.', moduleFilterLimit:'Ең көбі 10 сүзгі сақтауға болады.', moduleFilterStorageError:'Сүзгіні браузерде сақтау мүмкін болмады.' });
  Object.assign(copy.ru, { savedModuleFilters:'Сохранённые фильтры', savedModuleFiltersEmpty:'Сохранённых представлений пока нет', saveModuleFilter:'Сохранить текущий фильтр', removeModuleFilter:'Удалить фильтр', moduleFilterSaved:'Фильтр сохранён на этом устройстве.', moduleFilterRemoved:'Сохранённый фильтр удалён.', moduleFilterExists:'Такой фильтр уже сохранён.', moduleFilterLimit:'Можно сохранить не больше 10 фильтров.', moduleFilterStorageError:'Не удалось сохранить фильтр в браузере.' });
  Object.assign(copy.en, { savedModuleFilters:'Saved filters', savedModuleFiltersEmpty:'No saved views yet', saveModuleFilter:'Save current filter', removeModuleFilter:'Remove filter', moduleFilterSaved:'Filter saved on this device.', moduleFilterRemoved:'Saved filter removed.', moduleFilterExists:'This filter is already saved.', moduleFilterLimit:'You can save up to 10 filters.', moduleFilterStorageError:'Could not save the filter in browser storage.' });
  Object.assign(copy.kk, { pinnedModules:'Бекітілген құралдар', pinModule:'Бекіту: {title}', unpinModule:'Бекітуден алу: {title}', openPinnedModule:'Модульге өту: {title}', modulePinned:'Құрал осы құрылғыға бекітілді.', moduleUnpinned:'Құрал бекітуден алынды.', modulePinLimit:'Ең көбі 12 құралды бекітуге болады.', modulePinStorageError:'Құралдарды бекіту мүмкін болмады. Браузер жады қолжетімсіз.' });
  Object.assign(copy.ru, { pinnedModules:'Закреплённые инструменты', pinModule:'Закрепить: {title}', unpinModule:'Открепить: {title}', openPinnedModule:'Перейти к модулю: {title}', modulePinned:'Инструмент закреплён на этом устройстве.', moduleUnpinned:'Инструмент откреплён.', modulePinLimit:'Можно закрепить не больше 12 инструментов.', modulePinStorageError:'Не удалось сохранить закрепления: память браузера недоступна.' });
  Object.assign(copy.en, { pinnedModules:'Pinned tools', pinModule:'Pin: {title}', unpinModule:'Unpin: {title}', openPinnedModule:'Go to module: {title}', modulePinned:'Tool pinned on this device.', moduleUnpinned:'Tool unpinned.', modulePinLimit:'You can pin up to 12 tools.', modulePinStorageError:'Could not save pins because browser storage is unavailable.' });
  Object.assign(copy.kk, { auditTableDensity:'Кесте тығыздығы',densityCompact:'Ықшам',densityStandard:'Қалыпты',densityComfortable:'Кең' });
  Object.assign(copy.ru, { auditTableDensity:'Плотность таблицы',densityCompact:'Компактная',densityStandard:'Обычная',densityComfortable:'Свободная' });
  Object.assign(copy.en, { auditTableDensity:'Table density',densityCompact:'Compact',densityStandard:'Standard',densityComfortable:'Comfortable' });
  Object.assign(copy.kk, { moduleStatusReady:'Әкімші панелі қолжетімді', moduleStatusPending:'Әкімші панелі әлі қосылмаған' });
  Object.assign(copy.ru, { moduleStatusReady:'Панель модуля доступна', moduleStatusPending:'Панель модуля пока не подключена' });
  Object.assign(copy.en, { moduleStatusReady:'Module panel available', moduleStatusPending:'Module panel not connected yet' });
      Object.assign(copy.kk, { reportTitle:'Ашық контент есебі',reportIntro:'Есеп жарияланған кейстердің құрылымын, HTTPS дереккөз сілтемелерінің болуын және ашық сөздікті тексереді. Ол құқықтық дұрыстықты немесе оқушы белсенділігін бағаламайды.',reportClose:'Модульдерге оралу',reportRefresh:'Қайта есептеу',reportLoading:'Ашық контент тексерілуде…',reportReady:'Есеп дайын.',reportUnavailable:'Бұл модульге қолжетімділікті немесе ашық контентті тексеру мүмкін болмады.',reportCases:'Жарияланған кейстер',reportKk:'Қазақша толық кейстер',reportRu:'Орысша толық кейстер',reportEn:'Ағылшынша тексерілген кейстер',reportAreas:'Қамтылған құқық салалары',reportGlossaryKk:'Қазақша толық ұғымдар',reportGlossaryRu:'Орысша толық ұғымдар',reportGlossaryEn:'Ағылшынша толық ұғымдар',reportDuplicates:'Қайталанған кейс ID',reportIncomplete:'Қазақша / орысша толық емес кейстер',reportSources:'HTTPS дереккөзі бар кейстер',reportMissingSources:'Дереккөзсіз кейстер',reportSourceSample:'Алғашқы 12 кейстің ID-лері',reportSourceQueue:'Дереккөз сілтемесі жоқ кейстер кезегі',reportOpen:'Контент есебін ашу' });
      Object.assign(copy.ru, { reportTitle:'Отчёт по открытому контенту',reportIntro:'Отчёт проверяет структуру опубликованных кейсов, наличие HTTPS-ссылок на источники и открытый словарь. Он не оценивает юридическую точность или активность учащихся.',reportClose:'К модулям',reportRefresh:'Пересчитать',reportLoading:'Проверяем открытый контент…',reportReady:'Отчёт готов.',reportUnavailable:'Не удалось проверить доступ к модулю или открытый контент.',reportCases:'Опубликованные кейсы',reportKk:'Полные кейсы на казахском',reportRu:'Полные кейсы на русском',reportEn:'Проверенные кейсы на английском',reportAreas:'Представленные отрасли права',reportGlossaryKk:'Полные термины на казахском',reportGlossaryRu:'Полные термины на русском',reportGlossaryEn:'Полные термины на английском',reportDuplicates:'Повторяющиеся ID кейсов',reportIncomplete:'Неполные кейсы на казахском / русском',reportSources:'Кейсы с HTTPS-ссылкой на источник',reportMissingSources:'Кейсы без ссылки на источник',reportSourceSample:'Первые 12 ID кейсов без ссылки',reportSourceQueue:'Очередь кейсов без ссылки на источник',reportOpen:'Открыть отчёт по контенту' });
      Object.assign(copy.en, { reportTitle:'Public content report',reportIntro:'This report checks the structure of published cases, the presence of HTTPS source links, and the public glossary. It does not assess legal accuracy or learner activity.',reportClose:'Back to modules',reportRefresh:'Recalculate',reportLoading:'Checking public content…',reportReady:'Report ready.',reportUnavailable:'Could not verify module access or public content.',reportCases:'Published cases',reportKk:'Complete Kazakh cases',reportRu:'Complete Russian cases',reportEn:'Verified English cases',reportAreas:'Legal areas represented',reportGlossaryKk:'Complete Kazakh glossary terms',reportGlossaryRu:'Complete Russian glossary terms',reportGlossaryEn:'Complete English glossary terms',reportDuplicates:'Duplicate case IDs',reportIncomplete:'Incomplete Kazakh / Russian cases',reportSources:'Cases with an HTTPS source link',reportMissingSources:'Cases without a source link',reportSourceSample:'First 12 case IDs without a link',reportSourceQueue:'Case review queue: missing source links',reportOpen:'Open content report' });
  Object.assign(copy.kk, { legalCodeTitle:'LEGAL CODE орталығы',legalCodeIntro:'Ашық сөздік терминдерін іздеп, қазақша, орысша және ағылшынша толықтығын тексеріңіз. Бұл шолу жариялауды немесе құқықтық тексеруді білдірмейді.',legalCodeClose:'Модульдерге оралу',legalCodeRefresh:'Қайта тексеру',legalCodeLanguage:'Сөздік тілі',legalCodeSearch:'Терминдерден іздеу',legalCodeSearchPlaceholder:'Термин немесе анықтама',legalCodeLoading:'Ашық сөздік тексерілуде…',legalCodeReady:'{shown} көрсетілді / {total} толық термин; толық емес жазба: {missing}.',legalCodeEmpty:'Осы іздеуге сәйкес толық термин табылмады.',legalCodeUnavailable:'Бұл модульге құқықты немесе сөздікті тексеру мүмкін болмады.',legalCodeOpen:'Сөздікті шолу' });
  Object.assign(copy.ru, { legalCodeTitle:'Центр LEGAL CODE',legalCodeIntro:'Поиск по открытому словарю и проверка полноты терминов на казахском, русском и английском. Обзор не означает публикацию или юридическую экспертизу.',legalCodeClose:'К модулям',legalCodeRefresh:'Проверить заново',legalCodeLanguage:'Язык словаря',legalCodeSearch:'Поиск терминов',legalCodeSearchPlaceholder:'Термин или определение',legalCodeLoading:'Проверяем открытый словарь…',legalCodeReady:'Показано {shown} из {total} полных терминов; неполных записей: {missing}.',legalCodeEmpty:'По этому запросу полных терминов не найдено.',legalCodeUnavailable:'Не удалось проверить права на модуль или словарь.',legalCodeOpen:'Просмотреть словарь' });
  Object.assign(copy.en, { legalCodeTitle:'LEGAL CODE Center',legalCodeIntro:'Search the public glossary and check term completeness in Kazakh, Russian, and English. This review does not publish changes or certify legal accuracy.',legalCodeClose:'Back to modules',legalCodeRefresh:'Check again',legalCodeLanguage:'Glossary language',legalCodeSearch:'Search glossary terms',legalCodeSearchPlaceholder:'Term or definition',legalCodeLoading:'Checking the public glossary…',legalCodeReady:'Showing {shown} of {total} complete terms; incomplete entries: {missing}.',legalCodeEmpty:'No complete terms match this search.',legalCodeUnavailable:'Could not verify module access or the glossary.',legalCodeOpen:'Review glossary' });
  Object.assign(copy.kk, { academyReviewTitle:'Академия курстарының каталогы',academyReviewIntro:'Тек жарияланған оқу кейстері мен ашық санаттар көрсетіледі. Оқушылардың жеке деректері мен оқу барысы оқылмайды; мазмұн өзгертілмейді.',academyReviewClose:'Модульдерге оралу',academyReviewRefresh:'Қайта есептеу',academyReviewSearch:'Курстардан іздеу',academyReviewSearchPlaceholder:'Құқық саласы',academyReviewLoading:'Академияның ашық каталогы тексерілуде…',academyReviewReady:'{shown} курс / {total} курс; {lessons} жарияланған кейс; қамтылған санаттар: {represented}; толық KZ/RU/EN: {kk}/{ru}/{en}.',academyReviewEmpty:'Сұрауыңызға сәйкес курс табылмады.',academyReviewUnavailable:'Модуль құқығын немесе ашық каталогты тексеру мүмкін болмады.',academyReviewOpen:'Каталогты шолу',academyReviewCases:'жарияланған кейс',academyReviewKk:'KZ толық',academyReviewRu:'RU толық',academyReviewEn:'EN тексерілген' });
  Object.assign(copy.ru, { academyReviewTitle:'Каталог курсов Академии',academyReviewIntro:'Показываются только опубликованные учебные кейсы и открытые разделы. Личные данные и прогресс учащихся не читаются; содержимое не изменяется.',academyReviewClose:'К модулям',academyReviewRefresh:'Пересчитать',academyReviewSearch:'Поиск курсов',academyReviewSearchPlaceholder:'Отрасль права',academyReviewLoading:'Проверяем открытый каталог Академии…',academyReviewReady:'Курсов: {shown} / {total}; опубликованных кейсов: {lessons}; представлено отраслей: {represented}; полных KZ/RU/EN: {kk}/{ru}/{en}.',academyReviewEmpty:'По запросу курсы не найдены.',academyReviewUnavailable:'Не удалось проверить право модуля или открытый каталог.',academyReviewOpen:'Обзор курсов',academyReviewCases:'опубликованных кейсов',academyReviewKk:'KZ полных',academyReviewRu:'RU полных',academyReviewEn:'EN проверенных' });
  Object.assign(copy.en, { academyReviewTitle:'Academy course catalog',academyReviewIntro:'Only published learning cases and public categories are shown. Learner personal data and progress are not read; content is not changed.',academyReviewClose:'Back to modules',academyReviewRefresh:'Recalculate',academyReviewSearch:'Search courses',academyReviewSearchPlaceholder:'Area of law',academyReviewLoading:'Checking the public Academy catalog…',academyReviewReady:'Courses: {shown} / {total}; published cases: {lessons}; represented areas: {represented}; complete KZ/RU/EN: {kk}/{ru}/{en}.',academyReviewEmpty:'No courses match this search.',academyReviewUnavailable:'Could not verify module permission or the public catalog.',academyReviewOpen:'Review courses',academyReviewCases:'published cases',academyReviewKk:'KZ complete',academyReviewRu:'RU complete',academyReviewEn:'EN verified' });
  Object.assign(copy.kk, { legalHelpTitle:'LEGAL HELP орталығы',legalHelpIntro:'KZ/RU/EN тілдеріндегі жарияланған жалпы жауаптар көрсетіледі. Жеке өтініштер мен оқушылар деректері оқылмайды; бұл жерде жариялау және өңдеу қолжетімсіз.',legalHelpClose:'Модульдерге оралу',legalHelpLanguage:'Жауап тілі',legalHelpTopic:'Тақырып',legalHelpAll:'Барлық тақырып',legalHelpAbout:'Платформа',legalHelpLearning:'Оқу',legalHelpAccount:'Аккаунт',legalHelpPrivacy:'Деректер және құпиялық',legalHelpAi:'LEGAL AI',legalHelpSearch:'Сұрақтардан іздеу',legalHelpSearchPlaceholder:'Сұрақ немесе жауап мәтіні',legalHelpRefresh:'Шолуды жаңарту',legalHelpLoading:'Жарияланған анықтама тексерілуде…',legalHelpReady:'Көрсетілгені: {shown}/{total}; таңдалған тілде толық емес жауап: {missing}.',legalHelpEmpty:'Сәйкес сұрақ табылмады.',legalHelpUnavailable:'Модульге рұқсатты немесе ашық анықтаманы тексеру мүмкін болмады.',legalHelpOpen:'Анықтаманы шолу' });
  Object.assign(copy.ru, { legalHelpTitle:'Центр LEGAL HELP',legalHelpIntro:'Показываются опубликованные общие ответы на KZ/RU/EN. Личные обращения и данные учеников не читаются; редактирование и публикация здесь недоступны.',legalHelpClose:'К модулям',legalHelpLanguage:'Язык ответа',legalHelpTopic:'Тема',legalHelpAll:'Все темы',legalHelpAbout:'Платформа',legalHelpLearning:'Обучение',legalHelpAccount:'Аккаунт',legalHelpPrivacy:'Данные и приватность',legalHelpAi:'LEGAL AI',legalHelpSearch:'Поиск по вопросам',legalHelpSearchPlaceholder:'Текст вопроса или ответа',legalHelpRefresh:'Обновить обзор',legalHelpLoading:'Проверяем опубликованную справку…',legalHelpReady:'Показано: {shown} из {total}; неполных ответов на выбранном языке: {missing}.',legalHelpEmpty:'По запросу вопросы не найдены.',legalHelpUnavailable:'Не удалось проверить права на модуль или открытую справку.',legalHelpOpen:'Обзор справки' });
  Object.assign(copy.en, { legalHelpTitle:'LEGAL HELP Center',legalHelpIntro:'This view shows published general answers in KZ/RU/EN. It does not read personal support requests or learner data and cannot edit or publish content.',legalHelpClose:'Back to modules',legalHelpLanguage:'Answer language',legalHelpTopic:'Topic',legalHelpAll:'All topics',legalHelpAbout:'Platform',legalHelpLearning:'Learning',legalHelpAccount:'Account',legalHelpPrivacy:'Data and privacy',legalHelpAi:'LEGAL AI',legalHelpSearch:'Search questions',legalHelpSearchPlaceholder:'Question or answer text',legalHelpRefresh:'Refresh review',legalHelpLoading:'Checking published help content…',legalHelpReady:'Showing {shown} of {total}; incomplete answers in this language: {missing}.',legalHelpEmpty:'No questions match this search.',legalHelpUnavailable:'Could not verify module permission or public help content.',legalHelpOpen:'Review help content' });
  Object.assign(copy.kk, { designReviewTitle:'Дизайн жүйесін шолу',designReviewIntro:'Ашық ортақ стиль файлдары тексеріледі: токендер, карточкалар, бейімдеу нүктелері және қозғалысты азайту қолдауы. Бұл барлық бетті тексеру немесе WCAG сәйкестігін растау емес.',designReviewClose:'Модульдерге оралу',designReviewRefresh:'Қайта тексеру',designReviewLoading:'Ашық дизайн жүйесі тексерілуде…',designReviewReady:'Дизайн жүйесінің бастапқы файлдары тексерілді.',designReviewUnavailable:'Модуль құқығын немесе ортақ стиль файлдарын растау мүмкін болмады.',designReviewSources:'Стиль файлдары',designReviewTokens:'Ортақ токендер',designReviewMissingTokens:'Жетіспейтін токендер',designReviewCards:'Карточка түрлері',designReviewBreakpoints:'Адаптивті ені',designReviewReducedMotion:'Қозғалысты азайту ережесі',designReviewFocus:'Фокус токені',designReviewYes:'Бар',designReviewNo:'Жоқ',designReviewNone:'Жоқ' });
  Object.assign(copy.ru, { designReviewTitle:'Обзор дизайн-системы',designReviewIntro:'Проверяются общие открытые файлы стилей: токены, карточки, точки адаптации и поддержка уменьшения анимации. Это не проверка каждой страницы и не подтверждение соответствия WCAG.',designReviewClose:'К модулям',designReviewRefresh:'Проверить снова',designReviewLoading:'Проверяем открытую дизайн-систему…',designReviewReady:'Общие исходные файлы дизайн-системы проверены.',designReviewUnavailable:'Не удалось проверить права модуля или общие файлы стилей.',designReviewSources:'Файлы стилей',designReviewTokens:'Общие токены',designReviewMissingTokens:'Отсутствующие токены',designReviewCards:'Виды карточек',designReviewBreakpoints:'Адаптивные ширины',designReviewReducedMotion:'Правило уменьшения анимации',designReviewFocus:'Токен фокуса',designReviewYes:'Есть',designReviewNo:'Нет',designReviewNone:'Нет' });
  Object.assign(copy.en, { designReviewTitle:'Design system review',designReviewIntro:'This reviews the shared public stylesheets: tokens, cards, responsive breakpoints, and reduced-motion support. It does not audit every page or certify WCAG conformance.',designReviewClose:'Back to modules',designReviewRefresh:'Check again',designReviewLoading:'Checking the public design system…',designReviewReady:'The shared design-system source files were checked.',designReviewUnavailable:'Could not verify module access or the shared stylesheets.',designReviewSources:'Stylesheets',designReviewTokens:'Shared tokens',designReviewMissingTokens:'Missing tokens',designReviewCards:'Card kinds',designReviewBreakpoints:'Responsive widths',designReviewReducedMotion:'Reduced-motion rule',designReviewFocus:'Focus token',designReviewYes:'Present',designReviewNo:'Missing',designReviewNone:'None' });
  Object.assign(copy.kk, { navigationReviewTitle:'Навигацияны шолу',navigationReviewIntro:'Жарияланған қазақ/орыс және ағылшын басты беттеріндегі жоғарғы мәзір мен тіл ауыстырғыш салыстырылады. Бұл беттің ашылуын немесе әр қосымша сілтемені тексермейді.',navigationReviewOpen:'Навигацияны тексеру',navigationReviewClose:'Модульдерге оралу',navigationReviewRefresh:'Қайта тексеру',navigationReviewLoading:'Жарияланған мәзірлер тексерілуде…',navigationReviewReady:'Жарияланған мәзір деректері тексерілді.',navigationReviewUnavailable:'Модуль құқығын немесе жария мәзірлерді тексеру мүмкін болмады.',navigationReviewLocalLinks:'KZ/RU мәзір сілтемелері',navigationReviewEnglishLinks:'EN мәзір сілтемелері',navigationReviewShared:'Ортақ бағыттар',navigationReviewTranslations:'KZ/RU аударма кілттері',navigationReviewEnglishLabels:'EN мәтіндері бар сілтемелер',navigationReviewLocalLocales:'KZ/RU тіл таңдауы',navigationReviewEnglishLocales:'EN тіл таңдауы',navigationReviewMissing:'Жетіспейтін бағыттар',navigationReviewDuplicates:'Қайталанатын бағыттар',navigationReviewUnknown:'Танылмаған сілтемелер' });
  Object.assign(copy.ru, { navigationReviewTitle:'Обзор навигации',navigationReviewIntro:'Сравниваются верхние меню и переключатели языка опубликованных главных страниц KZ/RU и EN. Проверка не открывает маршруты и не охватывает все ссылки сайта.',navigationReviewOpen:'Проверить навигацию',navigationReviewClose:'К модулям',navigationReviewRefresh:'Проверить снова',navigationReviewLoading:'Проверяем опубликованные меню…',navigationReviewReady:'Данные опубликованных меню проверены.',navigationReviewUnavailable:'Не удалось проверить права модуля или открытые меню.',navigationReviewLocalLinks:'Ссылки меню KZ/RU',navigationReviewEnglishLinks:'Ссылки меню EN',navigationReviewShared:'Общие направления',navigationReviewTranslations:'Ключи переводов KZ/RU',navigationReviewEnglishLabels:'Ссылки EN с текстом',navigationReviewLocalLocales:'Выбор языка KZ/RU',navigationReviewEnglishLocales:'Выбор языка EN',navigationReviewMissing:'Отсутствующие направления',navigationReviewDuplicates:'Повторяющиеся направления',navigationReviewUnknown:'Неизвестные ссылки' });
  Object.assign(copy.en, { navigationReviewTitle:'Navigation review',navigationReviewIntro:'Compares the top menus and language switches on the published KZ/RU and English homepages. It does not open routes or cover every site link.',navigationReviewOpen:'Review navigation',navigationReviewClose:'Back to modules',navigationReviewRefresh:'Check again',navigationReviewLoading:'Checking published menus…',navigationReviewReady:'Published menu data was checked.',navigationReviewUnavailable:'Could not verify module access or public menus.',navigationReviewLocalLinks:'KZ/RU menu links',navigationReviewEnglishLinks:'EN menu links',navigationReviewShared:'Shared destinations',navigationReviewTranslations:'KZ/RU translation keys',navigationReviewEnglishLabels:'EN links with labels',navigationReviewLocalLocales:'KZ/RU language choices',navigationReviewEnglishLocales:'EN language choices',navigationReviewMissing:'Missing destinations',navigationReviewDuplicates:'Duplicate destinations',navigationReviewUnknown:'Unrecognized links' });
  Object.assign(copy.kk, { homeReviewTitle:'Басты бетті шолу',homeReviewIntro:'KZ/RU және EN басты беттерінің бастапқы блоктары, реті және блок баптауы тексеріледі. Бұл жерде бет дизайны мен әрекеті тексерілмейді.',homeReviewOpen:'Басты бетті тексеру',homeReviewClose:'Модульдерге оралу',homeReviewRefresh:'Қайта тексеру',homeReviewLoading:'Басты беттер тексерілуде…',homeReviewReady:'Басты беттердің бастапқы құрамы тексерілді.',homeReviewUnavailable:'Модуль құқығын немесе басты беттерді тексеру мүмкін болмады.',homeReviewLocalBlocks:'KZ/RU блоктары',homeReviewEnglishBlocks:'EN блоктары',homeReviewShared:'Ортақ блоктар',homeReviewOrder:'Блоктардың реті',homeReviewCustomize:'Блок баптауы',homeReviewMissing:'Жетіспейтін блоктар',homeReviewDuplicates:'Қайталанатын блоктар',homeReviewUnknown:'Белгісіз блоктар' });
  Object.assign(copy.ru, { homeReviewTitle:'Обзор главной страницы',homeReviewIntro:'Проверяется исходная разметка блоков главной KZ/RU и EN, их порядок и наличие настройки блоков. Визуальный вид и поведение страницы здесь не проверяются.',homeReviewOpen:'Проверить главную страницу',homeReviewClose:'К модулям',homeReviewRefresh:'Проверить снова',homeReviewLoading:'Проверяем главные страницы…',homeReviewReady:'Состав главных страниц проверен.',homeReviewUnavailable:'Не удалось проверить права модуля или главные страницы.',homeReviewLocalBlocks:'Блоки KZ/RU',homeReviewEnglishBlocks:'Блоки EN',homeReviewShared:'Общие блоки',homeReviewOrder:'Порядок блоков',homeReviewCustomize:'Настройка блоков',homeReviewMissing:'Отсутствующие блоки',homeReviewDuplicates:'Повторяющиеся блоки',homeReviewUnknown:'Неизвестные блоки' });
  Object.assign(copy.en, { homeReviewTitle:'Homepage review',homeReviewIntro:'Checks the source markup, order, and customization control for the KZ/RU and English homepages. It does not assess the rendered design or behavior.',homeReviewOpen:'Review homepage',homeReviewClose:'Back to modules',homeReviewRefresh:'Check again',homeReviewLoading:'Checking homepages…',homeReviewReady:'Homepage source structure was checked.',homeReviewUnavailable:'Could not verify module access or public homepages.',homeReviewLocalBlocks:'KZ/RU blocks',homeReviewEnglishBlocks:'EN blocks',homeReviewShared:'Shared blocks',homeReviewOrder:'Block order',homeReviewCustomize:'Block customization',homeReviewMissing:'Missing blocks',homeReviewDuplicates:'Repeated blocks',homeReviewUnknown:'Unknown blocks' });
  Object.assign(copy.kk, { homeLayoutAdminTitle:'Басты беттің блоктарын басқару',homeLayoutAdminIntro:'Бұл келушілер мен жаңа құрылғыларға арналған бастапқы рет пен көрініс. Құрылғыдағы жеке баптаулар бөлек сақталады. Кейстер каталогы мен Академия қолжетімді болып қалады.',homeLayoutAdminLoading:'Басты бет баптаулары жүктелуде…',homeLayoutAdminReady:'Сайттың бастапқы баптаулары жаңартылды.',homeLayoutAdminUnavailable:'Бастапқы баптауларды жүктеу мүмкін болмады.',homeLayoutAdminSave:'Сайт үшін сақтау',homeLayoutAdminReset:'Әдепкі ретті қалпына келтіру',homeLayoutAdminSaved:'Жаңа бастапқы баптаулар сайтта жарияланды.',homeLayoutAdminSaveError:'Сақтау мүмкін болмады. Баптауларды қайта жүктеп көріңіз.',homeLayoutAdminConflict:'Баптаулар басқа әкімші тарапынан өзгертілді. Соңғы нұсқаны қайта жүктеңіз.',homeLayoutAdminMoveUp:'Жоғары жылжыту',homeLayoutAdminMoveDown:'Төмен жылжыту',homeLayoutAdminDashboardGroup:'Басты бет бөлімдері',homeLayoutAdminModulesGroup:'Оқу сервистері',homeLayoutAdminVisible:'Көрсету',homeLayoutAdminHidden:'Жасыру',homeLayoutAdminRequired:'Әрдайым ашық' });
  Object.assign(copy.ru, { homeLayoutAdminTitle:'Управление блоками главной',homeLayoutAdminIntro:'Это порядок и видимость по умолчанию для посетителей и новых устройств. Личные настройки на устройстве сохраняются отдельно. Каталог кейсов и Академия остаются доступны.',homeLayoutAdminLoading:'Загружаем настройки главной…',homeLayoutAdminReady:'Настройки главной страницы загружены.',homeLayoutAdminUnavailable:'Не удалось загрузить настройки главной.',homeLayoutAdminSave:'Сохранить для сайта',homeLayoutAdminReset:'Вернуть порядок по умолчанию',homeLayoutAdminSaved:'Новые настройки по умолчанию опубликованы на сайте.',homeLayoutAdminSaveError:'Не удалось сохранить. Перезагрузите настройки и попробуйте снова.',homeLayoutAdminConflict:'Настройки изменил другой администратор. Загрузите последнюю версию.',homeLayoutAdminMoveUp:'Переместить вверх',homeLayoutAdminMoveDown:'Переместить вниз',homeLayoutAdminDashboardGroup:'Разделы главной',homeLayoutAdminModulesGroup:'Учебные сервисы',homeLayoutAdminVisible:'Показывать',homeLayoutAdminHidden:'Скрыть',homeLayoutAdminRequired:'Всегда открыт' });
  Object.assign(copy.en, { homeLayoutAdminTitle:'Manage homepage blocks',homeLayoutAdminIntro:'This sets the default order and visibility for visitors and new devices. Personal device settings stay separate. The case library and Academy remain available.',homeLayoutAdminLoading:'Loading homepage settings…',homeLayoutAdminReady:'Homepage defaults were loaded.',homeLayoutAdminUnavailable:'Could not load homepage settings.',homeLayoutAdminSave:'Save for the website',homeLayoutAdminReset:'Restore default order',homeLayoutAdminSaved:'The new homepage defaults are live on the website.',homeLayoutAdminSaveError:'Could not save. Reload the settings and try again.',homeLayoutAdminConflict:'Another administrator changed these settings. Reload the latest version.',homeLayoutAdminMoveUp:'Move up',homeLayoutAdminMoveDown:'Move down',homeLayoutAdminDashboardGroup:'Homepage sections',homeLayoutAdminModulesGroup:'Learning services',homeLayoutAdminVisible:'Show',homeLayoutAdminHidden:'Hide',homeLayoutAdminRequired:'Always available' });
  Object.assign(copy.kk, { designReviewOpen:'Дизайн жүйесін тексеру' });
  Object.assign(copy.ru, { designReviewOpen:'Проверить дизайн-систему' });
  Object.assign(copy.en, { designReviewOpen:'Review design system' });
  Object.assign(copy.kk, { navigationReviewDetails:'Меню құрамының бастапқы шолуы; беттердің нақты ашылуы тексерілмейді.' });
  Object.assign(copy.ru, { navigationReviewDetails:'Сверка состава меню; фактическое открытие страниц не проверяется.' });
  Object.assign(copy.en, { navigationReviewDetails:'Source-level menu comparison; pages are not opened.' });
  Object.assign(copy.kk, { privacyReviewTitle:'Құпиялық туралы хабарламаны шолу',privacyReviewIntro:'Жария беттердегі құпиялық хабарламасына өту жолы мен KZ/RU/EN мәтіндерінің бар-жоғы тексеріледі. Бұл дерекқорды, аккаунттарды немесе оқу деректерін оқымайды және заңдық сәйкестікті бағаламайды.',privacyReviewOpen:'Құпиялық хабарламасын тексеру',privacyReviewClose:'Модульдерге оралу',privacyReviewRefresh:'Қайта тексеру',privacyReviewLoading:'Жария құпиялық хабарламасы тексерілуде…',privacyReviewReady:'Жария хабарламаның бастапқы құрылымы тексерілді.',privacyReviewUnavailable:'Модуль құқығын немесе жария хабарламаны тексеру мүмкін болмады.',privacyReviewEntryPages:'Хабарлама сілтемесі бар беттер',privacyReviewLocales:'Табылған тіл нұсқалары',privacyReviewModal:'Хабарламаны ашу және көрсету',privacyReviewScope:'Шолу шектеуі' });
  Object.assign(copy.ru, { privacyReviewTitle:'Обзор уведомления о приватности',privacyReviewIntro:'Проверяются переход к уведомлению на опубликованных страницах и наличие текстов KZ/RU/EN. Проверка не читает базу, аккаунты и учебные данные, а также не оценивает юридическое соответствие.',privacyReviewOpen:'Проверить уведомление',privacyReviewClose:'К модулям',privacyReviewRefresh:'Проверить снова',privacyReviewLoading:'Проверяем опубликованное уведомление…',privacyReviewReady:'Структура опубликованного уведомления проверена.',privacyReviewUnavailable:'Не удалось проверить права модуля или опубликованное уведомление.',privacyReviewEntryPages:'Страницы со ссылкой на уведомление',privacyReviewLocales:'Найденные языковые версии',privacyReviewModal:'Открытие и показ уведомления',privacyReviewScope:'Ограничение проверки' });
  Object.assign(copy.en, { privacyReviewTitle:'Privacy notice review',privacyReviewIntro:'Checks links to the published privacy notice and the presence of KZ/RU/EN copy. It does not read the database, accounts, or learning records and does not assess legal compliance.',privacyReviewOpen:'Review privacy notice',privacyReviewClose:'Back to modules',privacyReviewRefresh:'Check again',privacyReviewLoading:'Checking the published notice…',privacyReviewReady:'The published notice structure was checked.',privacyReviewUnavailable:'Could not verify module access or the published notice.',privacyReviewEntryPages:'Pages linking to the notice',privacyReviewLocales:'Language versions found',privacyReviewModal:'Notice open and display wiring',privacyReviewScope:'Review scope' });
  Object.assign(copy.kk, { responsibilityReviewTitle:'Жауапты пайдалану шолуы',responsibilityReviewIntro:'AI, SHIELD және құпиялық жөніндегі жария хабарламалар бастапқы деңгейде тексеріледі. Бұл құқықтық сараптама емес және аккаунттар не оқу жазбаларын оқымайды.',responsibilityReviewOpen:'Жауапты пайдалану шолуы',responsibilityReviewClose:'Модульдерге оралу',responsibilityReviewRefresh:'Қайта тексеру',responsibilityReviewLoading:'Жарияланған қауіпсіздік ескертулері тексерілуде…',responsibilityReviewReady:'Жария мәтіндердің бастапқы тексеруі аяқталды.',responsibilityReviewIncomplete:'Кейбір жауапты пайдалану белгілері табылмады.',responsibilityReviewUnavailable:'Модуль құқығын немесе жария беттерді тексеру мүмкін болмады.',responsibilityAiNotice:'AI ескертуі және тексеру кеңесі',responsibilityAiConsent:'Сұрақты жіберу алдындағы келісім',responsibilityIinGuard:'ЖСН-ге ұқсас нөмірді жібермеу тексеруі',responsibilityShieldInput:'SHIELD бетінде еркін жеке мәтін жоқ',responsibilityShieldStorage:'SHIELD таңдау деректері сақталмайды',responsibilityPrivacy:'Құпиялық туралы хабарламалар',responsibilityClientKey:'Жария AI скриптінде құпия кілт жоқ',responsibilityScope:'Тек жария код пен мәтін тексерілді; бұл толық жұмыс барысын, сыртқы провайдерді немесе құқықтық сәйкестікті растау емес.' });
  Object.assign(copy.ru, { responsibilityReviewTitle:'Обзор ответственного использования',responsibilityReviewIntro:'Проверяются основные публичные предупреждения об AI, SHIELD и приватности. Это не юридическая экспертиза и не чтение аккаунтов или учебных записей.',responsibilityReviewOpen:'Обзор ответственного использования',responsibilityReviewClose:'К модулям',responsibilityReviewRefresh:'Проверить снова',responsibilityReviewLoading:'Проверяем опубликованные предупреждения…',responsibilityReviewReady:'Базовая проверка опубликованных текстов завершена.',responsibilityReviewIncomplete:'Некоторые признаки ответственного использования не найдены.',responsibilityReviewUnavailable:'Не удалось проверить право модуля или опубликованные страницы.',responsibilityAiNotice:'Предупреждение AI и проверка ответа',responsibilityAiConsent:'Согласие до отправки вопроса',responsibilityIinGuard:'Блокировка отправки номера, похожего на ИИН',responsibilityShieldInput:'В SHIELD нет свободного ввода личной истории',responsibilityShieldStorage:'Выборы SHIELD не сохраняются',responsibilityPrivacy:'Уведомления о приватности',responsibilityClientKey:'В публичном скрипте AI нет секретного ключа',responsibilityScope:'Проверяется только опубликованный код и текст; это не проверка всего поведения, внешнего провайдера или юридического соответствия.' });
  Object.assign(copy.en, { responsibilityReviewTitle:'Responsible use review',responsibilityReviewIntro:'Checks baseline public AI, SHIELD, and privacy notices. This is not legal review and does not read account or learning records.',responsibilityReviewOpen:'Review responsible use',responsibilityReviewClose:'Back to modules',responsibilityReviewRefresh:'Check again',responsibilityReviewLoading:'Checking published safeguards…',responsibilityReviewReady:'The baseline review of published text is complete.',responsibilityReviewIncomplete:'Some responsible-use safeguards were not found.',responsibilityReviewUnavailable:'Could not verify module access or published pages.',responsibilityAiNotice:'AI notice and answer verification',responsibilityAiConsent:'Consent before sending a question',responsibilityIinGuard:'Block on an IIN-like number',responsibilityShieldInput:'SHIELD has no free-text personal incident field',responsibilityShieldStorage:'SHIELD selections are not saved',responsibilityPrivacy:'Privacy notices',responsibilityClientKey:'No secret key in the public AI script',responsibilityScope:'This checks published source only; it does not verify full runtime behavior, the external provider, or legal compliance.' });
  Object.assign(copy.kk, { caseReviewTitle:'Жария кейстер каталогын тексеру',caseReviewIntro:'Тек жарияланған оқу кейстерінің KZ/RU/EN мәтіндерінің толықтығы, санаттары және қайталанатын ID-лері тексеріледі. Бұл шолу заңдық дұрыстықты бағаламайды және контентті өзгертпейді.',caseReviewOpen:'Кейстерді тексеру',caseReviewClose:'Модульдерге оралу',caseReviewRefresh:'Қайта есептеу',caseReviewSearch:'Санаттарды іздеу',caseReviewSearchPlaceholder:'Санат атауы',caseReviewLoading:'Жария кейстер тексерілуде…',caseReviewUnavailable:'Модуль құқығын немесе ашық кейстер каталогын тексеру мүмкін болмады.',caseReviewReady:'Жария кейстер: {total}; KZ толық: {kk}; RU толық: {ru}; EN расталған: {en}; қайталанатын ID: {duplicates}; ID-сіз: {missing}; санатсыз: {uncategorized}.',caseReviewEmpty:'Сәйкес санат жоқ.',caseReviewCases:'жария кейс',caseReviewKk:'KZ',caseReviewRu:'RU',caseReviewEn:'EN' });
  Object.assign(copy.ru, { caseReviewTitle:'Проверка каталога опубликованных кейсов',caseReviewIntro:'Проверяется полнота текстов KZ/RU/EN, категорий и повторяющихся ID только у опубликованных учебных кейсов. Проверка не оценивает юридическую точность и не меняет материалы.',caseReviewOpen:'Проверить кейсы',caseReviewClose:'К модулям',caseReviewRefresh:'Пересчитать',caseReviewSearch:'Поиск категории',caseReviewSearchPlaceholder:'Название категории',caseReviewLoading:'Проверяем опубликованные кейсы…',caseReviewUnavailable:'Не удалось проверить право модуля или открытый каталог кейсов.',caseReviewReady:'Опубликовано кейсов: {total}; KZ заполнено: {kk}; RU заполнено: {ru}; EN подтверждено: {en}; повторяющихся ID: {duplicates}; без ID: {missing}; без категории: {uncategorized}.',caseReviewEmpty:'Нет подходящих категорий.',caseReviewCases:'опубликованных кейсов',caseReviewKk:'KZ',caseReviewRu:'RU',caseReviewEn:'EN' });
  Object.assign(copy.en, { caseReviewTitle:'Published case catalog review',caseReviewIntro:'Checks KZ/RU/EN text completeness, categories, and duplicate IDs for published learning cases only. It does not assess legal accuracy or change content.',caseReviewOpen:'Review cases',caseReviewClose:'Back to modules',caseReviewRefresh:'Recalculate',caseReviewSearch:'Search categories',caseReviewSearchPlaceholder:'Category name',caseReviewLoading:'Checking published cases…',caseReviewUnavailable:'Could not verify module access or the public case catalog.',caseReviewReady:'Published cases: {total}; KZ complete: {kk}; RU complete: {ru}; EN verified: {en}; duplicate IDs: {duplicates}; missing IDs: {missing}; missing categories: {uncategorized}.',caseReviewEmpty:'No matching categories.',caseReviewCases:'published cases',caseReviewKk:'KZ',caseReviewRu:'RU',caseReviewEn:'EN' });
  Object.assign(copy.kk, { caseDraftOpen:'Кейс черновиктері',caseDraftTitle:'Кейс черновиктерінің жұмыс кеңістігі',caseDraftIntro:'Черновиктер мен нұсқалар тарихы бөлек сақталады. Олар жарияланған кейстерді де, оқу барысын да өзгертпейді және ЖИ-ге жіберілмейді.',caseDraftClose:'Каталог тексеруіне',caseDraftSelect:'Черновик',caseDraftNone:'Жаңа черновик',caseDraftSource:'Жарияланған кейстен бастау',caseDraftBlank:'Бос үлгі',caseDraftNew:'Жаңа',caseDraftImport:'JSON импорттау',caseDraftImportConfirm:'Файл ағымдағы редактордағы мәтінді алмастырады. Жалғастырасыз ба?',caseDraftImportLoaded:'Файл редакторға жүктелді. Растау күйі көшірілмейді; сақтау және жаңа сарапшылық тексеру қажет.',caseDraftImportInvalid:'JSON файлы жарамсыз, тым үлкен немесе қолжетімсіз кейстің деректерін қамтиды.',caseDraftPayload:'KZ / RU / EN мазмұны (JSON)',caseDraftJsonHelp:'Өрістер: category, law, title, desc, options, formats, correct, explanation. 30 000 байтқа дейін.',caseDraftSave:'Жаңа нұсқаны сақтау',caseDraftArchive:'Мұрағатқа',caseDraftHistory:'Нұсқалар тарихы',caseDraftSaved:'Жаңа черновик нұсқасы сақталды.',caseDraftArchived:'Черновик мұрағатталды.',caseDraftRestored:'Таңдалған нұсқа жаңа черновик ретінде қалпына келтірілді.',caseDraftLoaded:'Черновиктер жүктелді.',caseDraftEmpty:'Черновиктер жоқ.',caseDraftInvalid:'Кейбір өрістер жарамсыз. ИИН сияқты 12 таңбалы санды енгізбеңіз.',caseDraftUnavailable:'Черновиктерді жүктеу не сақтау мүмкін болмады. Құқықты және MFA сессиясын тексеріңіз.',caseDraftConflict:'Черновик басқа жерде жаңартылған. Тарихты қайта жүктеп көріңіз.',caseDraftArchiveConfirm:'Осы черновикті мұрағатқа жіберу керек пе?',caseDraftRestore:'Осы нұсқаны қалпына келтіру',caseDraftRevision:'Нұсқа',caseDraftArchivedState:'Мұрағатталған',caseDraftActiveState:'Черновик',caseDraftCompare:'Ағымдағы нұсқамен салыстыру',caseDraftCompareTitle:'Нұсқаларды салыстыру',caseDraftCompareEmpty:'Өзгеріс жоқ.',caseDraftComparePrevious:'Таңдалған нұсқа',caseDraftCompareCurrent:'Редактордағы ағымдағы нұсқа',caseDraftSubmitReview:'Сарапшыға тексеруге жіберу',caseDraftReviewSaveFirst:'Алдымен ағымдағы нұсқаны сақтаңыз.',caseDraftReviewTitle:'Сараптамалық тексеру',caseDraftReviewIntro:'Мақұлдау нұсқаны тек бекітеді; сайтқа жарияламайды.',caseDraftReviewNone:'Тексеруге жіберілген нұсқалар жоқ.',caseDraftReviewPending:'Тексеруде',caseDraftReviewApproved:'Мақұлданды',caseDraftReviewChangesRequested:'Түзету керек',caseDraftReviewApprove:'Мақұлдау',caseDraftReviewRequestChanges:'Түзетуді сұрау',caseDraftReviewNotePrompt:'Түсініктеме (кемінде 10 таңба; ИИН енгізбеңіз)',caseDraftReviewInvalidNote:'ИИН сияқты 12 таңбалы нөмірді түсініктемеге енгізбеңіз.',caseDraftReviewApproveConfirm:'Осы нұсқаны мақұлдайсыз ба?',caseDraftReviewSubmitted:'Нұсқа сарапшыға жіберілді.',caseDraftReviewApprovedStatus:'Нұсқа мақұлданды.',caseDraftReviewChangesStatus:'Түзетулер сұралды.',caseDraftReviewError:'Тексеру әрекетін орындау мүмкін болмады.',caseDraftReviewStale:'Бұл нұсқа ескірген. Соңғы нұсқаны жіберіңіз.' });
  Object.assign(copy.ru, { caseDraftOpen:'Черновики кейсов',caseDraftTitle:'Рабочее пространство черновиков кейсов',caseDraftIntro:'Черновики и история версий хранятся отдельно. Они не меняют опубликованные кейсы и учебный прогресс, а также не передаются ИИ.',caseDraftClose:'К проверке каталога',caseDraftSelect:'Черновик',caseDraftNone:'Новый черновик',caseDraftSource:'Начать с опубликованного кейса',caseDraftBlank:'Пустая основа',caseDraftNew:'Новый',caseDraftImport:'Импорт JSON',caseDraftImportConfirm:'Файл заменит текущее содержимое редактора. Продолжить?',caseDraftImportLoaded:'Файл загружен в редактор. Одобрение не переносится; сохраните новую версию и отправьте её на повторную проверку.',caseDraftImportInvalid:'JSON-файл повреждён, слишком велик или содержит данные недоступного кейса.',caseDraftPayload:'Содержимое на KZ / RU / EN (JSON)',caseDraftJsonHelp:'Поля: category, law, title, desc, options, formats, correct, explanation. До 30 000 байт.',caseDraftSave:'Сохранить новую версию',caseDraftArchive:'В архив',caseDraftHistory:'История версий',caseDraftSaved:'Новая версия черновика сохранена.',caseDraftArchived:'Черновик отправлен в архив.',caseDraftRestored:'Выбранная версия восстановлена как новый черновик.',caseDraftLoaded:'Черновики загружены.',caseDraftEmpty:'Черновиков пока нет.',caseDraftInvalid:'Проверьте поля. Не добавляйте 12-значные числа, похожие на ИИН.',caseDraftUnavailable:'Не удалось загрузить или сохранить черновики. Проверьте права и MFA-сессию.',caseDraftConflict:'Черновик изменился в другой сессии. Обновите историю и повторите действие.',caseDraftArchiveConfirm:'Переместить этот черновик в архив?',caseDraftRestore:'Восстановить эту версию',caseDraftRevision:'Версия',caseDraftArchivedState:'В архиве',caseDraftActiveState:'Черновик',caseDraftCompare:'Сравнить с текущей версией',caseDraftCompareTitle:'Сравнение версий',caseDraftCompareEmpty:'Изменений нет.',caseDraftComparePrevious:'Выбранная версия',caseDraftCompareCurrent:'Текущая версия в редакторе',caseDraftSubmitReview:'Отправить эксперту на проверку',caseDraftReviewSaveFirst:'Сначала сохраните текущую версию.',caseDraftReviewTitle:'Экспертное согласование',caseDraftReviewIntro:'Согласование фиксирует решение по версии, но не публикует её на сайте.',caseDraftReviewNone:'Версий, отправленных на проверку, пока нет.',caseDraftReviewPending:'На проверке',caseDraftReviewApproved:'Согласовано',caseDraftReviewChangesRequested:'Нужны правки',caseDraftReviewApprove:'Согласовать',caseDraftReviewRequestChanges:'Запросить правки',caseDraftReviewNotePrompt:'Комментарий (не менее 10 символов; без ИИН)',caseDraftReviewInvalidNote:'Не включайте в комментарий 12-значные номера, похожие на ИИН.',caseDraftReviewApproveConfirm:'Согласовать эту версию?',caseDraftReviewSubmitted:'Версия отправлена эксперту.',caseDraftReviewApprovedStatus:'Версия согласована.',caseDraftReviewChangesStatus:'Правки запрошены.',caseDraftReviewError:'Не удалось выполнить действие согласования.',caseDraftReviewStale:'Эта версия устарела. Отправьте на проверку последнюю версию.' });
  Object.assign(copy.en, { caseDraftOpen:'Case drafts',caseDraftTitle:'Case draft workspace',caseDraftIntro:'Drafts and revision history are stored separately. They do not change published cases or learning progress and are never sent to AI.',caseDraftClose:'Back to catalog review',caseDraftSelect:'Draft',caseDraftNone:'New draft',caseDraftSource:'Start from a published case',caseDraftBlank:'Blank draft',caseDraftNew:'New',caseDraftImport:'Import JSON',caseDraftImportConfirm:'This file will replace the editor contents. Continue?',caseDraftImportLoaded:'File loaded in the editor. Approval is not carried over; save a new revision and submit it for review again.',caseDraftImportInvalid:'The JSON file is invalid, too large, or refers to an unavailable case.',caseDraftPayload:'KZ / RU / EN content (JSON)',caseDraftJsonHelp:'Fields: category, law, title, desc, options, formats, correct, explanation. Up to 30,000 bytes.',caseDraftSave:'Save new revision',caseDraftArchive:'Archive',caseDraftHistory:'Revision history',caseDraftSaved:'New draft revision saved.',caseDraftArchived:'Draft archived.',caseDraftRestored:'Selected revision restored as a new draft.',caseDraftLoaded:'Drafts loaded.',caseDraftEmpty:'There are no drafts yet.',caseDraftInvalid:'Check the fields. Do not enter 12-digit numbers resembling a national ID.',caseDraftUnavailable:'Could not load or save drafts. Check access and the MFA session.',caseDraftConflict:'The draft changed in another session. Reload its history and try again.',caseDraftArchiveConfirm:'Move this draft to the archive?',caseDraftRestore:'Restore this revision',caseDraftRevision:'Revision',caseDraftArchivedState:'Archived',caseDraftActiveState:'Draft',caseDraftCompare:'Compare with current version',caseDraftCompareTitle:'Version comparison',caseDraftCompareEmpty:'No changes.',caseDraftComparePrevious:'Selected version',caseDraftCompareCurrent:'Current version in editor',caseDraftSubmitReview:'Submit for expert review',caseDraftReviewSaveFirst:'Save the current version first.',caseDraftReviewTitle:'Expert review',caseDraftReviewIntro:'Approval records a decision for this revision; it does not publish it on the site.',caseDraftReviewNone:'No revisions have been submitted for review yet.',caseDraftReviewPending:'Pending review',caseDraftReviewApproved:'Approved',caseDraftReviewChangesRequested:'Changes requested',caseDraftReviewApprove:'Approve',caseDraftReviewRequestChanges:'Request changes',caseDraftReviewNotePrompt:'Comment (at least 10 characters; do not include national ID numbers)',caseDraftReviewInvalidNote:'Do not include a 12-digit national ID number in the comment.',caseDraftReviewApproveConfirm:'Approve this revision?',caseDraftReviewSubmitted:'Revision submitted for expert review.',caseDraftReviewApprovedStatus:'Revision approved.',caseDraftReviewChangesStatus:'Changes requested.',caseDraftReviewError:'Could not complete the review action.',caseDraftReviewStale:'This revision is out of date. Submit the latest revision.' });
  Object.assign(copy.kk, { caseDraftCategory:'Санат',caseDraftCategoryNone:'Санатты таңдаңыз',caseDraftLaw:'Құқықтық негіз',caseDraftCorrect:'Дұрыс жауап',caseDraftFormats:'Жаттығу форматы',caseDraftFormatChoice:'Жауапты таңдау',caseDraftFormatGuided:'Кезең-кезеңімен талдау',caseDraftFormatDocument:'Құжатпен жұмыс',caseDraftFormatBranching:'Тармақталған сценарий',caseDraftKk:'Қазақша (KZ)',caseDraftRu:'Русский (RU)',caseDraftEn:'English (EN)',caseDraftTitleLabel:'Кейс тақырыбы',caseDraftDescription:'Жағдай',caseDraftOptions:'Жауап нұсқалары',caseDraftExplanation:'Жауаптың түсіндірмесі',caseDraftPreview:'Алдын ала қарау',caseDraftFormHelp:'Әр тілді жеке толтырыңыз. Черновик жарияланбайды.',caseDraftAnswerPreview:'Дұрыс жауап: {letter}',caseDraftNoPreview:'Мәтінді енгізгенде алдын ала қарау осында көрінеді.',caseDraftLocaleLabel:'Черновик тілі' });
  Object.assign(copy.ru, { caseDraftCategory:'Категория',caseDraftCategoryNone:'Выберите категорию',caseDraftLaw:'Правовая основа',caseDraftCorrect:'Правильный ответ',caseDraftFormats:'Формат упражнения',caseDraftFormatChoice:'Выбор ответа',caseDraftFormatGuided:'Пошаговый разбор',caseDraftFormatDocument:'Работа с документом',caseDraftFormatBranching:'Сценарий с ветвлением',caseDraftKk:'Қазақша (KZ)',caseDraftRu:'Русский (RU)',caseDraftEn:'English (EN)',caseDraftTitleLabel:'Заголовок кейса',caseDraftDescription:'Ситуация',caseDraftOptions:'Варианты ответа',caseDraftExplanation:'Пояснение ответа',caseDraftPreview:'Предпросмотр',caseDraftFormHelp:'Заполняйте каждый язык отдельно. Черновик не публикуется.',caseDraftAnswerPreview:'Правильный ответ: {letter}',caseDraftNoPreview:'Предпросмотр появится здесь по мере заполнения.',caseDraftLocaleLabel:'Язык черновика' });
  Object.assign(copy.en, { caseDraftCategory:'Category',caseDraftCategoryNone:'Choose a category',caseDraftLaw:'Legal basis',caseDraftCorrect:'Correct answer',caseDraftFormats:'Exercise formats',caseDraftFormatChoice:'Choose an answer',caseDraftFormatGuided:'Guided analysis',caseDraftFormatDocument:'Work with a document',caseDraftFormatBranching:'Branching scenario',caseDraftKk:'Қазақша (KZ)',caseDraftRu:'Русский (RU)',caseDraftEn:'English (EN)',caseDraftTitleLabel:'Case title',caseDraftDescription:'Scenario',caseDraftOptions:'Answer options',caseDraftExplanation:'Answer explanation',caseDraftPreview:'Preview',caseDraftFormHelp:'Fill each language separately. The draft is not published.',caseDraftAnswerPreview:'Correct answer: {letter}',caseDraftNoPreview:'A preview will appear here as you enter the content.',caseDraftLocaleLabel:'Draft language' });
  Object.assign(copy.kk, { legalIndexReviewTitle:'Ресми ресурстар каталогын шолу',legalIndexReviewIntro:'Жария сілтемелер, олардың қауіпсіз ашылуы, KZ/RU/EN мәтіндері және сыртқы қызметтер туралы хабарламалар тексеріледі. Сыртқы сайттардың қолжетімділігі тексерілмейді.',legalIndexReviewOpen:'Ресурстар каталогын тексеру',legalIndexReviewClose:'Модульдерге оралу',legalIndexReviewRefresh:'Қайта тексеру',legalIndexReviewLoading:'Жария ресурстар каталогы тексерілуде…',legalIndexReviewReady:'Жария каталогтың бастапқы тексеруі аяқталды.',legalIndexReviewIncomplete:'Каталогтың кейбір талаптары табылмады.',legalIndexReviewUnavailable:'Модуль құқығын немесе жария каталогты тексеру мүмкін болмады.',legalIndexCount:'Каталогтағы ресми ресурстар',legalIndexOfficial:'HTTPS және рұқсат етілген домендер',legalIndexLocales:'KZ/RU/EN атаулары мен сипаттамалары',legalIndexLinkSafety:'Сыртқы сілтемені қауіпсіз ашу',legalIndexNotice:'Сыртқы оператор туралы ескерту',legalIndexPrivacy:'Құпиялық шекарасы' });
  Object.assign(copy.ru, { legalIndexReviewTitle:'Проверка каталога официальных ресурсов',legalIndexReviewIntro:'Проверяются опубликованные ссылки, безопасное открытие, тексты KZ/RU/EN и уведомления о сторонних сервисах. Доступность внешних сайтов не проверяется.',legalIndexReviewOpen:'Проверить каталог ресурсов',legalIndexReviewClose:'К модулям',legalIndexReviewRefresh:'Проверить снова',legalIndexReviewLoading:'Проверяем опубликованный каталог…',legalIndexReviewReady:'Базовая проверка опубликованного каталога завершена.',legalIndexReviewIncomplete:'Некоторые требования каталога не найдены.',legalIndexReviewUnavailable:'Не удалось проверить право модуля или опубликованный каталог.',legalIndexCount:'Ресурсов в каталоге',legalIndexOfficial:'HTTPS и разрешённые домены',legalIndexLocales:'Названия и описания KZ/RU/EN',legalIndexLinkSafety:'Безопасное открытие внешних ссылок',legalIndexNotice:'Уведомление о стороннем операторе',legalIndexPrivacy:'Граница приватности' });
  Object.assign(copy.en, { legalIndexReviewTitle:'Official resources catalog review',legalIndexReviewIntro:'Checks published links, safe external opening, KZ/RU/EN copy, and third-party service notices. External site availability is not checked.',legalIndexReviewOpen:'Review resources catalog',legalIndexReviewClose:'Back to modules',legalIndexReviewRefresh:'Check again',legalIndexReviewLoading:'Checking the published catalog…',legalIndexReviewReady:'The baseline review of the published catalog is complete.',legalIndexReviewIncomplete:'Some catalog requirements were not found.',legalIndexReviewUnavailable:'Could not verify module access or the published catalog.',legalIndexCount:'Resources in catalog',legalIndexOfficial:'HTTPS and allowed domains',legalIndexLocales:'KZ/RU/EN titles and descriptions',legalIndexLinkSafety:'Safe external link opening',legalIndexNotice:'Third-party operator notice',legalIndexPrivacy:'Privacy boundary' });
  Object.assign(copy.kk, { securityReviewTitle:'Жария қауіпсіздік бастапқы шолуы',securityReviewIntro:'Жария конфигурация, AI келісімі, ЖСН-ді жібермеу және әкімшілік беттің офлайн кэшке түспеуі тексеріледі. Бұл Supabase базасын немесе барлық іске қосылған ортаны аудиттен өткізбейді.',securityReviewOpen:'Қауіпсіздік бастапқы шолуы',securityReviewClose:'Модульдерге оралу',securityReviewRefresh:'Қайта тексеру',securityReviewLoading:'Жария қауіпсіздік белгілері тексерілуде…',securityReviewReady:'Жария бастапқы тексеру аяқталды.',securityReviewIncomplete:'Кейбір жария қауіпсіздік белгілері табылмады.',securityReviewUnavailable:'Модуль құқығын немесе жария файлдарды тексеру мүмкін болмады.',securityConfig:'Жария клиент конфигурациясы',securityKeys:'Құпия сервер кілттері клиентте жоқ',securityConsent:'Үш тілдегі AI келісімі',securityIin:'ЖСН-ге ұқсас нөмірді AI-ға жібермеу',securityOffline:'Әкімшілік және кіру беттері кэштен тыс',securityScope:'Тек шектелген жария бастапқы файлдар оқылды. Бұл дерекқор/RLS, Auth параметрлері, сервер функциялары, жауап тақырыптары немесе толық runtime пен сыртқы сервистер аудиті емес.' });
  Object.assign(copy.ru, { securityReviewTitle:'Проверка публичных признаков безопасности',securityReviewIntro:'Проверяются публичная конфигурация, согласие для AI, блокировка ИИН-подобных номеров и исключение админ-страницы из офлайн-кэша. Это не аудит базы Supabase или всех работающих сред.',securityReviewOpen:'Проверить основы безопасности',securityReviewClose:'К модулям',securityReviewRefresh:'Проверить снова',securityReviewLoading:'Проверяем публичные признаки безопасности…',securityReviewReady:'Публичная базовая проверка завершена.',securityReviewIncomplete:'Некоторые публичные признаки безопасности не найдены.',securityReviewUnavailable:'Не удалось проверить право модуля или публичные файлы.',securityConfig:'Публичная клиентская конфигурация',securityKeys:'Секретных серверных ключей нет в клиенте',securityConsent:'Согласие для AI на трёх языках',securityIin:'Блокировка отправки ИИН-подобного номера в AI',securityOffline:'Админ-страница и вход исключены из кэша',securityScope:'Читается только ограниченный набор публичных исходников. Это не аудит базы/RLS, настроек Auth, серверных функций, HTTP-заголовков, полного runtime или внешних сервисов.' });
  Object.assign(copy.en, { securityReviewTitle:'Public security baseline review',securityReviewIntro:'Checks public configuration, AI consent, the IIN-like number guard, and exclusion of the admin page from the offline cache. It does not audit the Supabase database or every running environment.',securityReviewOpen:'Review security baseline',securityReviewClose:'Back to modules',securityReviewRefresh:'Check again',securityReviewLoading:'Checking public security signals…',securityReviewReady:'The public baseline review is complete.',securityReviewIncomplete:'Some public security signals were not found.',securityReviewUnavailable:'Could not verify module access or public files.',securityConfig:'Public client configuration',securityKeys:'No privileged server key in the client',securityConsent:'AI consent in all three languages',securityIin:'Block IIN-like numbers before AI submission',securityOffline:'Admin and sign-in pages excluded from cache',securityScope:'Only a fixed set of public source files is read. This is not an audit of database/RLS, Auth settings, server functions, HTTP headers, full runtime, or external services.' });
  Object.assign(copy.kk, { shieldReviewTitle:'LEGAL SHIELD мазмұнының шолуы',shieldReviewIntro:'Жарияланған қауіпсіздік парағының тілдерін, өзіндік тексеруін, 8 жаттығуын және қорытынды бағалауын, ресми сілтемелерін және деректер шекарасын тексереді. Бұл сыртқы сайттарды немесе заңдық дұрыстықты тексермейді.',shieldReviewOpen:'LEGAL SHIELD шолу',shieldReviewClose:'Модульдерге оралу',shieldReviewRefresh:'Қайта тексеру',shieldReviewLoading:'LEGAL SHIELD ашық деректері тексерілуде…',shieldReviewReady:'LEGAL SHIELD бастапқы шолуы аяқталды.',shieldReviewIncomplete:'Кейбір ашық тексеру белгілері табылмады.',shieldReviewUnavailable:'Модуль құқығын немесе жария SHIELD деректерін тексеру мүмкін болмады.',shieldPageStructure:'Оқу бетінің құрылымы',shieldLocales:'KZ/RU/EN мәтіндерінің толықтығы',shieldChecklist:'Өзіндік тексеру тармақтары',shieldScenarios:'Күмәнді жағдай сценарийлері',shieldDrills:'Қауіпсіздік жаттығулары',shieldAssessment:'Қорытынды өзіндік тексеру',shieldOfficialLinks:'Ресми дереккөз сілтемелері',shieldPrivacy:'Еркін мәтінсіз және дерек сақтамайтын шекара',shieldAccessibility:'Қолжетімді басқару және бейімделгіш стильдер',shieldScope:'Жария HTML, CSS, сценарий және жаттығулар модулі тексеріледі. Бұл нақты құрылғыдағы толық тексеру немесе құқықтық сараптама емес.' });
  Object.assign(copy.ru, { shieldReviewTitle:'Обзор содержания LEGAL SHIELD',shieldReviewIntro:'Проверяет языки опубликованной памятки, восемь упражнений, итоговую самопроверку и официальные ссылки и границы работы с данными. Доступность внешних сайтов и юридическая точность здесь не проверяются.',shieldReviewOpen:'Проверить LEGAL SHIELD',shieldReviewClose:'К модулям',shieldReviewRefresh:'Проверить снова',shieldReviewLoading:'Проверяем открытые материалы LEGAL SHIELD…',shieldReviewReady:'Базовый обзор LEGAL SHIELD завершён.',shieldReviewIncomplete:'Некоторые признаки опубликованной памятки не найдены.',shieldReviewUnavailable:'Не удалось проверить право модуля или опубликованные материалы SHIELD.',shieldPageStructure:'Структура учебной страницы',shieldLocales:'Полнота текстов KZ/RU/EN',shieldChecklist:'Пункты самопроверки',shieldScenarios:'Сценарии подозрительных ситуаций',shieldDrills:'Учебные ситуации безопасности',shieldAssessment:'Итоговая самопроверка',shieldOfficialLinks:'Ссылки на официальные источники',shieldPrivacy:'Нет свободного текста и сохранения данных',shieldAccessibility:'Доступные элементы и адаптивные стили',shieldScope:'Проверяются опубликованные HTML, CSS, скрипт и модуль упражнений. Это не полный тест на устройстве и не юридическая экспертиза.' });
  Object.assign(copy.en, { shieldReviewTitle:'LEGAL SHIELD content review',shieldReviewIntro:'Checks the published guide’s languages, eight drills, final self-assessment, and official links, and data boundaries. External-site availability and legal accuracy are not checked.',shieldReviewOpen:'Review LEGAL SHIELD',shieldReviewClose:'Back to modules',shieldReviewRefresh:'Check again',shieldReviewLoading:'Checking public LEGAL SHIELD sources…',shieldReviewReady:'The LEGAL SHIELD baseline review is complete.',shieldReviewIncomplete:'Some published guide indicators were not found.',shieldReviewUnavailable:'Could not verify module access or published SHIELD sources.',shieldPageStructure:'Learning page structure',shieldLocales:'KZ/RU/EN text completeness',shieldChecklist:'Self-check items',shieldScenarios:'Suspicious-situation scenarios',shieldDrills:'Safety practice drills',shieldAssessment:'Digital safety self-assessment',shieldOfficialLinks:'Official source links',shieldPrivacy:'No free text or data storage',shieldAccessibility:'Accessible controls and responsive styles',shieldScope:'The published HTML, CSS, script, and exercise module are checked. This is not a full device test or legal review.' });
  Object.assign(copy.kk, { roleCatalogTitle:'Әкімші рөлдерінің анықтамалығы',roleCatalogIntro:'12 бекітілген рөлдің міндеттері. Қолжетімділік өзгерістері тәуелсіз OWNER тексеруінен кейін ғана күшіне енеді.',roleCatalogOpen:'Рөлдер анықтамалығы',roleCatalogClose:'Модульдерге оралу',roleCatalogRefresh:'Қайта тексеру',roleCatalogLoading:'Рөлдер модуліне қолжетімділік тексерілуде…',roleCatalogReady:'12 бекітілген рөлдің анықтамалық сипаттамалары көрсетілді.',roleCatalogUnavailable:'Модуль құқығын немесе рөлдер анықтамалығын жүктеу мүмкін болмады.',roleOwnerScope:'Жоғары басқару; жоғары деңгейдегі әкімшілерді тағайындау; маңызды өзгерістерді бекіту.',roleSuperAdminScope:'Берілген өкілеттік шегінде күнделікті операцияларды басқару.',roleSystemAdminScope:'Техникалық баптаулар, диагностика, мониторинг және қызмет көрсету.',roleSecurityAdminScope:'Қолжетімділікті, аудитті және инциденттерді бақылау; күмәнді белсенділікті шектеу.',roleContentAdminScope:'Кейстер, курстар, құжаттар және жарияланымдар.',roleEducationAdminScope:'Оқу бағдарламалары, емтихандар, сертификаттар және іс-шаралар.',roleLegalExpertScope:'Құқықтық дұрыстықты тексеру және жарияланымдарды келісу.',roleAiAdminScope:'AI баптаулары, лимиттер, сапа және шығындар.',roleModeratorScope:'Шағымдар, өтініштер және пайдаланушы контенті.',roleSupportAdminScope:'Қажеттен тыс деректерге қол жеткізбей көмек көрсету.',roleAnalystScope:'Рұқсат етілген статистика және иесіздендірілген есептер.',roleAuditorScope:'Әрекет журналдарын өзгеріс енгізбей қарау.' });
  Object.assign(copy.ru, { roleCatalogTitle:'Справочник административных ролей',roleCatalogIntro:'Обязанности 12 утверждённых ролей. Изменения доступа вступают в силу только после независимого подтверждения OWNER.',roleCatalogOpen:'Справочник ролей',roleCatalogClose:'К модулям',roleCatalogRefresh:'Проверить снова',roleCatalogLoading:'Проверяем доступ к модулю ролей…',roleCatalogReady:'Показаны справочные описания 12 утверждённых ролей.',roleCatalogUnavailable:'Не удалось проверить право модуля или загрузить справочник ролей.',roleOwnerScope:'Высшее управление; назначение администраторов высшего уровня; утверждение критических изменений.',roleSuperAdminScope:'Операционная деятельность в пределах предоставленных полномочий.',roleSystemAdminScope:'Технические настройки, диагностика, мониторинг и обслуживание.',roleSecurityAdminScope:'Доступ, аудит и инциденты; ограничение подозрительной активности.',roleContentAdminScope:'Кейсы, курсы, документы и публикации.',roleEducationAdminScope:'Учебные программы, экзамены, сертификаты и мероприятия.',roleLegalExpertScope:'Проверка правовой достоверности и согласование публикаций.',roleAiAdminScope:'Настройки AI, лимиты, качество и расходы.',roleModeratorScope:'Жалобы, обращения и пользовательский контент.',roleSupportAdminScope:'Помощь без избыточного доступа к данным.',roleAnalystScope:'Разрешённая статистика и обезличенные отчёты.',roleAuditorScope:'Просмотр журналов действий без внесения изменений.' });
  Object.assign(copy.en, { roleCatalogTitle:'Administrative role reference',roleCatalogIntro:'Responsibilities for the 12 approved roles. Access changes take effect only after an independent OWNER approval.',roleCatalogOpen:'View role reference',roleCatalogClose:'Back to modules',roleCatalogRefresh:'Check again',roleCatalogLoading:'Checking access to the role module…',roleCatalogReady:'The reference descriptions for all 12 approved roles are shown.',roleCatalogUnavailable:'Could not verify module access or load the role reference.',roleOwnerScope:'Highest-level governance; appointing senior administrators; approving critical changes.',roleSuperAdminScope:'Day-to-day operations within the authority granted.',roleSystemAdminScope:'Technical settings, diagnostics, monitoring, and maintenance.',roleSecurityAdminScope:'Access, audit, and incidents; restricting suspicious activity.',roleContentAdminScope:'Cases, courses, documents, and publications.',roleEducationAdminScope:'Education programs, exams, certificates, and events.',roleLegalExpertScope:'Reviewing legal accuracy and approving publications.',roleAiAdminScope:'AI configuration, quotas, quality, and costs.',roleModeratorScope:'Complaints, reports, and user-generated content.',roleSupportAdminScope:'Providing help without excessive access to data.',roleAnalystScope:'Permitted statistics and anonymized reports.',roleAuditorScope:'Reviewing activity logs without changing them.' });
  Object.assign(copy.kk, { userManagementTitle:'Аккаунттарды басқару',userManagementIntro:'Тек аккаунт ID бойынша іздеу. Электрондық пошта, ЖСН, метадеректер мен оқу жазбалары көрсетілмейді.',userManagementOpen:'Аккаунтты іздеу',userManagementClose:'Модульдерге оралу',userManagementSearchLabel:'Аккаунт ID · UUID',userManagementSearchPlaceholder:'00000000-0000-0000-0000-000000000000',userManagementSearchButton:'Іздеу',userManagementLoading:'Қорғалған аккаунт мәліметі сұралуда…',userManagementReady:'Аккаунт табылды.',userManagementNotFound:'Бұл ID бойынша аккаунт табылмады.',userManagementInvalid:'Жарамды UUID енгізіңіз.',userManagementUnavailable:'Қолжетімділікті немесе аккаунт мәліметін тексеру мүмкін болмады.',userManagementAccessDenied:'Бұл құралға OWNER рөлі, USER MANAGEMENT рұқсаты және расталған екі факторлы кіру қажет. 100 аккаунтты оқу режимінде тексеруге болады.',userManagementSessionRequired:'Әкімші сессиясының мерзімі аяқталды. Қайта кіріп, аккаунтты қайта тексеріңіз.',userManagementAccountId:'Аккаунт ID',userManagementCreated:'Тіркелген күні',userManagementEmailStatus:'Электрондық пошта күйі',userManagementConfirmed:'Расталған',userManagementUnconfirmed:'Расталмаған',userManagementRestriction:'Аккаунт шектеуі',userManagementRestricted:'Белсенді',userManagementUnrestricted:'Белсенді шектеу жоқ',userManagementScope:'Тек нақты ID бойынша іздеу қолжетімді. Іздеу ИИН-ді, пошта мекенжайын не басқа адамдардың аккаунттарын тізімдемейді.' });
  Object.assign(copy.ru, { userManagementTitle:'Управление аккаунтами',userManagementIntro:'Поиск только по ID аккаунта. Email, ИИН, метаданные и учебные записи не показываются.',userManagementOpen:'Найти аккаунт',userManagementClose:'К модулям',userManagementSearchLabel:'ID аккаунта · UUID',userManagementSearchPlaceholder:'00000000-0000-0000-0000-000000000000',userManagementSearchButton:'Найти',userManagementLoading:'Запрашиваем защищённые сведения аккаунта…',userManagementReady:'Аккаунт найден.',userManagementNotFound:'Аккаунт с таким ID не найден.',userManagementInvalid:'Введите корректный UUID.',userManagementUnavailable:'Не удалось проверить доступ или получить сведения аккаунта.',userManagementAccessDenied:'Для этого инструмента нужны роль OWNER, доступ к USER MANAGEMENT и подтверждённый второй фактор. 100 аккаунтов можно проверить в учебном режиме.',userManagementSessionRequired:'Сессия администратора истекла. Войдите заново и повторите проверку аккаунта.',userManagementAccountId:'ID аккаунта',userManagementCreated:'Дата регистрации',userManagementEmailStatus:'Статус электронной почты',userManagementConfirmed:'Подтверждена',userManagementUnconfirmed:'Не подтверждена',userManagementRestriction:'Ограничение аккаунта',userManagementRestricted:'Действует',userManagementUnrestricted:'Активного ограничения нет',userManagementScope:'Доступен только поиск по точному ID. ИИН, адреса почты и список аккаунтов не показываются.' });
  Object.assign(copy.en, { userManagementTitle:'Account management',userManagementIntro:'Search by account ID only. Email addresses, IIN, metadata, and learning records are not shown.',userManagementOpen:'Find an account',userManagementClose:'Back to modules',userManagementSearchLabel:'Account ID · UUID',userManagementSearchPlaceholder:'00000000-0000-0000-0000-000000000000',userManagementSearchButton:'Search',userManagementLoading:'Requesting protected account details…',userManagementReady:'Account found.',userManagementNotFound:'No account was found for this ID.',userManagementInvalid:'Enter a valid UUID.',userManagementUnavailable:'Could not verify access or load account details.',userManagementAccessDenied:'This tool requires the OWNER role, USER MANAGEMENT access, and verified two-factor sign-in. You can test the 100 accounts in training mode.',userManagementSessionRequired:'Your administrator session expired. Sign in again and retry the account lookup.',userManagementAccountId:'Account ID',userManagementCreated:'Created on',userManagementEmailStatus:'Email status',userManagementConfirmed:'Confirmed',userManagementUnconfirmed:'Not confirmed',userManagementRestriction:'Account restriction',userManagementRestricted:'Active',userManagementUnrestricted:'No active restriction',userManagementScope:'Only exact ID lookup is available. IIN, email addresses, and account lists are not shown.' });
  Object.assign(copy.kk, { userManagementAccessDenied:'Қазіргі сессияның рұқсаты расталмады. Дұрыс аккаунтпен қайта кіріп, TOTP кодын растаңыз және бетті жаңартыңыз.',userManagementModuleRequired:'Бұл сессияда USER MANAGEMENT рұқсаты расталмады. Қажетті модуль рұқсатын тексеріңіз.',userManagementOwnerRequired:'Бұл сессияда USER MANAGEMENT үшін OWNER құқығы расталмады. Қажет болса, басқа OWNER ACCESS CENTER арқылы рұқсатты тексерсін.' });
  Object.assign(copy.ru, { userManagementAccessDenied:'Для этого инструмента нужны OWNER, доступ USER MANAGEMENT и сессия с подтверждённым TOTP. Войдите на сайт под нужным аккаунтом заново и обновите страницу.',userManagementModuleRequired:'В текущей сессии не подтверждён доступ USER MANAGEMENT. Проверьте разрешение модуля.',userManagementOwnerRequired:'В текущей сессии не подтверждено право OWNER для USER MANAGEMENT. При необходимости попросите другого OWNER проверить доступ через ACCESS CENTER.' });
  Object.assign(copy.en, { userManagementAccessDenied:'This tool requires OWNER, USER MANAGEMENT access, and a TOTP-verified session. Sign in to this site again with the intended account, complete TOTP, and reload.',userManagementModuleRequired:'USER MANAGEMENT access was not confirmed for this session. Check the module permission.',userManagementOwnerRequired:'OWNER access for USER MANAGEMENT was not confirmed for this session. If needed, ask another OWNER to review it in ACCESS CENTER.' });
  Object.assign(copy.kk, { roleAccessTitle:'Қолжетімділікті өзгерту өтінімдері',roleAccessIntro:'Әр өзгерісті басқа OWNER тәуелсіз түрде бекітуі керек. Өтінім беруші өзіне құқық бере алмайды немесе өз өтінімін мақұлдай алмайды. Бұл бетте тек аккаунт UUID-і көрсетіледі; ЖСН мен email сұралмайды.',roleAccessTarget:'Аккаунт UUID-і',roleAccessAction:'Әрекет',roleAccessGrant:'Құқық беруді сұрау',roleAccessRevoke:'Құқықты қайтаруды сұрау',roleAccessRole:'Рөл',roleAccessModule:'Сіздің құқықтарыңыз шегіндегі модуль',roleAccessExpiry:'Қолжетімділік мерзімі',roleAccessReason:'Негіздеме',roleReasonDelegation:'Рөлді беру',roleReasonTemporary:'Уақытша қолжетімділік',roleReasonChange:'Қолжетімділікті өзгерту',roleAccessIdentityConfirm:'UUID-ді аккаунт иесімен бөлек тексергенімді растаймын. ЖСН пайдаланылмайды.',roleAccessSubmit:'Тәуелсіз тексеруге жіберу',roleAccessCurrent:'Қолданыстағы рұқсаттар',roleAccessRequestsTitle:'Өтінімдер',roleAccessAuditTitle:'Қолжетімділік журналы',roleAccessLoading:'Қолжетімділік деректері жүктелуде…',roleAccessReady:'Рөлдер мен қолжетімділік деректері жаңартылды.',roleAccessNoModules:'Сервер мақұлдаған модульдер табылмады.',roleAccessGrantRestricted:'Белсенді OWNER рұқсатынсыз ағымдағы рұқсаттар көрсетілмейді.',roleAccessAuditRestricted:'Журнал тек OWNER рөліне қолжетімді.',roleAccessEmptyGrants:'Белсенді рұқсаттар табылмады.',roleAccessEmptyRequests:'Өтінімдер жоқ.',roleAccessEmptyAudit:'Журналда жазбалар жоқ.',roleAccessExpires:'Дейін',roleAccessPending:'Күтуде',roleAccessApproved:'Мақұлданды',roleAccessRejected:'Қабылданбады',roleAccessCancelled:'Кері қайтарылды',roleAccessApprove:'Мақұлдау',roleAccessReject:'Қабылдамау',roleAccessCancel:'Өтінімді қайтару',roleAccessActionGrant:'Құқық беру',roleAccessActionRevoke:'Құқықты қайтару',roleAccessSubmitted:'Өтінім жіберіліп, тәуелсіз OWNER тексеруін күтуде.',roleAccessDecisionSaved:'Өтінім бойынша шешім сақталды.',roleAccessCancelledNotice:'Өтінім қайтарылды.',roleAccessError:'Қолжетімділік ақпаратын жүктеу немесе сақтау мүмкін болмады.',roleAccessConfirmDecision:'Бұл өтінім бойынша шешімді растаңыз.',roleAccessExpiryRequired:'Өтінім үшін болашақ күн мен уақытты көрсетіңіз.',roleAccessExpired:'Мерзімі аяқталды',roleAccessRequestedAt:'Сұралған уақыт',roleAccessDecidedAt:'Шешім уақыты' });
  Object.assign(copy.ru, { roleAccessTitle:'Заявки на изменение доступа',roleAccessIntro:'Каждое изменение должен независимо подтвердить другой OWNER. Нельзя выдать права себе или подтвердить собственную заявку. На этой странице используется только UUID аккаунта; ИИН и email не запрашиваются.',roleAccessTarget:'UUID аккаунта',roleAccessAction:'Действие',roleAccessGrant:'Запросить выдачу',roleAccessRevoke:'Запросить отзыв',roleAccessRole:'Роль',roleAccessModule:'Модуль в пределах ваших прав',roleAccessExpiry:'Доступ до',roleAccessReason:'Основание',roleReasonDelegation:'Делегирование роли',roleReasonTemporary:'Временный доступ',roleReasonChange:'Изменение доступа',roleAccessIdentityConfirm:'Подтверждаю, что отдельно сверил(а) UUID с владельцем аккаунта. ИИН не используется.',roleAccessSubmit:'Отправить на независимое подтверждение',roleAccessCurrent:'Текущие разрешения',roleAccessRequestsTitle:'Заявки',roleAccessAuditTitle:'Журнал доступа',roleAccessLoading:'Загружаем сведения о доступе…',roleAccessReady:'Сведения о ролях и доступе обновлены.',roleAccessNoModules:'Сервер не вернул доступные модули.',roleAccessGrantRestricted:'Текущие разрешения доступны только OWNER.',roleAccessAuditRestricted:'Журнал доступен только OWNER.',roleAccessEmptyGrants:'Активные разрешения не найдены.',roleAccessEmptyRequests:'Заявок нет.',roleAccessEmptyAudit:'Записей в журнале нет.',roleAccessExpires:'До',roleAccessPending:'Ожидает',roleAccessApproved:'Подтверждена',roleAccessRejected:'Отклонена',roleAccessCancelled:'Отозвана',roleAccessApprove:'Подтвердить',roleAccessReject:'Отклонить',roleAccessCancel:'Отменить заявку',roleAccessActionGrant:'Выдача доступа',roleAccessActionRevoke:'Отзыв доступа',roleAccessSubmitted:'Заявка отправлена и ожидает независимой проверки OWNER.',roleAccessDecisionSaved:'Решение по заявке сохранено.',roleAccessCancelledNotice:'Заявка отменена.',roleAccessError:'Не удалось загрузить или сохранить сведения о доступе.',roleAccessConfirmDecision:'Подтвердите решение по этой заявке.',roleAccessExpiryRequired:'Укажите будущие дату и время для заявки.',roleAccessExpired:'Срок истёк',roleAccessRequestedAt:'Создана',roleAccessDecidedAt:'Решение' });
  Object.assign(copy.en, { roleAccessTitle:'Access change requests',roleAccessIntro:'Another OWNER must independently approve every change. A requester cannot grant access to themself or approve their own request. This page uses account UUID only; it does not ask for an IIN or email.',roleAccessTarget:'Account UUID',roleAccessAction:'Action',roleAccessGrant:'Request a grant',roleAccessRevoke:'Request a revocation',roleAccessRole:'Role',roleAccessModule:'Module within your own access scope',roleAccessExpiry:'Access through',roleAccessReason:'Reason',roleReasonDelegation:'Role delegation',roleReasonTemporary:'Temporary access',roleReasonChange:'Access change',roleAccessIdentityConfirm:'I confirm that I separately checked this UUID with the account holder. No IIN is used.',roleAccessSubmit:'Send for independent approval',roleAccessCurrent:'Current permissions',roleAccessRequestsTitle:'Requests',roleAccessAuditTitle:'Access audit log',roleAccessLoading:'Loading access information…',roleAccessReady:'Role and access information refreshed.',roleAccessNoModules:'No server-approved modules were returned.',roleAccessGrantRestricted:'Only an active OWNER can view current permissions.',roleAccessAuditRestricted:'Only an OWNER can view this audit log.',roleAccessEmptyGrants:'No active permissions were found.',roleAccessEmptyRequests:'No requests found.',roleAccessEmptyAudit:'No audit records found.',roleAccessExpires:'Through',roleAccessPending:'Pending',roleAccessApproved:'Approved',roleAccessRejected:'Rejected',roleAccessCancelled:'Cancelled',roleAccessApprove:'Approve',roleAccessReject:'Reject',roleAccessCancel:'Cancel request',roleAccessActionGrant:'Grant access',roleAccessActionRevoke:'Revoke access',roleAccessSubmitted:'Request sent and waiting for independent OWNER review.',roleAccessDecisionSaved:'The request decision was saved.',roleAccessCancelledNotice:'The request was cancelled.',roleAccessError:'Could not load or save access information.',roleAccessConfirmDecision:'Confirm your decision for this request.',roleAccessExpiryRequired:'Choose a future date and time for this request.',roleAccessExpired:'Expired',roleAccessRequestedAt:'Requested',roleAccessDecidedAt:'Decided' });
  Object.assign(copy.kk, { universityReviewTitle:'LEGAL UNIVERSITY оқу бағытын шолу',universityReviewIntro:'Жария оқу бағытының үш тілін, тек жарияланған кейстермен есептелуін, бағыт сілтемелерін, қолжетімділігі мен дерек шекарасын тексереді. Бұл құқықтық мазмұн сараптамасы емес.',universityReviewOpen:'LEGAL UNIVERSITY шолуы',universityReviewClose:'Модульдерге оралу',universityReviewRefresh:'Қайта тексеру',universityReviewLoading:'LEGAL UNIVERSITY ашық материалдары тексерілуде…',universityReviewReady:'LEGAL UNIVERSITY бастапқы шолуы аяқталды.',universityReviewIncomplete:'Кейбір оқу бағыты белгілері табылмады.',universityReviewUnavailable:'Модуль құқығын немесе жария оқу материалдарын тексеру мүмкін болмады.',universityPageStructure:'Оқу бетінің құрылымы',universityLocales:'KZ/RU/EN толықтығы',universityPublished:'Тек жарияланған кейстер',universityDestinations:'Академия мен кейстерге ішкі сілтемелер',universityTruthful:'Аккредиттеу мен ресми баға туралы нақты ескерту',universityAccessibility:'Қолжетімді басқару',universityResponsive:'Адаптивті стильдер',universityPrivacy:'Аккаунт пен оқу прогресіне қол жеткізбейді',universitySafeRender:'Мәтін қауіпсіз көрсетіледі',universityScope:'Тек бекітілген жария HTML, JS, CSS және оқу деректерінің бастапқы файлы оқылады. Бұл толық мобильді, құқықтық немесе оқу мазмұнын сараптау емес.' });
  Object.assign(copy.kk, { campusReviewTitle:'LEGAL CAMPUS оқу сценарийін шолу',campusReviewIntro:'Жарияланған ойдан шығарылған сценарийдің тілдерін, жауап таңдауларын, кері байланысын және дерек шекарасын тексереді. Нақты өтініштер қабылданбайды.',campusReviewOpen:'LEGAL CAMPUS шолу',campusReviewClose:'Модульдерге оралу',campusReviewRefresh:'Қайта тексеру',campusReviewLoading:'LEGAL CAMPUS ашық материалдары тексерілуде…',campusReviewReady:'LEGAL CAMPUS бастапқы шолуы аяқталды.',campusReviewIncomplete:'Кейбір оқу сценарийінің белгілері табылмады.',campusReviewUnavailable:'Модуль құқығын немесе жария LEGAL CAMPUS деректерін тексеру мүмкін болмады.',campusPageStructure:'Оқу бетінің құрылымы',campusLocales:'KZ/RU/EN мазмұнының толықтығы',campusChoices:'Жауап таңдаулары',campusFeedback:'Таңдауларға кері байланыс',campusPrivacy:'Нақты өтініш, дерек жинау немесе сақтау жоқ',campusAccessibility:'Қолжетімді басқару',campusResponsive:'Адаптивті стильдер',campusScope:'Тек бекітілген жария файлдар оқылады. Бұл нақты өтініштерді қабылдамайды немесе дерекқорды тексермейді.' });
  Object.assign(copy.ru, { universityReviewTitle:'Проверка учебных направлений LEGAL UNIVERSITY',universityReviewIntro:'Проверяет три языка, расчёт только по опубликованным кейсам, ссылки на обучение, доступность и границы работы с данными. Это не правовая экспертиза содержания.',universityReviewOpen:'Проверить LEGAL UNIVERSITY',universityReviewClose:'К модулям',universityReviewRefresh:'Проверить снова',universityReviewLoading:'Проверяем открытые материалы LEGAL UNIVERSITY…',universityReviewReady:'Базовая проверка LEGAL UNIVERSITY завершена.',universityReviewIncomplete:'Некоторые признаки учебного направления не найдены.',universityReviewUnavailable:'Не удалось проверить право модуля или опубликованные учебные материалы.',universityPageStructure:'Структура учебной страницы',universityLocales:'Полнота KZ/RU/EN',universityPublished:'Учитываются только опубликованные кейсы',universityDestinations:'Внутренние ссылки на Академию и кейсы',universityTruthful:'Точное описание статуса и оценивания',universityAccessibility:'Доступные элементы управления',universityResponsive:'Адаптивные стили',universityPrivacy:'Нет доступа к аккаунтам и прогрессу',universitySafeRender:'Безопасный вывод текста',universityScope:'Читаются только фиксированные публичные HTML, JS, CSS и исходные данные обучения. Это не полная проверка мобильных устройств, правовой точности или содержания уроков.' });
  Object.assign(copy.ru, { campusReviewTitle:'Проверка учебного сценария LEGAL CAMPUS',campusReviewIntro:'Проверяет языки опубликованного вымышленного сценария, варианты ответов, обратную связь и границы работы с данными. Реальные обращения не принимаются.',campusReviewOpen:'Проверить LEGAL CAMPUS',campusReviewClose:'К модулям',campusReviewRefresh:'Проверить снова',campusReviewLoading:'Проверяем открытые материалы LEGAL CAMPUS…',campusReviewReady:'Базовая проверка LEGAL CAMPUS завершена.',campusReviewIncomplete:'Некоторые признаки учебного сценария не найдены.',campusReviewUnavailable:'Не удалось проверить право модуля или опубликованные материалы LEGAL CAMPUS.',campusPageStructure:'Структура учебной страницы',campusLocales:'Полнота KZ/RU/EN',campusChoices:'Варианты ответа',campusFeedback:'Обратная связь по вариантам',campusPrivacy:'Нет реальных обращений, сбора или хранения данных',campusAccessibility:'Доступные элементы управления',campusResponsive:'Адаптивные стили',campusScope:'Читается только утверждённый набор опубликованных файлов. Это не приём реальных обращений и не проверка базы данных.' });
  Object.assign(copy.en, { universityReviewTitle:'LEGAL UNIVERSITY learning-path review',universityReviewIntro:'Checks the three locales, published-case-only counts, learning links, accessibility, and data boundaries. This is not a legal-content review.',universityReviewOpen:'Review LEGAL UNIVERSITY',universityReviewClose:'Back to modules',universityReviewRefresh:'Check again',universityReviewLoading:'Checking public LEGAL UNIVERSITY sources…',universityReviewReady:'The LEGAL UNIVERSITY baseline review is complete.',universityReviewIncomplete:'Some learning-path indicators were not found.',universityReviewUnavailable:'Could not verify module access or published learning materials.',universityPageStructure:'Learning-page structure',universityLocales:'KZ/RU/EN completeness',universityPublished:'Published cases only',universityDestinations:'Internal Academy and case links',universityTruthful:'Accurate accreditation and grading notice',universityAccessibility:'Accessible controls',universityResponsive:'Responsive styles',universityPrivacy:'No access to accounts or progress',universitySafeRender:'Text-safe rendering',universityScope:'Only fixed public HTML, JS, CSS, and learning-source data are read. This is not a complete device, legal-accuracy, or lesson-content review.' });
  Object.assign(copy.en, { campusReviewTitle:'LEGAL CAMPUS learning-scenario review',campusReviewIntro:'Checks the published fictional scenario’s languages, choices, feedback, and data boundaries. Real reports are not accepted.',campusReviewOpen:'Review LEGAL CAMPUS',campusReviewClose:'Back to modules',campusReviewRefresh:'Check again',campusReviewLoading:'Checking public LEGAL CAMPUS sources…',campusReviewReady:'The LEGAL CAMPUS baseline review is complete.',campusReviewIncomplete:'Some learning-scenario indicators were not found.',campusReviewUnavailable:'Could not verify module access or published LEGAL CAMPUS sources.',campusPageStructure:'Learning-page structure',campusLocales:'KZ/RU/EN completeness',campusChoices:'Answer choices',campusFeedback:'Choice feedback',campusPrivacy:'No real intake, data collection, or storage',campusAccessibility:'Accessible controls',campusResponsive:'Responsive styles',campusScope:'Only the fixed set of published files is read. This does not accept real reports or inspect the database.' });
  Object.assign(copy.kk, { resourceReviewTitle:'PWA ресурстарының шолуы',resourceReviewIntro:'Офлайн қабық пен қолданба манифестінің жария бастапқы файлдарын тексереді. Бұл құрылғыдағы кэштің орындалу сынағы емес.',resourceReviewOpen:'PWA ресурстарын шолу',resourceReviewClose:'Модульдерге оралу',resourceReviewRefresh:'Қайта тексеру',resourceReviewLoading:'Жария PWA конфигурациясы тексерілуде…',resourceReviewReady:'PWA ресурстарының бастапқы шолуы аяқталды.',resourceReviewIncomplete:'Кейбір PWA конфигурация белгілері табылмады.',resourceReviewUnavailable:'Модуль құқығын немесе жария PWA файлдарын тексеру мүмкін болмады.',resourceShell:'Офлайн қабықтағы біртекті ресурстар',resourceRoutes:'Офлайн ашылатын жария беттер',resourcePrivate:'Әкімшілік және кіру беттерін кэштен тыс ұстау',resourceManifest:'Қолданбаны орнату манифесті',resourceNoUserData:'Кэште жеке оқу деректері жоқ',resourceScope:'Тек sw.js пен webmanifest-тің жария мазмұны оқылады. Құрылғының нақты офлайн режимі жеке тексерілмейді.' });
  Object.assign(copy.ru, { resourceReviewTitle:'Проверка ресурсов PWA',resourceReviewIntro:'Проверяет опубликованные исходники офлайн-оболочки и манифеста приложения. Это не испытание кэша на устройстве.',resourceReviewOpen:'Проверить ресурсы PWA',resourceReviewClose:'К модулям',resourceReviewRefresh:'Проверить снова',resourceReviewLoading:'Проверяем публичные настройки PWA…',resourceReviewReady:'Базовая проверка ресурсов PWA завершена.',resourceReviewIncomplete:'Некоторые признаки конфигурации PWA не найдены.',resourceReviewUnavailable:'Не удалось проверить право модуля или публичные файлы PWA.',resourceShell:'Однодоменные ресурсы офлайн-оболочки',resourceRoutes:'Публичные страницы для офлайн-доступа',resourcePrivate:'Админка и вход исключены из кэша',resourceManifest:'Манифест установки приложения',resourceNoUserData:'Личные учебные данные не кэшируются',resourceScope:'Читается только публичное содержимое sw.js и webmanifest. Реальный офлайн-режим на устройстве отдельно не проверяется.' });
  Object.assign(copy.en, { resourceReviewTitle:'PWA resource review',resourceReviewIntro:'Checks the published offline-shell and app-manifest source. This is not an on-device cache test.',resourceReviewOpen:'Review PWA resources',resourceReviewClose:'Back to modules',resourceReviewRefresh:'Check again',resourceReviewLoading:'Checking public PWA configuration…',resourceReviewReady:'The PWA resource baseline review is complete.',resourceReviewIncomplete:'Some PWA configuration indicators were not found.',resourceReviewUnavailable:'Could not verify module access or public PWA files.',resourceShell:'Same-origin offline-shell assets',resourceRoutes:'Public pages available offline',resourcePrivate:'Admin and sign-in excluded from cache',resourceManifest:'App-install manifest',resourceNoUserData:'No private learning records cached',resourceScope:'Only public sw.js and web-manifest source is read. On-device offline behavior is not tested here.' });
  Object.assign(copy.kk, { newsReviewTitle:'Сайт жаңартуларының шолуы',newsReviewIntro:'Жарияланған жаңарту тарихының құрылымын, үш тілдегі сәйкестігін және құқықтық жаңалықтардан айырмасын тексереді. Бұл редактор немесе жариялау құралы емес.',newsReviewOpen:'Жаңарту тарихын тексеру',newsReviewClose:'Модульдерге оралу',newsReviewRefresh:'Қайта тексеру',newsReviewLoading:'Жария жаңарту тарихы тексерілуде…',newsReviewReady:'Жария жаңарту тарихының бастапқы шолуы аяқталды.',newsReviewIncomplete:'Кейбір жаңарту тарихы белгілері табылмады.',newsReviewUnavailable:'Модуль құқығын немесе жария жаңарту тарихын тексеру мүмкін болмады.',newsReviewPage:'Жаңарту бетінің құрылымы',newsReviewLocales:'KZ/RU/EN нұсқалары',newsReviewParity:'Әр тілдегі жазбалар саны',newsReviewBoundary:'Құқықтық жаңалықтардан нақты айырмасы',newsReviewRendering:'Қауіпсіз мәтіндік көрсету',newsReviewData:'Жергілікті дерек шегі',newsReviewScope:'Тек жария updates.html және updates.js оқылады. Ешбір мазмұн өзгермейді, дерекқорға немесе аудиторияға қатынамайды.' });
  Object.assign(copy.ru, { newsReviewTitle:'Проверка истории обновлений сайта',newsReviewIntro:'Проверяет структуру опубликованной истории, совпадение записей на трёх языках и отличие от юридических новостей. Это не редактор и не публикация.',newsReviewOpen:'Проверить историю обновлений',newsReviewClose:'К модулям',newsReviewRefresh:'Проверить снова',newsReviewLoading:'Проверяем опубликованную историю обновлений…',newsReviewReady:'Базовая проверка опубликованной истории завершена.',newsReviewIncomplete:'Некоторые признаки истории обновлений не найдены.',newsReviewUnavailable:'Не удалось проверить право модуля или опубликованную историю обновлений.',newsReviewPage:'Структура страницы обновлений',newsReviewLocales:'Версии KZ/RU/EN',newsReviewParity:'Число записей по языкам',newsReviewBoundary:'Ясное отличие от юридических новостей',newsReviewRendering:'Безопасный вывод текста',newsReviewData:'Граница локальных данных',newsReviewScope:'Читаются только публичные updates.html и updates.js. Контент не меняется, данные пользователей и база не затрагиваются.' });
  Object.assign(copy.en, { newsReviewTitle:'Website update history review',newsReviewIntro:'Checks the published history structure, matching entries in all three languages, and its distinction from legal news. This is not an editor or publishing tool.',newsReviewOpen:'Review update history',newsReviewClose:'Back to modules',newsReviewRefresh:'Check again',newsReviewLoading:'Checking the published update history…',newsReviewReady:'The published update-history baseline review is complete.',newsReviewIncomplete:'Some update-history indicators were not found.',newsReviewUnavailable:'Could not verify module access or the published update history.',newsReviewPage:'Update page structure',newsReviewLocales:'KZ/RU/EN versions',newsReviewParity:'Entry count per language',newsReviewBoundary:'Clear distinction from legal news',newsReviewRendering:'Safe text rendering',newsReviewData:'Local data boundary',newsReviewScope:'Only public updates.html and updates.js are read. Nothing is edited, and no learner data or database is accessed.' });
  Object.assign(copy.kk, { mediaTitle:'Медиа кітапханасы',mediaIntro:'Сайтта қолданылатын жария логотипті, белгішені және бастапқы SVG таңбаларын қарап, сілтемесін немесе таңбасын көшіруге болады. Бұл каталог тек оқуға арналған: файл жүктелмейді, өзгертілмейді немесе жарияланбайды.',mediaOpen:'Медиа кітапханасын ашу',mediaClose:'Модульдерге оралу',mediaRefresh:'Қайта тексеру',mediaLoading:'Жария медиа ресурстары тексерілуде…',mediaReady:'Медиа ресурстар кітапханасы дайын.',mediaIncomplete:'Кейбір жария медиа ресурстары қолжетімсіз немесе жарамсыз.',mediaUnavailable:'Модуль құқығын не жария медиа ресурстарын тексеру мүмкін болмады.',mediaSearch:'Медиа ресурстарынан іздеу',mediaSearchPlaceholder:'Логотип, белгіше немесе SVG таңбасы',mediaFiles:'Жария файлдар',mediaIconSet:'Түпнұсқа вектор таңбалары',mediaLogo:'LEGAL CASE логотипі',mediaFavicon:'Сайт белгішесі',mediaIcons:'Белгішелер жиыны',mediaCopy:'Атауын көшіру',mediaCopyFile:'Файл сілтемесін көшіру',mediaCopied:'Алмасу буферіне көшірілді.',mediaCopyError:'Көшіру мүмкін болмады. Мәнді қолмен таңдаңыз.',mediaShowing:'{shown} / {total}',mediaEmpty:'Сәйкес медиа табылмады.',mediaScope:'Тек осы сайттағы бір домендегі logo.png, favicon.svg және 45 бекітілген таңба қолданылады. Каталог файлдарды жүктемейді және аккаунт деректеріне қатынамайды.' });
  Object.assign(copy.ru, { mediaTitle:'Медиатека',mediaIntro:'Просматривайте опубликованные логотип, значок сайта и встроенные SVG-символы, копируйте путь к файлу или имя символа. Каталог только для просмотра: файлы нельзя загрузить, изменить или опубликовать.',mediaOpen:'Открыть медиатеку',mediaClose:'К модулям',mediaRefresh:'Проверить снова',mediaLoading:'Проверяем публичные медиа-ресурсы…',mediaReady:'Медиатека публичных ресурсов готова.',mediaIncomplete:'Некоторые публичные медиа-ресурсы недоступны или некорректны.',mediaUnavailable:'Не удалось проверить право модуля или публичные медиа-ресурсы.',mediaSearch:'Поиск по медиатеке',mediaSearchPlaceholder:'Логотип, значок или SVG-символ',mediaFiles:'Публичные файлы',mediaIconSet:'Оригинальные векторные символы',mediaLogo:'Логотип LEGAL CASE',mediaFavicon:'Значок сайта',mediaIcons:'Набор значков',mediaCopy:'Копировать имя',mediaCopyFile:'Копировать путь к файлу',mediaCopied:'Скопировано в буфер обмена.',mediaCopyError:'Не удалось скопировать. Выберите значение вручную.',mediaShowing:'{shown} из {total}',mediaEmpty:'Медиа по этому запросу не найдено.',mediaScope:'Используются только файлы с того же домена: logo.png, favicon.svg и 45 встроенных символов. Каталог не загружает файлы и не обращается к данным аккаунта.' });
  Object.assign(copy.en, { mediaTitle:'Media library',mediaIntro:'Browse the published logo, site icon, and built-in SVG symbols; copy a file path or symbol name. This is a read-only catalog: files cannot be uploaded, changed, or published here.',mediaOpen:'Open media library',mediaClose:'Back to modules',mediaRefresh:'Check again',mediaLoading:'Checking public media assets…',mediaReady:'The public media catalog is ready.',mediaIncomplete:'Some public media assets are unavailable or invalid.',mediaUnavailable:'Could not verify module access or public media assets.',mediaSearch:'Search media',mediaSearchPlaceholder:'Logo, favicon, or SVG symbol',mediaFiles:'Public files',mediaIconSet:'Original vector symbols',mediaLogo:'LEGAL CASE logo',mediaFavicon:'Site icon',mediaIcons:'Icon set',mediaCopy:'Copy name',mediaCopyFile:'Copy file path',mediaCopied:'Copied to clipboard.',mediaCopyError:'Could not copy. Select the value manually.',mediaShowing:'{shown} of {total}',mediaEmpty:'No media matches this search.',mediaScope:'Only same-origin logo.png, favicon.svg, and 45 built-in symbols are included. The catalog does not upload files or access account data.' });
  Object.assign(copy.kk, { examReviewTitle:'Сынақ емтиханын шолу',examReviewIntro:'Жария сынақ емтиханының тілдерін, уақыт пен ұпай шектерін, жария кейстерді және нәтижелер туралы ескертуді тексереді. Қатысушылардың нәтижелері оқылмайды.',examReviewOpen:'Сынақ емтиханын тексеру',examReviewClose:'Модульдерге оралу',examReviewRefresh:'Қайта тексеру',examReviewLoading:'Сынақ емтиханының ашық материалдары тексерілуде…',examReviewReady:'Сынақ емтиханының бастапқы шолуы аяқталды.',examReviewIncomplete:'Емтиханның кейбір бастапқы белгілері табылмады.',examReviewUnavailable:'Модуль құқығын немесе сынақ емтиханының жария материалдарын тексеру мүмкін болмады.',examPageStructure:'Емтихан басқару элементтері',examLocales:'KZ/RU/EN мәтіндері',examBounds:'Сұрақ саны, уақыт және өту ұпайының шегі',examPublished:'Тек жария кейстер',examOutcome:'Ресми емес нәтиже туралы ескерту',examResultShape:'Сақталатын нәтиженің құрамы',examAccessibility:'Белгіленген өрістер мен күй',examPrivacy:'Қатысушылардың деректері оқылмайды',examSafeRender:'Қауіпсіз мәтін көрсету',examScope:'Тек емтиханның жария HTML/JS/CSS кодын қарайды. Бұл сұрақтардың заңдық дәлдігін, жауап сапасын немесе аккаунттағы нәтижелерді тексермейді.' });
  Object.assign(copy.ru, { examReviewTitle:'Проверка пробного экзамена',examReviewIntro:'Проверяет языки опубликованного пробного экзамена, ограничения времени и баллов, опубликованные кейсы и предупреждения о результатах. Результаты участников не читаются.',examReviewOpen:'Проверить пробный экзамен',examReviewClose:'К модулям',examReviewRefresh:'Проверить снова',examReviewLoading:'Проверяем публичные материалы пробного экзамена…',examReviewReady:'Базовая проверка пробного экзамена завершена.',examReviewIncomplete:'Некоторые признаки экзамена не найдены.',examReviewUnavailable:'Не удалось проверить право модуля или опубликованные материалы пробного экзамена.',examPageStructure:'Элементы управления экзаменом',examLocales:'Тексты KZ/RU/EN',examBounds:'Лимит вопросов, времени и проходного балла',examPublished:'Только опубликованные кейсы',examOutcome:'Предупреждение о неофициальном результате',examResultShape:'Минимальный состав результата',examAccessibility:'Подписанные поля и состояние',examPrivacy:'Данные участников не читаются',examSafeRender:'Безопасный вывод текста',examScope:'Проверяется только публичный HTML/JS/CSS экзамена. Это не проверка юридической точности вопросов, качества ответов или результатов в аккаунтах.' });
  Object.assign(copy.en, { examReviewTitle:'Practice exam review',examReviewIntro:'Checks the published practice exam locales, time and score bounds, published cases, and result notices. Participant results are not read.',examReviewOpen:'Review practice exam',examReviewClose:'Back to modules',examReviewRefresh:'Check again',examReviewLoading:'Checking public practice-exam sources…',examReviewReady:'The practice-exam baseline review is complete.',examReviewIncomplete:'Some practice-exam indicators were not found.',examReviewUnavailable:'Could not verify module access or published practice-exam sources.',examPageStructure:'Exam controls',examLocales:'KZ/RU/EN copy',examBounds:'Question, time, and passing-score limits',examPublished:'Published cases only',examOutcome:'Non-official result notice',examResultShape:'Minimal saved result fields',examAccessibility:'Labeled fields and status',examPrivacy:'Participant data is not read',examSafeRender:'Safe text rendering',examScope:'Only public exam HTML/JS/CSS source is checked. This does not review legal accuracy, answer quality, or account results.' });
  Object.assign(copy.kk, { certificateReviewTitle:'Сертификат қауіпсіздігіне шолу',certificateReviewIntro:'Шынайылығы тексерілмейтін сертификаттардың берілмеуін, ескі жергілікті жазбалардың сақталуын және құпия өрістердің маскалануын тексереді.',certificateReviewOpen:'Сертификат қауіпсіздігін тексеру',certificateReviewClose:'Модульдерге оралу',certificateReviewRefresh:'Қайта тексеру',certificateReviewLoading:'Сертификат қауіпсіздігі тексерілуде…',certificateReviewReady:'Сертификат қауіпсіздігінің бастапқы шолуы аяқталды.',certificateReviewIncomplete:'Қауіпсіздік бастапқы белгілерінің кейбірі табылмады.',certificateReviewUnavailable:'Модуль құқығын немесе сертификат кодын тексеру мүмкін болмады.',certificateIssueDisabled:'Тексерілмейтін құжат беру өшірілген',certificateLegacy:'Ескі оқу жазбалары сақталып, ресми емес деп белгіленген',certificateTruth:'Құжаттың мәртебесі анық көрсетілген',certificateMask:'ЖСН тек соңғы төрт таңбамен көрсетіледі',certificateEscape:'Жеке өрістер қауіпсіз өңделеді',certificateReadOnly:'Қаралатын код жазбаларды өзгертпейді',certificateScope:'Тек app.js ашық бастапқы коды оқылады; пайдаланушы профилі, ИИН/ЖСН мәндері, оқу нәтижелері мен дерекқор қаралмайды.' });
  Object.assign(copy.ru, { certificateReviewTitle:'Проверка безопасности сертификатов',certificateReviewIntro:'Проверяет, что неподтверждённые сертификаты не выдаются, старые локальные записи сохраняются и конфиденциальные поля маскируются.',certificateReviewOpen:'Проверить безопасность сертификатов',certificateReviewClose:'К модулям',certificateReviewRefresh:'Проверить снова',certificateReviewLoading:'Проверяем безопасность сертификатов…',certificateReviewReady:'Базовая проверка безопасности сертификатов завершена.',certificateReviewIncomplete:'Некоторые признаки безопасной работы с сертификатами не найдены.',certificateReviewUnavailable:'Не удалось проверить право модуля или код сертификатов.',certificateIssueDisabled:'Выдача неподтверждённых документов отключена',certificateLegacy:'Старые учебные записи сохраняются как неподтверждённые',certificateTruth:'Статус документа раскрыт явно',certificateMask:'ИИН показывается только последними четырьмя цифрами',certificateEscape:'Личные поля экранируются при выводе',certificateReadOnly:'Проверка не изменяет записи',certificateScope:'Читается только публичный исходный код app.js; профили, значения ИИН, результаты обучения и база данных не читаются.' });
  Object.assign(copy.en, { certificateReviewTitle:'Certificate safety review',certificateReviewIntro:'Checks that unverifiable certificates cannot be issued, legacy local records are preserved, and sensitive fields are masked.',certificateReviewOpen:'Review certificate safety',certificateReviewClose:'Back to modules',certificateReviewRefresh:'Check again',certificateReviewLoading:'Checking certificate safety…',certificateReviewReady:'The certificate-safety baseline review is complete.',certificateReviewIncomplete:'Some certificate-safety indicators were not found.',certificateReviewUnavailable:'Could not verify module access or certificate source.',certificateIssueDisabled:'Unverified document issuance is disabled',certificateLegacy:'Legacy learning records are preserved as unverified',certificateTruth:'Document status is clearly disclosed',certificateMask:'IIN is limited to its last four digits',certificateEscape:'Personal fields are safely escaped',certificateReadOnly:'The reviewed code does not change records',certificateScope:'Only the public app.js source is read; user profiles, IIN values, learning results, and the database are not accessed.' });
  Object.assign(copy.kk, { aiReviewTitle:'LEGAL AI қауіпсіздігіне шолу',aiReviewIntro:'Жария ескертулерді, сұрақ алдындағы келісімді, ЖСН-ді сүзуді, аккаунт тексеруін және серверлік құпия кілтті тексереді. API кілтінің мәні оқылмайды және AI сұрағы жіберілмейді.',aiReviewOpen:'LEGAL AI тексеру',aiReviewClose:'Модульдерге оралу',aiReviewRefresh:'Қайта тексеру',aiReviewLoading:'LEGAL AI жария коды тексерілуде…',aiReviewReady:'LEGAL AI бастапқы қауіпсіздік шолуы аяқталды.',aiReviewIncomplete:'LEGAL AI қауіпсіздік бастапқы белгілерінің кейбірі табылмады.',aiReviewUnavailable:'Модуль құқығын немесе жария LEGAL AI бастапқы кодын тексеру мүмкін болмады.',aiNotices:'KZ/RU/EN қауіпсіздік ескертулері',aiConsent:'Сұрақ жіберуге айқын келісім',aiIin:'ЖСН-ге ұқсас нөмір сұрақты жібермей тоқтатады',aiAuth:'Сұраққа дейін аккаунт тексеріледі',aiClientSafety:'Клиентте құпия кілт не сұхбат сақтау жоқ',aiServerAuth:'Сервер қолданушыны тексереді',aiInputBounds:'Сервердегі кіріс шегі мен валидация',aiSecretGate:'API кілті сервер құпиясында және өшіру жалаушасымен қорғалған',aiNoStorage:'Жауап сақталмайды, шектеу RPC арқылы',aiBudget:'Жауап пен уақыт шектері',aiScope:'Тек үш жарияланған бет, клиент скрипті және ашық сервер handler коды тексеріледі. Бұл API кілтінің бар-жоғын/мәнін, Supabase ортасын немесе нақты API қолжетімділігін тексермейді.',aiRuntimeButton:'Қауіпсіз күйді тексеру',aiRuntimeChecking:'Supabase Edge Function күйі тексерілуде…',aiRuntimeReady:'Supabase Edge Function қосылған. Бұл AI провайдеріне сұрау жібермеді.',aiRuntimeOff:'LEGAL AI серверде бапталмаған немесе өшірулі. Құпиялар Supabase Secrets ішінде қолмен бапталуы керек.',aiRuntimeUnavailable:'Қазір Supabase-тағы LEGAL AI күйін тексеру мүмкін болмады.',aiRuntimeScope:'Түйме бір аутентификацияланған Supabase Edge Function сұрауын жасайды. Ол OpenAI-ге сұрақ жібермейді, токен жұмсамайды және кілтті оқымайды; Supabase лимитіне бір function шақыруы есептелуі мүмкін.' });
  Object.assign(copy.ru, { aiReviewTitle:'Проверка безопасности LEGAL AI',aiReviewIntro:'Проверяет публичные предупреждения, согласие перед отправкой вопроса, фильтр ИИН, проверку аккаунта и секретный ключ на сервере. Значение API-ключа не читается, запрос к AI не отправляется.',aiReviewOpen:'Проверить LEGAL AI',aiReviewClose:'К модулям',aiReviewRefresh:'Проверить снова',aiReviewLoading:'Проверяем публичный код LEGAL AI…',aiReviewReady:'Базовая проверка безопасности LEGAL AI завершена.',aiReviewIncomplete:'Некоторые признаки безопасности LEGAL AI не найдены.',aiReviewUnavailable:'Не удалось проверить право модуля или опубликованный код LEGAL AI.',aiNotices:'Предупреждения KZ/RU/EN',aiConsent:'Явное согласие перед отправкой вопроса',aiIin:'ИИН-похожий номер останавливает отправку',aiAuth:'Аккаунт проверяется до вопроса',aiClientSafety:'В клиенте нет ключа и сохранения переписки',aiServerAuth:'Сервер проверяет пользователя',aiInputBounds:'Ограничение и проверка входных данных',aiSecretGate:'API-ключ хранится на сервере и закрыт флагом выключения',aiNoStorage:'Ответ не сохраняется; лимит через RPC',aiBudget:'Ограничения времени и объёма ответа',aiScope:'Проверяются только три публичные страницы, клиентский скрипт и доступный исходный код обработчика. Значение/наличие API-ключа, среда Supabase и фактическая доступность API не проверяются.',aiRuntimeButton:'Проверить состояние',aiRuntimeChecking:'Проверяем состояние Supabase Edge Function…',aiRuntimeReady:'Supabase Edge Function подключена. Запрос к AI-провайдеру не отправлялся.',aiRuntimeOff:'LEGAL AI не настроен на сервере или выключен. Секреты нужно задать вручную в Supabase Secrets.',aiRuntimeUnavailable:'Не удалось проверить состояние LEGAL AI в Supabase.',aiRuntimeScope:'Кнопка делает один аутентифицированный запрос к Supabase Edge Function. Она не отправляет вопрос в OpenAI, не расходует его токены и не читает ключ; один вызов может учитываться в лимите Supabase.' });
  Object.assign(copy.en, { aiReviewTitle:'LEGAL AI security review',aiReviewIntro:'Checks public notices, consent before question submission, IIN filtering, account verification, and server-side secret handling. The API key value is never read and no AI request is sent.',aiReviewOpen:'Review LEGAL AI',aiReviewClose:'Back to modules',aiReviewRefresh:'Check again',aiReviewLoading:'Checking public LEGAL AI source…',aiReviewReady:'The LEGAL AI security baseline review is complete.',aiReviewIncomplete:'Some LEGAL AI security indicators were not found.',aiReviewUnavailable:'Could not verify module access or published LEGAL AI source.',aiNotices:'KZ/RU/EN safety notices',aiConsent:'Explicit question-submission consent',aiIin:'IIN-like numbers stop submission',aiAuth:'Account checked before asking',aiClientSafety:'No client key or stored conversations',aiServerAuth:'Server verifies the user',aiInputBounds:'Server input bounds and validation',aiSecretGate:'Server-only API key with an explicit off switch',aiNoStorage:'Answers are not stored; quota uses RPC',aiBudget:'Response and time limits',aiScope:'Only three published pages, the client script, and the publicly served function entrypoint are checked. API-key value/existence, Supabase runtime configuration, and live API availability are not checked.',aiRuntimeButton:'Check runtime status',aiRuntimeChecking:'Checking the Supabase Edge Function…',aiRuntimeReady:'The Supabase Edge Function is configured. No AI-provider request was sent.',aiRuntimeOff:'LEGAL AI is not configured on the server or is disabled. Set secrets manually in Supabase Secrets.',aiRuntimeUnavailable:'Could not check LEGAL AI runtime status in Supabase.',aiRuntimeScope:'This button makes one authenticated Supabase Edge Function request. It does not send a question to OpenAI, use OpenAI tokens, or read the key; one function call may count toward Supabase limits.' });
  Object.assign(copy.kk, { arenaReviewTitle:'LEGAL ARENA оқу раундын шолу',arenaReviewIntro:'Жария оқу раундының үш тілдегі мазмұнын, есептеу тәртібін және деректер шекараларын тексереді. Бұл нақты жарысты басқармайды.',arenaReviewOpen:'LEGAL ARENA шолу',arenaReviewClose:'Модульдерге оралу',arenaReviewRefresh:'Қайта тексеру',arenaReviewLoading:'LEGAL ARENA ашық файлдары тексерілуде…',arenaReviewReady:'LEGAL ARENA қауіпсіздік шолуы аяқталды.',arenaReviewIncomplete:'Кейбір жарияланған оқу раунды көрсеткіштері табылмады.',arenaReviewUnavailable:'Модуль құқығын немесе ашық ARENA файлдарын тексеру мүмкін болмады.',arenaPage:'Қолжетімді оқу раунды',arenaLocales:'KZ/RU/EN мазмұны',arenaScoring:'Үш сұрақтың есептелуі',arenaRendering:'Қауіпсіз мәтін ретінде көрсету',arenaNoNetwork:'Желі, аккаунт немесе Supabase шақыруы жоқ',arenaNoStorage:'Жауаптар мен ұпайлар сақталмайды',arenaDisclosure:'Ойдан шығарылған оқу үлгісі туралы ескерту',arenaOffline:'Адаптивті бет офлайн қабыққа қосылған',arenaBounded:'Тек шектеулі көлемдегі ашық файлдар оқылады',arenaReviewScope:'Тек бекітілген тізімдегі ашық сайт файлдары оқылады. Қатысушылар, өтінімдер, Supabase деректері немесе конкурс нәтижелері қаралмайды.' });
  Object.assign(copy.ru, { arenaReviewTitle:'Обзор учебного раунда LEGAL ARENA',arenaReviewIntro:'Проверяет опубликованный раунд на трёх языках, расчёт результата и границы работы с данными. Это не управление реальным конкурсом.',arenaReviewOpen:'Обзор LEGAL ARENA',arenaReviewClose:'К модулям',arenaReviewRefresh:'Проверить снова',arenaReviewLoading:'Проверяем открытые файлы LEGAL ARENA…',arenaReviewReady:'Проверка безопасности LEGAL ARENA завершена.',arenaReviewIncomplete:'Некоторые признаки опубликованной учебной тренировки не найдены.',arenaReviewUnavailable:'Не удалось проверить разрешение модуля или открытые файлы ARENA.',arenaPage:'Доступная учебная тренировка',arenaLocales:'Содержание KZ/RU/EN',arenaScoring:'Подсчёт трёх ответов',arenaRendering:'Безопасный вывод текста',arenaNoNetwork:'Нет сетевых, аккаунтных запросов или вызовов Supabase',arenaNoStorage:'Ответы и баллы не сохраняются',arenaDisclosure:'Честная маркировка вымышленной тренировки',arenaOffline:'Адаптивная страница входит в офлайн-оболочку',arenaBounded:'Читаются только ограниченные открытые файлы',arenaReviewScope:'Читаются только открытые файлы сайта из фиксированного списка. Участники, заявки, данные Supabase и результаты конкурса не просматриваются.' });
  Object.assign(copy.en, { arenaReviewTitle:'LEGAL ARENA practice-round review',arenaReviewIntro:'Checks the published three-language practice round, scoring, and data boundaries. It does not manage a real competition.',arenaReviewOpen:'Review LEGAL ARENA',arenaReviewClose:'Back to modules',arenaReviewRefresh:'Check again',arenaReviewLoading:'Checking public LEGAL ARENA files…',arenaReviewReady:'The LEGAL ARENA safety review is complete.',arenaReviewIncomplete:'Some published practice-round indicators were not found.',arenaReviewUnavailable:'Could not verify module access or public ARENA files.',arenaPage:'Accessible practice round',arenaLocales:'KZ/RU/EN content',arenaScoring:'Three-question scoring',arenaRendering:'Safe text rendering',arenaNoNetwork:'No network, account, or Supabase calls',arenaNoStorage:'Answers and scores are not stored',arenaDisclosure:'Clear fictional-practice disclosure',arenaOffline:'Responsive page is in the offline shell',arenaBounded:'Only bounded public source files are read',arenaReviewScope:'Only fixed public site files are read. Participants, submissions, Supabase records, and competition results are not reviewed.' });
  Object.assign(copy.kk, { caseProReviewTitle:'CASE PRO қамтуын тексеру',caseProReviewIntro:'Жария кейстерге CASE PRO қолжетімділігін, үш тілді мәтіндерді, сақтау шекарасын және офлайн файлдарды тексереді. Бұл құрал материалды өзгертпейді және құқықтық дұрыстықты бағаламайды.',caseProReviewOpen:'CASE PRO шолуы',caseProReviewClose:'Модульдерге оралу',caseProReviewRefresh:'Қайта тексеру',caseProReviewLoading:'CASE PRO ашық файлдары тексерілуде…',caseProReviewReady:'CASE PRO қамтуын тексеру аяқталды.',caseProReviewIncomplete:'Кейбір CASE PRO қамту көрсеткіштері орындалмады.',caseProReviewUnavailable:'Модуль құқығын немесе CASE PRO ашық файлдарын тексеру мүмкін болмады.',caseProCatalog:'Жарияланған кейстер бумасы',caseProEnglish:'Ағылшын аудармалары',caseProHomepageCount:'Басты беттегі көрсеткіш пен бума',caseProGuided:'Кезеңдік талдау',caseProDocuments:'Құжат тапсырмасы',caseProBranches:'Тармақталған тапсырмалар',caseProPrivacy:'Жергілікті сақтау және шектеулер',caseProOffline:'Офлайн қабық файлдары',caseProSourceBounds:'Ашық файлдардың көлемі',caseProReviewScope:'Алдымен сервер модуль құқығын тексереді. Тек көлемі шектелген ашық сайт файлдары есептеледі; аккаунттар, ЖСН, оқу прогресі, жазбалар және Supabase кестелері оқылмайды.' });
  Object.assign(copy.ru, { caseProReviewTitle:'Проверка покрытия CASE PRO',caseProReviewIntro:'Проверяет, для скольких опубликованных кейсов доступны упражнения CASE PRO, а также языки, границы хранения и офлайн-файлы. Инструмент ничего не меняет и не оценивает юридическую точность.',caseProReviewOpen:'Обзор CASE PRO',caseProReviewClose:'К модулям',caseProReviewRefresh:'Проверить снова',caseProReviewLoading:'Проверяем открытые файлы CASE PRO…',caseProReviewReady:'Проверка покрытия CASE PRO завершена.',caseProReviewIncomplete:'Некоторые показатели покрытия CASE PRO не выполнены.',caseProReviewUnavailable:'Не удалось проверить право модуля или открытые файлы CASE PRO.',caseProCatalog:'Опубликованный каталог в сборке',caseProEnglish:'Английские переводы кейсов',caseProHomepageCount:'Счётчик главной и каталог',caseProGuided:'Пошаговый разбор',caseProDocuments:'Документная практика',caseProBranches:'Разветвлённые задания',caseProPrivacy:'Локальное хранение и ограничения',caseProOffline:'Файлы офлайн-оболочки',caseProSourceBounds:'Размер открытых файлов',caseProReviewScope:'Сначала сервер проверяет право на модуль. Затем анализируются только ограниченные открытые файлы сайта; аккаунты, ИИН, прогресс, заметки и таблицы Supabase не читаются.' });
  Object.assign(copy.en, { caseProReviewTitle:'CASE PRO coverage review',caseProReviewIntro:'Checks how many published cases have CASE PRO exercises, as well as locales, storage boundaries, and offline assets. It does not change content or assess legal accuracy.',caseProReviewOpen:'Review CASE PRO',caseProReviewClose:'Back to modules',caseProReviewRefresh:'Check again',caseProReviewLoading:'Checking public CASE PRO files…',caseProReviewReady:'CASE PRO coverage review is complete.',caseProReviewIncomplete:'Some CASE PRO coverage indicators did not pass.',caseProReviewUnavailable:'Could not verify module access or public CASE PRO files.',caseProCatalog:'Published cases in the bundle',caseProEnglish:'English case translations',caseProHomepageCount:'Homepage count vs. bundle',caseProGuided:'Step-by-step analysis',caseProDocuments:'Document exercise',caseProBranches:'Branching exercises',caseProPrivacy:'Local storage and limits',caseProOffline:'Offline-shell assets',caseProSourceBounds:'Public source size',caseProReviewScope:'The server checks the module grant first. Only bounded public site files are analyzed; accounts, IIN, progress, notes, and Supabase tables are not read.' });
  Object.assign(copy.kk, { sessionControlTitle:'Қауіпсіз әкімші сеанстары',sessionControlIntro:'Бұл құрылғыдағы ағымдағы әкімші кіруі сақталады. Аккаунтыңыздың басқа құрылғыларындағы сеанстарды аяқтауға болады.',sessionControlOpen:'Сеанстарды басқару',sessionControlClose:'Модульдерге оралу',sessionControlAction:'Басқа сеанстарды аяқтау',sessionControlConfirm:'Ағымдағы құрылғыны сақтап, осы аккаунттың барлық басқа белсенді сеансын аяқтайсыз ба?',sessionControlLoading:'Қорғалған сұрау өңделуде…',sessionControlReady:'Басқа сеанстар үшін токендерді жаңарту тоқтатылды. Ағымдағы кіру сақталды.',sessionControlError:'Сеанстарды басқару мүмкін болмады. Құқық, MFA және белсенді кіруді тексеріңіз.',sessionControlScope:'Бұл тек өз әкімші аккаунтыңыздың басқа сеанстарына әсер етеді. Берілген access-токендер мерзімі біткенше жарамды болуы мүмкін. Басқа аккаунттар мен сеанстар тізімі қаралмайды.' });
  Object.assign(copy.ru, { sessionControlTitle:'Защита сеансов администратора',sessionControlIntro:'Текущий вход администратора на этом устройстве останется активным. Можно завершить сеансы этого аккаунта на других устройствах.',sessionControlOpen:'Управлять сеансами',sessionControlClose:'К модулям',sessionControlAction:'Завершить другие сеансы',sessionControlConfirm:'Завершить все остальные активные сеансы этого аккаунта, сохранив текущий вход на этом устройстве?',sessionControlLoading:'Выполняем защищённый запрос…',sessionControlReady:'Обновление токенов других сеансов отозвано. Текущий вход сохранён.',sessionControlError:'Не удалось управлять сеансами. Проверьте право, MFA и активный вход.',sessionControlScope:'Действие затрагивает только другие сеансы вашего аккаунта администратора. Уже выданные access-токены могут работать до истечения срока. Список сессий и чужие аккаунты не просматриваются.' });
  Object.assign(copy.en, { sessionControlTitle:'Administrator session security',sessionControlIntro:'Your current administrator sign-in on this device stays active. You can end sessions for this account on other devices.',sessionControlOpen:'Manage sessions',sessionControlClose:'Back to modules',sessionControlAction:'End other sessions',sessionControlConfirm:'End all other active sessions for this account while keeping this device signed in?',sessionControlLoading:'Processing the protected request…',sessionControlReady:'Refresh tokens for other sessions were revoked. This sign-in remains active.',sessionControlError:'Could not manage sessions. Check module access, MFA, and the active sign-in.',sessionControlScope:'This affects only other sessions for your own administrator account. Already-issued access tokens may remain valid until expiry. No session list or other accounts are accessed.' });
  Object.assign(copy.kk, { supportCenterTitle:'Қолдау өтініштері',supportCenterIntro:'Аккаунт ID-і, тақырыбы және хабарламалар ғана көрсетіледі. ИИН мен email алынбайды; мәтін email арқылы жіберілмейді.',supportCenterOpen:'Қолдау кезегін ашу',supportCenterClose:'Модульдерге оралу',supportCenterLoading:'Қолдау өтініштері жүктелуде…',supportCenterEmpty:'Қолдау өтініштері жоқ.',supportCenterUnavailable:'Қолдау кезегін жүктеу немесе жаңарту мүмкін болмады.',supportCenterReady:'Қолдау кезегі жаңартылды.',supportCenterSelect:'Хабарламаларды көру үшін өтінішті таңдаңыз.',supportCenterReplyLabel:'Қолдау жауабы',supportCenterReply:'Жауап жіберу',supportCenterCloseTicket:'Өтінішті жабу',supportCenterReopenTicket:'Өтінішті қайта ашу',supportCenterReplyConfirm:'Осы жауап аккаунт иесіне қолдау порталында көрінеді. Жібересіз бе?',supportCenterStatusConfirm:'Өтініш күйін өзгертесіз бе?',supportCenterAnswer:'Жауап берілді',supportCenterOpenStatus:'Ашық',supportCenterClosed:'Жабық',supportCenterRequester:'Пайдаланушы',supportCenterStaff:'Қолдау қызметі',supportCenterUserId:'Аккаунт ID',supportCenterCategory:'Тақырып' });
  Object.assign(copy.ru, { supportCenterTitle:'Обращения в поддержку',supportCenterIntro:'Показываются только ID аккаунта, тема и сообщения. ИИН и email не запрашиваются; тексты не отправляются по email.',supportCenterOpen:'Открыть очередь поддержки',supportCenterClose:'К модулям',supportCenterLoading:'Загружаем обращения поддержки…',supportCenterEmpty:'Обращений нет.',supportCenterUnavailable:'Не удалось загрузить или изменить очередь поддержки.',supportCenterReady:'Очередь поддержки обновлена.',supportCenterSelect:'Выберите обращение, чтобы увидеть переписку.',supportCenterReplyLabel:'Ответ поддержки',supportCenterReply:'Отправить ответ',supportCenterCloseTicket:'Закрыть обращение',supportCenterReopenTicket:'Повторно открыть обращение',supportCenterReplyConfirm:'Ответ появится владельцу аккаунта в портале поддержки. Отправить?',supportCenterStatusConfirm:'Изменить статус обращения?',supportCenterAnswer:'Есть ответ',supportCenterOpenStatus:'Открыто',supportCenterClosed:'Закрыто',supportCenterRequester:'Пользователь',supportCenterStaff:'Поддержка',supportCenterUserId:'ID аккаунта',supportCenterCategory:'Тема' });
  Object.assign(copy.en, { supportCenterTitle:'Support requests',supportCenterIntro:'Only account ID, topic, and messages are shown. IIN and email are not requested; messages are not emailed.',supportCenterOpen:'Open support queue',supportCenterClose:'Back to modules',supportCenterLoading:'Loading support requests…',supportCenterEmpty:'No support requests.',supportCenterUnavailable:'Could not load or update the support queue.',supportCenterReady:'The support queue was refreshed.',supportCenterSelect:'Select a request to view its messages.',supportCenterReplyLabel:'Support reply',supportCenterReply:'Send reply',supportCenterCloseTicket:'Close request',supportCenterReopenTicket:'Reopen request',supportCenterReplyConfirm:'This reply will appear to the account owner in the support portal. Send it?',supportCenterStatusConfirm:'Change the request status?',supportCenterAnswer:'Answered',supportCenterOpenStatus:'Open',supportCenterClosed:'Closed',supportCenterRequester:'User',supportCenterStaff:'Support',supportCenterUserId:'Account ID',supportCenterCategory:'Topic' });
  Object.assign(copy.kk, { supportCenterTopicTechnical:'Сайт',supportCenterTopicAccount:'Аккаунт',supportCenterTopicAccessibility:'Қолжетімділік',supportCenterTopicContent:'Материал' });
  Object.assign(copy.ru, { supportCenterTopicTechnical:'Сайт',supportCenterTopicAccount:'Аккаунт',supportCenterTopicAccessibility:'Доступность',supportCenterTopicContent:'Материал' });
  Object.assign(copy.en, { supportCenterTopicTechnical:'Site',supportCenterTopicAccount:'Account',supportCenterTopicAccessibility:'Accessibility',supportCenterTopicContent:'Content' });
  Object.assign(copy.kk, { featureInventoryTitle:'Әкімші модульдерін басқару',featureInventoryIntro:'Модульді өшіру оның барлық рөлдік тағайындауын уақытша сақтап, сервердегі қолжетімділікті тоқтатады. Қайта қосқанда тағайындаулар қалпына келеді. ADMIN DASHBOARD және FEATURE CONTROL әрқашан қолжетімді.',featureInventoryOpen:'Модульдерді басқару',featureInventoryClose:'Модульдерге оралу',featureInventoryRefresh:'Қайта жүктеу',featureInventoryLoading:'Әкімші құқықтары тексерілуде…',featureInventoryUnavailable:'Құқықтарды немесе модульдер тізімін тексеру мүмкін болмады.',featureInventoryReady:'Модульдердің күйі жаңартылды.',featureInventoryCount:'Барлық әкімші модульдері',featureInventoryConnected:'Қосылған',featureInventoryPending:'Өшірілген',featureInventoryEnabled:'Жүйеде қосылған',featureInventoryDisabled:'Жүйеде өшірілген',featureInventoryActiveGrants:'Белсенді тағайындаулар',featureInventoryArchivedGrants:'Сақталған тағайындаулар',featureInventoryTurnOn:'Қосу',featureInventoryTurnOff:'Өшіру',featureInventoryCore:'Міндетті модуль',featureInventoryConfirmDisable:'Осы әкімші модулін барлық пайдаланушылар үшін өшіріп, оның рөлдік тағайындауларын уақытша сақтайсыз ба?',featureInventoryToggleError:'Күйді өзгерту орындалмады. Құқықтар мен қосылымды тексеріңіз.',featureInventoryEvents:'Соңғы өзгерістер',featureInventoryEventEnabled:'қосты',featureInventoryEventDisabled:'өшірді',featureInventoryEventGrants:'тағайындау',featureInventoryEventsUnavailable:'Өзгерістер журналын жүктеу мүмкін болмады' });
  Object.assign(copy.ru, { featureInventoryTitle:'Управление модулями администратора',featureInventoryIntro:'Отключение временно сохраняет все ролевые назначения модуля и закрывает доступ на сервере. При повторном включении назначения восстанавливаются. ADMIN DASHBOARD и FEATURE CONTROL всегда доступны.',featureInventoryOpen:'Управление модулями',featureInventoryClose:'К модулям',featureInventoryRefresh:'Обновить список',featureInventoryLoading:'Проверяем права администратора…',featureInventoryUnavailable:'Не удалось проверить права или список модулей.',featureInventoryReady:'Состояние модулей обновлено.',featureInventoryCount:'Всего модулей администратора',featureInventoryConnected:'Включено',featureInventoryPending:'Отключено',featureInventoryEnabled:'Включён',featureInventoryDisabled:'Отключён',featureInventoryActiveGrants:'Активных назначений',featureInventoryArchivedGrants:'Сохранённых назначений',featureInventoryTurnOn:'Включить',featureInventoryTurnOff:'Отключить',featureInventoryCore:'Обязательный модуль',featureInventoryConfirmDisable:'Отключить этот административный модуль для всех пользователей и временно сохранить его ролевые назначения?',featureInventoryToggleError:'Не удалось изменить состояние. Проверьте права и подключение.',featureInventoryEvents:'Последние изменения',featureInventoryEventEnabled:'включил модуль',featureInventoryEventDisabled:'отключил модуль',featureInventoryEventGrants:'назначений',featureInventoryEventsUnavailable:'Не удалось загрузить журнал изменений' });
  Object.assign(copy.en, { featureInventoryTitle:'Administrator module control',featureInventoryIntro:'Disabling a module temporarily saves all role grants and blocks server access. Re-enabling restores those grants. ADMIN DASHBOARD and FEATURE CONTROL remain available.',featureInventoryOpen:'Manage modules',featureInventoryClose:'Back to modules',featureInventoryRefresh:'Refresh list',featureInventoryLoading:'Checking administrator permissions…',featureInventoryUnavailable:'Could not verify permissions or the module list.',featureInventoryReady:'Module states updated.',featureInventoryCount:'Administrator modules',featureInventoryConnected:'Enabled',featureInventoryPending:'Disabled',featureInventoryEnabled:'Enabled',featureInventoryDisabled:'Disabled',featureInventoryActiveGrants:'Active grants',featureInventoryArchivedGrants:'Saved grants',featureInventoryTurnOn:'Enable',featureInventoryTurnOff:'Disable',featureInventoryCore:'Required module',featureInventoryConfirmDisable:'Disable this administrator module for everyone and temporarily save its role grants?',featureInventoryToggleError:'Could not change the state. Check your access and connection.',featureInventoryEvents:'Recent changes',featureInventoryEventEnabled:'enabled module',featureInventoryEventDisabled:'disabled module',featureInventoryEventGrants:'grants',featureInventoryEventsUnavailable:'Could not load the change history' });
  Object.assign(copy.kk, { platformReviewTitle:'Платформа конфигурациясын шолу',platformReviewIntro:'Жария сайттың ревизиясы, тілдері және PWA shell тексеріледі. Бұл тек оқу құралы: жүйе параметрлерін өзгертпейді және пайдаланушы деректерін оқымайды.',platformReviewOpen:'Платформа конфигурациясын тексеру',platformReviewClose:'Модульдерге оралу',platformReviewRefresh:'Қайта тексеру',platformReviewLoading:'Жария конфигурация тексерілуде…',platformReviewReady:'Жария конфигурация тексерілді.',platformReviewUnavailable:'Құқықты немесе жария конфигурацияны тексеру мүмкін болмады.',platformReviewRevision:'Жарияланған ревизия',platformReviewLanguages:'Басты бет тілдері',platformReviewPwa:'Офлайн shell нұсқасы',platformReviewScope:'Тек тұрақты same-origin жария файлдар оқылады. Supabase кестелері, аккаунттар, ИИН, оқу прогресі, кілттер және құпиялар оқылмайды.' });
  Object.assign(copy.ru, { platformReviewTitle:'Проверка конфигурации платформы',platformReviewIntro:'Проверяются ревизия опубликованного сайта, языки и PWA shell. Это режим чтения: системные настройки не меняются, пользовательские данные не читаются.',platformReviewOpen:'Проверить конфигурацию платформы',platformReviewClose:'К модулям',platformReviewRefresh:'Проверить снова',platformReviewLoading:'Проверяем публичную конфигурацию…',platformReviewReady:'Публичная конфигурация проверена.',platformReviewUnavailable:'Не удалось проверить право доступа или публичную конфигурацию.',platformReviewRevision:'Опубликованная ревизия',platformReviewLanguages:'Языки главной страницы',platformReviewPwa:'Версия офлайн shell',platformReviewScope:'Читаются только фиксированные публичные файлы того же сайта. Таблицы Supabase, аккаунты, ИИН, учебный прогресс, ключи и секреты не читаются.' });
  Object.assign(copy.en, { platformReviewTitle:'Platform configuration review',platformReviewIntro:'Checks the published site revision, languages, and PWA shell. This is read-only: it does not change system settings or read user data.',platformReviewOpen:'Review platform configuration',platformReviewClose:'Back to modules',platformReviewRefresh:'Check again',platformReviewLoading:'Checking public configuration…',platformReviewReady:'Public configuration was checked.',platformReviewUnavailable:'Could not verify module access or public configuration.',platformReviewRevision:'Published revision',platformReviewLanguages:'Homepage languages',platformReviewPwa:'Offline shell version',platformReviewScope:'Reads only fixed public same-origin files. It does not read Supabase tables, accounts, IIN, learning progress, keys, or secrets.' });
  const connectedModuleSlugs = new Set(['admin-dashboard', 'user-management', 'session-control', 'support-center', 'translation-center', 'audit-center', 'notification-center', 'maintenance-center', 'system-health', 'release-center', 'report-center', 'legal-code-center', 'case-management', 'case-pro-management', 'academy-management', 'campus-management', 'university-management', 'exam-management', 'certificate-center', 'legal-ai-control', 'resource-control', 'legal-help-center', 'design-control', 'navigation-control', 'homepage-control', 'privacy-center', 'responsibility-control', 'legal-index-control', 'security-center', 'legal-shield-control', 'role-management', 'access-center', 'news-center', 'media-library', 'arena-management', 'feature-control', 'platform-settings', 'moderation-center', 'backup-center']);
  connectedModuleSlugs.add('analytics-center');
  const groups = [
    ['groupOverview',['admin-dashboard']],
    ['groupUsers',['user-management','role-management','access-center']],
    ['groupEducation',['case-management','academy-management','campus-management','university-management','exam-management','certificate-center','arena-management','case-pro-management']],
    ['groupLegal',['legal-code-center','legal-ai-control','legal-shield-control','legal-help-center','legal-index-control','responsibility-control']],
    ['groupContent',['news-center','media-library','translation-center','design-control','navigation-control','homepage-control']],
    ['groupCommunication',['notification-center','support-center','moderation-center']],
    ['groupSecurity',['security-center','audit-center','session-control','privacy-center']],
    ['groupAnalytics',['analytics-center','report-center','system-health']],
    ['groupInfra',['backup-center','release-center','feature-control','maintenance-center','resource-control','platform-settings']]
  ];
  const ADMIN_GROUP_ICONS = Object.freeze({
    groupOverview: 'all', groupUsers: 'user', groupEducation: 'academy',
    groupLegal: 'scale', groupContent: 'book', groupCommunication: 'notification',
    groupSecurity: 'shield', groupAnalytics: 'all', groupInfra: 'settings'
  });
  const statusCopy = {
    kk: { pendingFactor: 'Алдыңғы MFA баптауы аяқталмаған. Қауіпсіздік үшін оны осы беттен қалпына келтіру мүмкін емес. Supabase Auth ішінде расталмаған факторды өшіріп, қайта кіріңіз.' },
    ru: { pendingFactor: 'Предыдущая настройка MFA не завершена. В целях безопасности сбросить её здесь нельзя. Удалите неподтверждённый фактор в Supabase Auth и войдите снова.' },
    en: { pendingFactor: 'A previous MFA setup was not completed. For security, it cannot be reset here. Remove the unverified factor in Supabase Auth, then sign in again.' }
  };
  Object.assign(copy.kk, window.LEGAL_CASE_ADMIN_ANALYTICS_COPY.kk);
  Object.assign(copy.ru, window.LEGAL_CASE_ADMIN_ANALYTICS_COPY.ru);
  Object.assign(copy.en, window.LEGAL_CASE_ADMIN_ANALYTICS_COPY.en);
  Object.assign(copy.kk, { accessCenterTitle:'Қолжетімділікті басқару орталығы',accessCenterIntro:'Қолжетімділік сұраулары, белсенді рұқсаттар және журнал. Өзгерісті басқа OWNER растауы керек; өз өтінішін өзі мақұлдауға болмайды. Тек аккаунт UUID-і қолданылады, ЖСН сұралмайды.',accessCenterOpen:'Қолжетімділікті басқару',accessCenterClose:'Модульдерге оралу',accessCenterRefresh:'Жаңарту',accessCenterLoading:'Қолжетімділік деректері жүктелуде…',accessCenterReady:'Қолжетімділік деректері жаңартылды.',accessCenterUnavailable:'ACCESS CENTER рұқсатын немесе деректерін тексеру мүмкін болмады.',roleCatalogIntro:'12 әкімшілік рөлдің міндеттері. Рөлдер анықтамалығы рұқсаттарды өздігінен өзгертпейді.' });
  Object.assign(copy.ru, { accessCenterTitle:'Центр управления доступом',accessCenterIntro:'Заявки, активные права и журнал доступа. Изменение подтверждает другой OWNER; самосогласование запрещено. Используется только UUID аккаунта, ИИН не запрашивается.',accessCenterOpen:'Управление доступом',accessCenterClose:'К модулям',accessCenterRefresh:'Обновить',accessCenterLoading:'Загружаем данные доступа…',accessCenterReady:'Данные доступа обновлены.',accessCenterUnavailable:'Не удалось проверить право ACCESS CENTER или загрузить данные.',roleCatalogIntro:'Обязанности 12 административных ролей. Справочник не меняет права доступа.' });
  Object.assign(copy.en, { accessCenterTitle:'Access Center',accessCenterIntro:'Access requests, active grants, and the audit log. Another OWNER must approve changes; self-approval is blocked. Only account UUIDs are used; national IDs are not requested.',accessCenterOpen:'Manage access',accessCenterClose:'Back to modules',accessCenterRefresh:'Refresh',accessCenterLoading:'Loading access data…',accessCenterReady:'Access data refreshed.',accessCenterUnavailable:'Could not verify ACCESS CENTER permission or load its data.',roleCatalogIntro:'Responsibilities of the 12 administrative roles. The catalog does not change access rights.' });
  Object.assign(copy.kk, { moderationReviewTitle:'Жария контенттің қауіпсіздік шолуы',moderationReviewIntro:'Ашық каталогтан ықтимал ЖСН, электрондық пошта және телефон пішімдерін іздейтін эвристикалық тексеру. Үлгі табылса, адам қарап шығуы керек; бұл жеке дерек барын дәлелдемейді.',moderationReviewOpen:'Контент қауіпсіздігін тексеру',moderationReviewClose:'Модульдерге оралу',moderationReviewRefresh:'Қайта тексеру',moderationReviewLoading:'Ашық оқу контенті тексерілуде…',moderationReviewReady:'Контентті бастапқы тексеру аяқталды.',moderationReviewUnavailable:'MODERATION CENTER құқығын немесе ашық каталогты тексеру мүмкін болмады.',moderationReviewTotal:'Жарияланған жазбалар',moderationReviewIin:'Ықтимал ЖСН үлгілері',moderationReviewEmail:'Ықтимал электрондық пошта',moderationReviewPhone:'Ықтимал телефон нөмірлері',moderationReviewScope:'Тек осы беттегі жария оқу каталогы тексеріледі. Өтініштер, аккаунттар, пайдаланушылардың ЖСН-і, оқу барысы, жазбалар және Supabase оқылмайды. Нәтиже сақталмайды, ЖИ шақырылмайды, ештеңе өңделмейді.' });
  Object.assign(copy.ru, { moderationReviewTitle:'Проверка безопасности опубликованного контента',moderationReviewIntro:'Эвристический поиск возможных ИИН, электронных адресов и телефонов в открытом каталоге. Совпадение требует ручной проверки и само по себе не доказывает наличие персональных данных.',moderationReviewOpen:'Проверить безопасность контента',moderationReviewClose:'К модулям',moderationReviewRefresh:'Проверить снова',moderationReviewLoading:'Проверяем открытые учебные материалы…',moderationReviewReady:'Первичная проверка контента завершена.',moderationReviewUnavailable:'Не удалось проверить право MODERATION CENTER или открытый каталог.',moderationReviewTotal:'Опубликованных записей',moderationReviewIin:'Возможные шаблоны ИИН',moderationReviewEmail:'Возможные электронные адреса',moderationReviewPhone:'Возможные номера телефонов',moderationReviewScope:'Проверяется только опубликованный учебный каталог, загруженный на этой странице. Обращения, аккаунты, ИИН пользователей, прогресс, заметки и Supabase не читаются. Результат не сохраняется, ИИ не вызывается, изменения не вносятся.' });
  Object.assign(copy.en, { moderationReviewTitle:'Published content safety review',moderationReviewIntro:'A heuristic scan of the public catalog for possible national ID numbers, email addresses, and phone numbers. A match needs human review and does not prove personal data is present.',moderationReviewOpen:'Review content safety',moderationReviewClose:'Back to modules',moderationReviewRefresh:'Check again',moderationReviewLoading:'Scanning public learning content…',moderationReviewReady:'Initial content review is complete.',moderationReviewUnavailable:'Could not verify MODERATION CENTER access or the public catalog.',moderationReviewTotal:'Published records',moderationReviewIin:'Possible national ID patterns',moderationReviewEmail:'Possible email addresses',moderationReviewPhone:'Possible phone numbers',moderationReviewScope:'Only the published learning catalog loaded on this page is scanned. Requests, accounts, user ID numbers, progress, notes, and Supabase are not read. Results are not saved, AI is not called, and no content is changed.' });
  const byId = id => document.getElementById(id);
  const ADMIN_THEME_KEY = 'lc_admin_theme_v1';
  const ADMIN_MOTION_KEY = 'lc_admin_motion_v1';
  const ADMIN_TABLE_DENSITY_KEY = 'lc_admin_table_density_v1';
  const MAX_ADMIN_GRANT_TERM_MS = 365 * 24 * 60 * 60 * 1000;
  const ADMIN_GRANT_SAFETY_MARGIN_MS = 15 * 60 * 1000;
  Object.assign(copy.kk, { roleAccessExpiryMax:'Әкімшілік қолжетімділік мерзімі 365 күннен аспауға тиіс.' });
  Object.assign(copy.ru, { roleAccessExpiryMax:'Срок выдаваемого административного доступа не может превышать 365 дней.' });
  Object.assign(copy.en, { roleAccessExpiryMax:'An administrator access grant can last no longer than 365 days.' });
  const views = ['loginView','mfaView','deniedView','loadingView','dashboardView'];
  let lang = 'ru';
  let client;
  let factorId = '';
  let busy = false;
  let userEmail = '';
  const ADMIN_PINNED_MODULES_KEY = 'lc_admin_pinned_modules_v1';
  const MAX_PINNED_MODULES = 12;
  const ADMIN_SAVED_MODULE_FILTERS_KEY = 'lc_admin_saved_module_filters_v1';
  const MAX_SAVED_MODULE_FILTERS = 10;
  let activeStatus = '';
  let activeStatusError = true;
  let translationExpectedRevision = null;
  let auditBusy = false;
  let auditCursor = null;
  let auditBackFocus = null;
  let auditRows = [];
  let healthBusy = false;
  let healthBackFocus = null;
  let healthRows = [];
  let healthCheckedAt = null;
  let releaseBusy = false;
  let releaseBackFocus = null;
  let releaseCheckedAt = null;
  let releaseUnavailable = false;
  let translationLoadedFor = '';
  let translationOriginalBody = '';
  let translationBackFocus = null;
  let translationBusy = false;
  let activeModules = [];
  let modulePinStatusKey = '';
  let moduleFilterStatusKey = '';
  let adminUserId = '';
  let analyticsSnapshot = null;

  try { const saved = localStorage.getItem('lc_lang'); if (saved === 'kk' || saved === 'ru' || saved === 'en') lang = saved; } catch {}

  Object.assign(copy.kk, { caseDraftReadinessTitle:'Толтыруды тексеру',caseDraftReadinessNote:'Бұл тек өрістердің толтырылуын тексереді, заңдық дәлдікті емес. Черновик жарияланбайды.',caseDraftReadinessSummary:'{ready} / 3 тілдің мәтін өрістері толық.',caseDraftFieldsComplete:'Өрістер толтырылған',caseDraftFieldsIncomplete:'Толтыру керек',caseDraftMissingPrefix:'Бос өрістер: ',caseDraftCommonLabel:'Ортақ өрістер',caseDraftCommonComplete:'Санат, құқықтық негіз және формат толтырылған.',caseDraftCommonIncomplete:'Толтыру керек: ',caseDraftMissingOptions:'Жауап нұсқалары' });
  Object.assign(copy.ru, { caseDraftReadinessTitle:'Проверка заполнения',caseDraftReadinessNote:'Проверяется только заполненность полей, а не юридическая точность. Черновик остаётся неопубликованным.',caseDraftReadinessSummary:'Текст заполнен на {ready} из 3 языков.',caseDraftFieldsComplete:'Поля заполнены',caseDraftFieldsIncomplete:'Нужно заполнить',caseDraftMissingPrefix:'Пустые поля: ',caseDraftCommonLabel:'Общие поля',caseDraftCommonComplete:'Категория, правовая основа и формат указаны.',caseDraftCommonIncomplete:'Нужно заполнить: ',caseDraftMissingOptions:'Варианты ответа' });
  Object.assign(copy.en, { caseDraftReadinessTitle:'Completeness check',caseDraftReadinessNote:'This checks whether fields are filled in, not legal accuracy. The draft remains unpublished.',caseDraftReadinessSummary:'Text fields are complete in {ready} of 3 languages.',caseDraftFieldsComplete:'Fields complete',caseDraftFieldsIncomplete:'Needs content',caseDraftMissingPrefix:'Missing: ',caseDraftCommonLabel:'Shared fields',caseDraftCommonComplete:'Category, legal basis, and exercise format are set.',caseDraftCommonIncomplete:'Complete: ',caseDraftMissingOptions:'Answer options' });
  Object.assign(copy.kk, { backupCenterTitle:'Дерекқордың сақтық көшірмесі және қалпына келтіру',backupCenterIntro:'Сақтық көшірме жөніндегі қауіпсіз нұсқаулық. Бұл панель көшірме жасамайды, жүктемейді және қалпына келтірмейді.',backupCenterOpen:'Сақтық көшірме нұсқаулығы',backupCenterClose:'Модульдерге',backupCenterStatus:'Сайт жоба тарифін және көшірмелер күйін көрмейді. Оларды Supabase ішінде тексеріңіз.',backupCenterDashboardLink:'Сақтық көшірмелер бөлімін ашу',backupCenterDocsLink:'Supabase ресми нұсқаулығы',backupCenterDaily:'Автоматты күнделікті көшірмелер ақылы жоспарларда қолжетімді; сақтау мерзімі жоспарға байланысты.',backupCenterManual:'Тегін жоспар үшін Supabase CLI арқылы қолмен экспорт жасап, көшірмені жобадан тыс сақтауды ұсынады.',backupCenterDumpLimits:'CLI дерекқор экспорты Auth және Storage схемаларын қамтымайды. Storage нысандарын бөлек сақтау керек; дерекқор файлы аккаунттар мен жүктелген файлдарды өздігінен қалпына келтірмейді.',backupCenterRestore:'Қалпына келтіру ағымдағы деректерді ауыстырып, жобаны уақытша қолжетімсіз етуі мүмкін. Алдымен бөлек жоба не ортада тексеріңіз.',backupCenterSecrets:'Дерекқор құпиясөзін немесе қолжетімділік токенін осы сайтқа, GitHub-қа не чатқа енгізбеңіз. Панель оларды сұрамайды және сақтамайды.',backupCenterLinkUnavailable:'Жоба сілтемесін қауіпсіз анықтау мүмкін болмады. Supabase Dashboard ішінен сақтық көшірме бөлімін қолмен ашыңыз.' });
  Object.assign(copy.ru, { backupCenterTitle:'Резервирование базы и восстановление',backupCenterIntro:'Безопасная памятка по резервированию. Эта панель не создаёт, не загружает и не восстанавливает копии.',backupCenterOpen:'Памятка по резервированию',backupCenterClose:'К модулям',backupCenterStatus:'Сайт не видит тариф проекта и состояние резервных копий. Проверьте их в Supabase.',backupCenterDashboardLink:'Открыть раздел резервных копий',backupCenterDocsLink:'Официальная инструкция Supabase',backupCenterDaily:'Автоматические ежедневные копии доступны на платных планах; сроки хранения зависят от плана.',backupCenterManual:'Для бесплатного плана Supabase рекомендует ручной экспорт через CLI и хранение копии вне проекта.',backupCenterDumpLimits:'Экспорт базы через CLI не включает схемы Auth и Storage. Объекты Storage нужно сохранять отдельно; файл базы сам по себе не восстанавливает учётные записи и загруженные файлы.',backupCenterRestore:'Восстановление может заменить текущие данные и временно сделать проект недоступным. Сначала проверяйте копию в отдельном проекте или среде.',backupCenterSecrets:'Не вводите пароль базы или токен доступа в этот сайт, GitHub или чат. Панель резервирования их не запрашивает и не хранит.',backupCenterLinkUnavailable:'Не удалось безопасно определить ссылку проекта. Откройте резервирование через Supabase Dashboard вручную.' });
  Object.assign(copy.en, { backupCenterTitle:'Database backup and restore',backupCenterIntro:'Safe backup guidance. This panel does not create, download, or restore backups.',backupCenterOpen:'Backup guidance',backupCenterClose:'Back to modules',backupCenterStatus:'This site cannot see the project plan or backup status. Check them in Supabase.',backupCenterDashboardLink:'Open database backups',backupCenterDocsLink:'Official Supabase guide',backupCenterDaily:'Automatic daily backups are available on paid plans; retention depends on the plan.',backupCenterManual:'For the Free plan, Supabase recommends manual CLI exports and keeping a copy outside the project.',backupCenterDumpLimits:'CLI database dumps exclude the Auth and Storage schemas. Storage objects must be backed up separately; a database file alone cannot restore user accounts or uploaded files.',backupCenterRestore:'Restoring may replace current data and make the project temporarily unavailable. Test a copy in a separate project or environment first.',backupCenterSecrets:'Do not enter the database password or access token in this site, GitHub, or chat. This panel never requests or stores them.',backupCenterLinkUnavailable:'The project link could not be determined safely. Open the backups page manually from Supabase Dashboard.' });
  Object.assign(copy.kk, { caseDraftReviewQueueTitle:'Сарапшы тексеру кезегі',caseDraftReviewQueueIntro:'Тек өз нұсқасын жібермеген сарапшыларға арналған соңғы нұсқалар көрсетіледі.',caseDraftReviewQueueEmpty:'Тексеруді күтіп тұрған кейстер жоқ.',caseDraftReviewQueueUnavailable:'Тексеру кезегін жүктеу мүмкін болмады.',caseDraftReviewQueueOpen:'Кейсті ашу',caseDraftReviewQueueCategory:'Санат: {category} · нұсқа {revision}',caseDraftApprovedExport:'Мақұлданған JSON файлын жүктеу',caseDraftApprovedExportReady:'Мақұлданған нұсқа жергілікті JSON файлы ретінде жүктелді.',caseDraftApprovedExportUnavailable:'Соңғы мақұлданған нұсқаны жүктеу мүмкін болмады.' });
  Object.assign(copy.ru, { caseDraftReviewQueueTitle:'Очередь экспертной проверки',caseDraftReviewQueueIntro:'Показываются последние версии, кроме отправленных самим проверяющим.',caseDraftReviewQueueEmpty:'Нет кейсов, ожидающих проверки.',caseDraftReviewQueueUnavailable:'Не удалось загрузить очередь проверки.',caseDraftReviewQueueOpen:'Открыть кейс',caseDraftReviewQueueCategory:'Категория: {category} · версия {revision}',caseDraftApprovedExport:'Скачать согласованный JSON',caseDraftApprovedExportReady:'Согласованная версия скачана как локальный JSON-файл.',caseDraftApprovedExportUnavailable:'Не удалось скачать последнюю одобренную версию.' });
  Object.assign(copy.en, { caseDraftReviewQueueTitle:'Expert review queue',caseDraftReviewQueueIntro:'Shows current revisions that were not submitted by the reviewer.',caseDraftReviewQueueEmpty:'No cases are waiting for review.',caseDraftReviewQueueUnavailable:'Could not load the review queue.',caseDraftReviewQueueOpen:'Open case',caseDraftReviewQueueCategory:'Category: {category} · revision {revision}',caseDraftApprovedExport:'Download approved JSON',caseDraftApprovedExportReady:'The approved revision was downloaded as a local JSON file.',caseDraftApprovedExportUnavailable:'Could not download the current approved revision.' });
  Object.assign(copy.kk, { caseDraftReviewIntro:'Жариялау тек соңғы нұсқаны сарапшы мақұлдап, үш тіл мен Adilet дереккөзі толтырылғаннан кейін қолжетімді.',caseDraftOfficialSource:'Adilet-тегі ресми дереккөз',caseDraftPublishAt:'Жариялау күні мен уақыты',caseDraftPublishHelp:'Дереу жариялау үшін бос қалдырыңыз. Үш тілдегі мәтін мен Adilet сілтемесі міндетті.',caseDraftPublishNow:'Қазір жариялау',caseDraftSchedule:'Жоспарлау',caseDraftPublishConfirm:'Осы сарапшы мақұлдаған нұсқаны жариялау керек пе?',caseDraftScheduleConfirm:'Осы мақұлданған нұсқаны көрсетілген уақытта жоспарлау керек пе?',caseDraftScheduleTimeInvalid:'Жоспарлау үшін болашақтағы уақытты таңдаңыз.',caseDraftArchiveRelease:'Сайттан мұрағаттау',caseDraftArchiveReleaseConfirm:'Бұл кейсті сайт каталогынан мұрағаттау керек пе?',caseDraftPublicationTitle:'Жарияланымдар мен тарих',caseDraftPublicationNone:'Жарияланымдар жоқ.',caseDraftPublicationUnavailable:'Жарияланым тарихын жүктеу мүмкін болмады.',caseDraftPublicationCancel:'Жоспардан алу',caseDraftPublicationScheduled:'Жариялау жоспарланды.',caseDraftPublicationPublished:'Кейс жарияланды.',caseDraftPublicationArchived:'Кейс сайттан мұрағатталды.',caseDraftPublicationCancelled:'Жоспарланған жариялау жойылды.',caseDraftPublicationIncomplete:'Жариялау үшін үш тілдің барлық өрісін және Adilet сілтемесін толтырыңыз.',caseDraftPublicationError:'Жариялау әрекеті орындалмады. Рұқсат пен ағымдағы сарапшылық мақұлдауды тексеріңіз.' });
  Object.assign(copy.ru, { caseDraftReviewIntro:'Публикация доступна после одобрения экспертом актуальной версии, заполнения трёх языков и добавления источника Adilet.',caseDraftOfficialSource:'Официальный источник на Adilet',caseDraftPublishAt:'Дата и время публикации',caseDraftPublishHelp:'Оставьте пустым для немедленной публикации. Нужны три языка и ссылка на Adilet.',caseDraftPublishNow:'Опубликовать сейчас',caseDraftSchedule:'Запланировать',caseDraftPublishConfirm:'Опубликовать эту одобренную экспертом версию?',caseDraftScheduleConfirm:'Запланировать эту одобренную версию на указанное время?',caseDraftScheduleTimeInvalid:'Выберите время в будущем для планирования.',caseDraftArchiveRelease:'Убрать с сайта в архив',caseDraftArchiveReleaseConfirm:'Переместить этот кейс из каталога сайта в архив?',caseDraftPublicationTitle:'Публикации и история',caseDraftPublicationNone:'Публикаций пока нет.',caseDraftPublicationUnavailable:'Не удалось загрузить историю публикаций.',caseDraftPublicationCancel:'Отменить расписание',caseDraftPublicationScheduled:'Публикация запланирована.',caseDraftPublicationPublished:'Кейс опубликован.',caseDraftPublicationArchived:'Кейс перемещён в архив сайта.',caseDraftPublicationCancelled:'Запланированная публикация отменена.',caseDraftPublicationIncomplete:'Для публикации заполните все поля на трёх языках и добавьте ссылку Adilet.',caseDraftPublicationError:'Не удалось выполнить публикацию. Проверьте доступ и актуальное экспертное одобрение.' });
  Object.assign(copy.en, { caseDraftReviewIntro:'Publishing is available after an expert approves the current revision, all three languages are complete, and an Adilet source is added.',caseDraftOfficialSource:'Official Adilet source',caseDraftPublishAt:'Publication date and time',caseDraftPublishHelp:'Leave empty to publish now. All three languages and an Adilet link are required.',caseDraftPublishNow:'Publish now',caseDraftSchedule:'Schedule',caseDraftPublishConfirm:'Publish this expert-approved revision?',caseDraftScheduleConfirm:'Schedule this approved revision for the selected time?',caseDraftScheduleTimeInvalid:'Choose a future time to schedule publication.',caseDraftArchiveRelease:'Archive from the site',caseDraftArchiveReleaseConfirm:'Remove this case from the public catalog and archive it?',caseDraftPublicationTitle:'Publications and history',caseDraftPublicationNone:'No publications yet.',caseDraftPublicationUnavailable:'Could not load publication history.',caseDraftPublicationCancel:'Cancel schedule',caseDraftPublicationScheduled:'Publication scheduled.',caseDraftPublicationPublished:'Case published.',caseDraftPublicationArchived:'Case archived from the site.',caseDraftPublicationCancelled:'Scheduled publication cancelled.',caseDraftPublicationIncomplete:'Fill every field in all three languages and add an Adilet link before publishing.',caseDraftPublicationError:'Publication failed. Check access and current expert approval.' });
  Object.assign(copy.kk, { userDirectoryOpen:'Аккаунттар тізімін ашу',userDirectorySearchLabel:'Жүктелген беттен ID іздеу',userDirectoryFilterLabel:'Жүктелген бет сүзгісі',userDirectoryFilterAll:'Барлығы',userDirectoryFilterConfirmed:'Email расталған',userDirectoryFilterUnconfirmed:'Email расталмаған',userDirectoryFilterRestricted:'Шектеуі бар',userDirectoryFilterUnrestricted:'Шектеусіз',userDirectoryPrevious:'Артқа',userDirectoryNext:'Келесі',userDirectoryLoading:'Аккаунттардың қорғалған бетін жүктеу…',userDirectoryLoaded:'Қорғалған бет жүктелді',userDirectoryEmpty:'Бұл бет сүзгіге сай аккаунттарды қамтымайды.',userDirectoryPage:'Бет',userDirectoryOpenDetails:'Мәліметтерді ашу',userDirectoryCopyId:'ID көшіру',userDirectoryIdCopied:'ID көшірілді',userDirectoryCopyFailed:'ID көшіру мүмкін болмады',userDirectoryScope:'Тізімде тек ID, жасалған күн, email расталуы және шектеудің бар-жоғы көрсетіледі. ЖСН, байланыс деректері, есімдер, метадеректер мен оқу жазбалары көрсетілмейді. Сүзгі жүктелген 25 аккаунтқа қолданылады.' });
  Object.assign(copy.ru, { userDirectoryOpen:'Открыть список аккаунтов',userDirectorySearchLabel:'Поиск ID на загруженной странице',userDirectoryFilterLabel:'Фильтр загруженной страницы',userDirectoryFilterAll:'Все',userDirectoryFilterConfirmed:'Email подтверждён',userDirectoryFilterUnconfirmed:'Email не подтверждён',userDirectoryFilterRestricted:'С ограничением',userDirectoryFilterUnrestricted:'Без ограничения',userDirectoryPrevious:'Назад',userDirectoryNext:'Далее',userDirectoryLoading:'Загружаем защищённую страницу аккаунтов…',userDirectoryLoaded:'Защищённая страница загружена',userDirectoryEmpty:'На этой странице нет аккаунтов, подходящих под фильтр.',userDirectoryPage:'Страница',userDirectoryOpenDetails:'Открыть сведения',userDirectoryCopyId:'Копировать ID',userDirectoryIdCopied:'ID скопирован',userDirectoryCopyFailed:'Не удалось скопировать ID',userDirectoryScope:'Список показывает только ID, дату создания, подтверждение email и наличие ограничения. ИИН, контакты, имена, метаданные и учебные записи не выводятся. Фильтр применяется к загруженным 25 аккаунтам.' });
  Object.assign(copy.en, { userDirectoryOpen:'Open account directory',userDirectorySearchLabel:'Search IDs on the loaded page',userDirectoryFilterLabel:'Loaded-page filter',userDirectoryFilterAll:'All',userDirectoryFilterConfirmed:'Email confirmed',userDirectoryFilterUnconfirmed:'Email unconfirmed',userDirectoryFilterRestricted:'Restricted',userDirectoryFilterUnrestricted:'Unrestricted',userDirectoryPrevious:'Previous',userDirectoryNext:'Next',userDirectoryLoading:'Loading a protected account page…',userDirectoryLoaded:'Protected page loaded',userDirectoryEmpty:'No accounts on this page match the filter.',userDirectoryPage:'Page',userDirectoryOpenDetails:'Open details',userDirectoryCopyId:'Copy ID',userDirectoryIdCopied:'ID copied',userDirectoryCopyFailed:'Could not copy the ID',userDirectoryScope:'The list shows only IDs, creation dates, email-confirmation state, and whether a restriction is active. It does not show IIN, contact details, names, metadata, or learning records. Filters apply to the 25 accounts currently loaded.' });
  Object.assign(copy.kk, { userDirectorySearchPlaceholder:'00000000-0000-0000-0000-000000000000' });
  Object.assign(copy.ru, { userDirectorySearchPlaceholder:'00000000-0000-0000-0000-000000000000' });
  Object.assign(copy.en, { userDirectorySearchPlaceholder:'00000000-0000-0000-0000-000000000000' });
  Object.assign(copy.kk, { userManagementTrainingSearchLabel:'Оқу аккаунтының ID-і' });
  Object.assign(copy.ru, { userManagementTrainingSearchLabel:'ID учебного аккаунта' });
  Object.assign(copy.en, { userManagementTrainingSearchLabel:'Training account ID' });
  Object.assign(copy.kk, { userDirectoryTraining:'Оқу режимі · 100 аккаунт',userDirectoryTrainingExit:'Оқудан шығу',userDirectoryTrainingBanner:'Оқу режимі: 100 синтетикалық аккаунт тек осы бетте жасалды. Оқу деректерін көрсету үшін Supabase Auth шақырылмайды; нақты аккаунттар оқылмайды және өзгертілмейді.',userDirectorySampleLoaded:'Оқу үлгісі жүктелді' });
  Object.assign(copy.ru, { userDirectoryTraining:'Учебный режим · 100 аккаунтов',userDirectoryTrainingExit:'Выйти из режима',userDirectoryTrainingBanner:'Учебный режим: 100 синтетических аккаунтов созданы только в этой странице. Для показа учебных данных Supabase Auth не вызывается; реальные аккаунты не читаются и не изменяются.',userDirectorySampleLoaded:'Загружен учебный набор' });
  Object.assign(copy.en, { userDirectoryTraining:'Training mode · 100 accounts',userDirectoryTrainingExit:'Exit training mode',userDirectoryTrainingBanner:'Training mode: 100 synthetic accounts exist only in this page. Supabase Auth is not called to show the training data; real accounts are not read or changed.',userDirectorySampleLoaded:'Training sample loaded' });
  function t(key) { return statusCopy[lang]?.[key] || copy[lang][key] || copy.ru[key] || key; }
  function createAdminIcon(name, size = 20) {
    const icons = window.LEGAL_CASE_ICONS;
    return icons?.has(name) ? icons.createIcon(name, { size }) : null;
  }
  function getAdminThemePreference() {
    try {
      const saved = localStorage.getItem(ADMIN_THEME_KEY);
      return ['dark', 'light', 'system'].includes(saved) ? saved : 'system';
    } catch { return 'system'; }
  }
  function updateThemeColorMeta(theme) {
    const meta = byId('themeColorMeta');
    if (!meta) return;
    const light = theme === 'light' || (theme === 'system' && window.matchMedia?.('(prefers-color-scheme: light)').matches);
    meta.content = light ? '#F2F5F9' : '#0B1528';
  }
  function applyAdminTheme(theme, { persist = false } = {}) {
    const value = ['dark', 'light', 'system'].includes(theme) ? theme : 'system';
    document.documentElement.dataset.theme = value;
    const control = byId('adminThemeSelect');
    if (control) control.value = value;
    updateThemeColorMeta(value);
    if (persist) {
      try { localStorage.setItem(ADMIN_THEME_KEY, value); } catch {}
    }
  }
  function getAdminMotionPreference() {
    try { return localStorage.getItem(ADMIN_MOTION_KEY) === 'off' ? 'off' : 'system'; }
    catch { return 'system'; }
  }
  function applyAdminMotion(motion, { persist = false } = {}) {
    const value = motion === 'off' ? 'off' : 'system';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
    document.documentElement.dataset.motion = value === 'off' || reduced ? 'off' : 'on';
    const control = byId('adminMotionSelect');
    if (control) control.value = value;
    if (persist) {
      try { localStorage.setItem(ADMIN_MOTION_KEY, value); } catch {}
    }
  }
  function getAdminTableDensity() {
    try {
      const saved = localStorage.getItem(ADMIN_TABLE_DENSITY_KEY);
      return ['compact', 'standard', 'comfortable'].includes(saved) ? saved : 'standard';
    } catch { return 'standard'; }
  }
  function applyAdminTableDensity(density, { persist = false } = {}) {
    const value = ['compact', 'standard', 'comfortable'].includes(density) ? density : 'standard';
    document.documentElement.dataset.adminTableDensity = value;
    const control = byId('adminTableDensity');
    if (control) control.value = value;
    if (persist) {
      try { localStorage.setItem(ADMIN_TABLE_DENSITY_KEY, value); } catch {}
    }
  }
  function setView(id) {
    byId('analyticsPanel').hidden = true;
    byId('userManagementPanel').hidden = true;
    byId('sessionControlPanel').hidden = true;
    byId('supportCenterPanel').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('legalIndexReviewPanel').hidden = true;
    byId('securityReviewPanel').hidden = true;
    byId('shieldReviewPanel').hidden = true;
    byId('campusReviewPanel').hidden = true;
    byId('universityReviewPanel').hidden = true;
    byId('examReviewPanel').hidden = true;
    byId('certificateReviewPanel').hidden = true;
    byId('legalAiReviewPanel').hidden = true;
    byId('resourceReviewPanel').hidden = true;
    byId('roleCatalogPanel').hidden = true;
    byId('caseProReviewPanel').hidden = true;
    for (const view of views) byId(view).hidden = view !== id;
  }
  function status(key, isError = true) {
    activeStatus = key;
    activeStatusError = isError;
    const node = byId('status');
    node.textContent = key ? t(key) : '';
    node.hidden = !key;
    node.dataset.error = String(isError);
  }
  function renderLanguage() {
    document.documentElement.lang = lang;
    document.title = t('admin') + ' · LEGAL CASE';
    document.querySelectorAll('[data-copy]').forEach(node => { node.textContent = t(node.dataset.copy); });
    document.querySelectorAll('[data-copy-label]').forEach(node => { node.setAttribute('aria-label', t(node.dataset.copyLabel)); });
    document.querySelectorAll('[data-copy-placeholder]').forEach(node => { node.setAttribute('placeholder', t(node.dataset.copyPlaceholder)); });
    const userLookupLabel = byId('userLookupId').labels?.[0];
    if (userLookupLabel) userLookupLabel.textContent = t(userDirectoryTrainingMode ? 'userManagementTrainingSearchLabel' : 'userManagementSearchLabel');
    if (userDirectoryTrainingMode) {
      byId('userLookupId').placeholder = 'TRAINING-ACCOUNT-0001';
      byId('userDirectorySearch').placeholder = 'TRAINING-ACCOUNT-0001';
    }
    byId('modulePinStatus').textContent = modulePinStatusKey ? t(modulePinStatusKey) : '';
    byId('modulePinStatus').hidden = !modulePinStatusKey;
    byId('moduleFilterStatus').textContent = moduleFilterStatusKey ? t(moduleFilterStatusKey) : '';
    byId('moduleFilterStatus').hidden = !moduleFilterStatusKey;
    renderSavedModuleFilters();
    setNotificationMode(notificationMode);
    document.querySelectorAll('[data-lang]').forEach(button => {
      const active = button.dataset.lang === lang;
      button.setAttribute('aria-pressed', String(active));
    });
    if (activeStatus) {
      byId('status').textContent = t(activeStatus);
      byId('status').dataset.error = String(activeStatusError);
    }
    if (analyticsSnapshot) renderAnalyticsSnapshot(analyticsSnapshot);
    if (userDirectoryLoaded) renderUserDirectory();
    if (!byId('homeReviewPanel').hidden && adminHomeLayout) renderAdminHomepageLayout();
  }
  function setBusy(value) {
    busy = value;
    for (const id of ['loginButton','mfaButton','mfaCancel','mfaSetupButton','logout','deniedLogout','refreshModules','copySecret']) {
      const button = byId(id);
      if (button) button.disabled = busy;
    }
  }
  function safeError(key) {
    status(key, true);
    setBusy(false);
  }
  function clearEnrollmentMaterial() {
    byId('manualSecret').textContent = '';
    byId('qrCode').removeAttribute('src');
    byId('qrCode').hidden = true;
    byId('enrollBox').hidden = true;
  }
  function resetLogin() {
    factorId = '';
    userEmail = '';
    adminUserId = '';
    clearEnrollmentMaterial();
    byId('loginForm').reset();
    byId('mfaForm').reset();
    byId('mfaForm').hidden = false;
    byId('mfaSetupButton').hidden = true;
    byId('mfaCancel').hidden = false;
    setView('loginView');
  }

  async function loadModules() {
    status('');
    setBusy(true);
    setView('loadingView');
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error) throw error;
      const modules = Array.isArray(data) ? data : [];
      activeModules = modules;
      if (!modules.length) {
        setView('deniedView');
        status('noModules');
        return;
      }
      byId('accountEmail').textContent = userEmail;
      byId('moduleCount').textContent = String(modules.length);
      renderModules(modules);
      setView('dashboardView');
      status('');
    } catch {
      setView('deniedView');
      safeError('loadError');
      return;
    } finally {
      setBusy(false);
    }
  }
  function renderModules(modules) {
    const root = byId('moduleGroups');
    root.replaceChildren();
    const query = byId('moduleSearch').value.trim().toLocaleLowerCase();
    const selectedGroup = byId('moduleGroupFilter').value;
    const visibleModules = modules.filter(module => {
      const groupKey = groups.find(([, slugs]) => slugs.includes(module.slug))?.[0] || 'groupInfra';
      const title = String(module.title || module.slug || '').toLocaleLowerCase();
      return (selectedGroup === 'all' || groupKey === selectedGroup) && (!query || title.includes(query));
    });
    const resultText = t('moduleResults')
      .replace('{shown}', String(visibleModules.length))
      .replace('{total}', String(modules.length));
    byId('moduleResults').textContent = resultText;
    const remaining = new Map(visibleModules.map(module => [module.slug, module]));
    const pinnedSlugs = getPinnedModuleSlugs();
    const pinnedModules = visibleModules.filter(module => pinnedSlugs.includes(module.slug));
    if (pinnedModules.length) {
      const section = document.createElement('section');
      section.className = 'module-group module-pinned-group';
      const heading = document.createElement('h3');
      const star = document.createElement('span');
      star.setAttribute('aria-hidden', 'true');
      star.textContent = '★';
      heading.append(star, document.createTextNode(t('pinnedModules')));
      const shortcuts = document.createElement('div');
      shortcuts.className = 'module-pinned-shortcuts';
      for (const module of pinnedModules) {
        const shortcut = document.createElement('button');
        shortcut.type = 'button';
        shortcut.className = 'module-pinned-shortcut';
        shortcut.textContent = String(module.title || module.slug || '');
        shortcut.setAttribute('aria-label', t('openPinnedModule').replace('{title}', String(module.title || module.slug || '')));
        shortcut.addEventListener('click', () => {
          const card = [...root.querySelectorAll('.module-card[data-module-slug]')].find(node => node.dataset.moduleSlug === module.slug);
          if (!card) return;
          const behavior = document.documentElement.dataset.motion === 'off' ? 'auto' : 'smooth';
          card.scrollIntoView({ behavior, block: 'center' });
          card.focus({ preventScroll: true });
        });
        shortcuts.append(shortcut);
      }
      section.append(heading, shortcuts);
      root.append(section);
    }
    for (const [groupKey, slugs] of groups) {
      const items = slugs.map(slug => remaining.get(slug)).filter(Boolean);
      for (const item of items) remaining.delete(item.slug);
      if (!items.length) continue;
      const section = document.createElement('section');
      section.className = 'module-group';
      const heading = document.createElement('h3');
      const groupIcon = createAdminIcon(ADMIN_GROUP_ICONS[groupKey]);
      if (groupIcon) heading.append(groupIcon);
      heading.append(document.createTextNode(t(groupKey)));
      const grid = document.createElement('div');
      grid.className = 'module-grid';
      grid.setAttribute('role','list');
      for (const module of items) grid.append(createModuleCard(module));
      section.append(heading, grid);
      root.append(section);
    }
    if (remaining.size) {
      const section = document.createElement('section');
      section.className = 'module-group';
      const heading = document.createElement('h3');
      const groupIcon = createAdminIcon(ADMIN_GROUP_ICONS.groupInfra);
      if (groupIcon) heading.append(groupIcon);
      heading.append(document.createTextNode(t('groupInfra')));
      const grid = document.createElement('div');
      grid.className = 'module-grid';
      for (const module of remaining.values()) grid.append(createModuleCard(module));
      section.append(heading, grid);
      root.append(section);
    }
  }
  function handleAdminQuickSearch(event) {
    if (event.defaultPrevented || byId('dashboardView').hidden || !activeModules.length) return;
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return;
    const search = byId('moduleSearch');
    if (event.target !== search && event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    search.focus({ preventScroll: true });
    search.select();
  }
  function getSavedModuleFilters() {
    try {
      const raw = localStorage.getItem(ADMIN_SAVED_MODULE_FILTERS_KEY) || '[]';
      if (raw.length > 8192) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const allowedGroups = new Set(['all', ...groups.map(([key]) => key)]);
      const normalized = [];
      for (const item of parsed) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
        const query = typeof item.query === 'string' ? item.query.trim() : '';
        const group = typeof item.group === 'string' ? item.group : '';
        if (query.length > 100 || !allowedGroups.has(group)) continue;
        if (normalized.some(saved => saved.query === query && saved.group === group)) continue;
        normalized.push({ query, group });
        if (normalized.length >= MAX_SAVED_MODULE_FILTERS) break;
      }
      return normalized;
    } catch { return []; }
  }
  function renderSavedModuleFilters() {
    const select = byId('savedModuleFilter');
    const previous = select.value;
    const filters = getSavedModuleFilters();
    select.replaceChildren();
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = t('savedModuleFiltersEmpty');
    select.append(placeholder);
    filters.forEach((filter, index) => {
      const option = document.createElement('option');
      option.value = String(index);
      option.textContent = filter.query ? `${t(filter.group === 'all' ? 'moduleAllGroups' : filter.group)} · ${filter.query}` : t(filter.group === 'all' ? 'moduleAllGroups' : filter.group);
      select.append(option);
    });
    if (previous !== '' && Number(previous) < filters.length) select.value = previous;
    byId('removeModuleFilter').disabled = !select.value;
  }
  function setModuleFilterStatus(key) {
    moduleFilterStatusKey = key;
    byId('moduleFilterStatus').textContent = key ? t(key) : '';
    byId('moduleFilterStatus').hidden = !key;
  }
  function saveCurrentModuleFilter() {
    const query = byId('moduleSearch').value.trim();
    const group = byId('moduleGroupFilter').value;
    const filters = getSavedModuleFilters();
    const existing = filters.findIndex(filter => filter.query === query && filter.group === group);
    if (existing >= 0) {
      renderSavedModuleFilters();
      byId('savedModuleFilter').value = String(existing);
      byId('removeModuleFilter').disabled = false;
      setModuleFilterStatus('moduleFilterExists');
      return;
    }
    if (filters.length >= MAX_SAVED_MODULE_FILTERS) {
      setModuleFilterStatus('moduleFilterLimit');
      return;
    }
    filters.push({ query, group });
    try { localStorage.setItem(ADMIN_SAVED_MODULE_FILTERS_KEY, JSON.stringify(filters)); }
    catch { setModuleFilterStatus('moduleFilterStorageError'); return; }
    renderSavedModuleFilters();
    byId('savedModuleFilter').value = String(filters.length - 1);
    byId('removeModuleFilter').disabled = false;
    setModuleFilterStatus('moduleFilterSaved');
  }
  function applySavedModuleFilter() {
    if (!byId('savedModuleFilter').value) {
      byId('removeModuleFilter').disabled = true;
      return;
    }
    const index = Number(byId('savedModuleFilter').value);
    const filter = getSavedModuleFilters()[index];
    byId('removeModuleFilter').disabled = !filter;
    if (!filter) return;
    byId('moduleSearch').value = filter.query;
    byId('moduleGroupFilter').value = filter.group;
    setModuleFilterStatus('');
    renderModules(activeModules);
  }
  function removeSavedModuleFilter() {
    if (!byId('savedModuleFilter').value) return;
    const index = Number(byId('savedModuleFilter').value);
    const filters = getSavedModuleFilters();
    if (!Number.isInteger(index) || index < 0 || index >= filters.length) return;
    filters.splice(index, 1);
    try { localStorage.setItem(ADMIN_SAVED_MODULE_FILTERS_KEY, JSON.stringify(filters)); }
    catch { setModuleFilterStatus('moduleFilterStorageError'); return; }
    renderSavedModuleFilters();
    byId('savedModuleFilter').value = '';
    byId('removeModuleFilter').disabled = true;
    setModuleFilterStatus('moduleFilterRemoved');
  }
  function clearSavedModuleFilterSelection() {
    byId('savedModuleFilter').value = '';
    byId('removeModuleFilter').disabled = true;
    setModuleFilterStatus('');
  }
  function getPinnedModuleSlugs() {
    try {
      const raw = localStorage.getItem(ADMIN_PINNED_MODULES_KEY) || '[]';
      if (raw.length > 4096) return [];
      const saved = JSON.parse(raw);
      return Array.isArray(saved)
        ? [...new Set(saved.filter(slug => typeof slug === 'string' && /^[a-z0-9][a-z0-9-]{0,79}$/.test(slug)))].slice(0, MAX_PINNED_MODULES)
        : [];
    } catch { return []; }
  }
  function togglePinnedModule(slug) {
    const current = getPinnedModuleSlugs();
    const pinned = current.includes(slug);
    if (!pinned && current.length >= MAX_PINNED_MODULES) {
      setModulePinStatus('modulePinLimit');
      return;
    }
    const updated = pinned ? current.filter(value => value !== slug) : [...current, slug];
    try { localStorage.setItem(ADMIN_PINNED_MODULES_KEY, JSON.stringify(updated)); }
    catch {
      setModulePinStatus('modulePinStorageError');
      return;
    }
    setModulePinStatus(pinned ? 'moduleUnpinned' : 'modulePinned');
    renderModules(activeModules);
    const replacement = [...byId('moduleGroups').querySelectorAll('[data-pin-slug]')].find(node => node.dataset.pinSlug === slug);
    replacement?.focus();
  }
  function setModulePinStatus(key) {
    modulePinStatusKey = key;
    byId('modulePinStatus').textContent = key ? t(key) : '';
    byId('modulePinStatus').hidden = !key;
  }
  function createModuleCard(module) {
    const card = document.createElement('article');
    card.className = 'module-card';
    card.setAttribute('role','listitem');
    card.dataset.moduleSlug = module.slug;
    card.tabIndex = -1;
    const mark = document.createElement('span');
    mark.className = 'module-mark';
    mark.setAttribute('aria-hidden','true');
    const groupKey = groups.find(([, slugs]) => slugs.includes(module.slug))?.[0] || 'groupInfra';
    const icon = createAdminIcon(ADMIN_GROUP_ICONS[groupKey]);
    if (icon) mark.append(icon);
    else mark.textContent = '✓';
    const title = document.createElement('strong');
    title.textContent = String(module.title || module.slug || '');
    const description = document.createElement('div');
    description.className = 'module-card-copy';
    description.append(title);
    const status = document.createElement('span');
    const panelConnected = connectedModuleSlugs.has(module.slug);
    status.className = 'module-status';
    status.dataset.moduleStatus = panelConnected ? 'ready' : 'pending';
    status.textContent = t(panelConnected ? 'moduleStatusReady' : 'moduleStatusPending');
    description.append(status);
    card.append(mark, description);
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'module-pin';
    pin.dataset.pinSlug = module.slug;
    const pinned = getPinnedModuleSlugs().includes(module.slug);
    pin.setAttribute('aria-pressed', String(pinned));
    pin.setAttribute('aria-label', t(pinned ? 'unpinModule' : 'pinModule').replace('{title}', String(module.title || module.slug || '')));
    pin.textContent = pinned ? '★' : '☆';
    pin.addEventListener('click', () => togglePinnedModule(module.slug));
    card.append(pin);
    if (module.slug === 'analytics-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('analyticsOpen');
      action.dataset.moduleAction = 'analytics-center';
      action.addEventListener('click', () => openAnalytics(action));
      card.append(action);
    }
    if (module.slug === 'translation-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('translationOpen');
      action.addEventListener('click', () => openTranslationCenter(action));
      card.append(action);
    }
    if (module.slug === 'notification-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('notificationOpen');
      action.dataset.moduleAction = 'notification-center';
      action.addEventListener('click', () => openNotificationCenter(action));
      card.append(action);
    }
    if (module.slug === 'maintenance-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('maintenanceOpen');
      action.dataset.moduleAction = 'maintenance-center';
      action.addEventListener('click', () => openNotificationCenter(action, 'maintenance'));
      card.append(action);
    }
    if (module.slug === 'session-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('sessionControlOpen');
      action.dataset.moduleAction = 'session-control';
      action.addEventListener('click', () => openSessionControl(action));
      card.append(action);
    }
    if (module.slug === 'support-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('supportCenterOpen');
      action.dataset.moduleAction = 'support-center';
      action.addEventListener('click', () => openSupportCenter(action));
      card.append(action);
    }
    if (module.slug === 'feature-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.dataset.moduleAction = 'feature-control';
      action.textContent = t('featureInventoryOpen');
      action.addEventListener('click', () => openFeatureInventory(action));
      card.append(action);
    }
    if (module.slug === 'platform-settings') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.dataset.moduleAction = 'platform-settings';
      action.textContent = t('platformReviewOpen');
      action.addEventListener('click', () => openPlatformReview(action));
      card.append(action);
    }
    if (module.slug === 'audit-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('auditOpen');
      action.dataset.moduleAction = 'audit-center';
      action.addEventListener('click', () => openAuditCenter(action));
      card.append(action);
    }
    if (module.slug === 'system-health') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('healthOpen');
      action.dataset.moduleAction = 'system-health';
      action.addEventListener('click', () => openSystemHealth(action));
      card.append(action);
    }
    if (module.slug === 'release-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('releaseOpen');
      action.dataset.moduleAction = 'release-center';
      action.addEventListener('click', () => openReleaseCenter(action));
      card.append(action);
    }
    if (module.slug === 'report-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('reportOpen');
      action.dataset.moduleAction = 'report-center';
      action.addEventListener('click', () => openContentReport(action));
      card.append(action);
    }
    if (module.slug === 'legal-code-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('legalCodeOpen');
      action.dataset.moduleAction = 'legal-code-center';
      action.addEventListener('click', () => openLegalCodeCenter(action));
      card.append(action);
    }
    if (module.slug === 'academy-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('academyReviewOpen');
      action.dataset.moduleAction = 'academy-management';
      action.addEventListener('click', () => openAcademyReview(action));
      card.append(action);
    }
    if (module.slug === 'case-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('caseReviewOpen');
      action.dataset.moduleAction = 'case-management';
      action.addEventListener('click', () => openCaseReview(action));
      card.append(action);
      const draftAction = document.createElement('button');
      draftAction.type = 'button';
      draftAction.className = 'button secondary module-action';
      draftAction.textContent = t('caseDraftOpen');
      draftAction.dataset.moduleAction = 'case-drafts';
      draftAction.addEventListener('click', () => openCaseDraftWorkspace(draftAction));
      card.append(draftAction);
    }
    if (module.slug === 'moderation-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('moderationReviewOpen');
      action.dataset.moduleAction = 'moderation-center';
      action.addEventListener('click', () => openModerationReview(action));
      card.append(action);
    }
    if (module.slug === 'backup-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('backupCenterOpen');
      action.dataset.moduleAction = 'backup-center';
      action.addEventListener('click', () => void openBackupCenter(action));
      card.append(action);
    }
    if (module.slug === 'case-pro-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('caseProReviewOpen');
      action.dataset.moduleAction = 'case-pro-management';
      action.addEventListener('click', () => openCaseProReview(action));
      card.append(action);
    }
    if (module.slug === 'legal-help-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('legalHelpOpen');
      action.dataset.moduleAction = 'legal-help-center';
      action.addEventListener('click', () => openLegalHelpCenter(action));
      card.append(action);
    }
    if (module.slug === 'design-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('designReviewOpen');
      action.dataset.moduleAction = 'design-control';
      action.addEventListener('click', () => openDesignReview(action));
      card.append(action);
    }
    if (module.slug === 'navigation-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('navigationReviewOpen');
      action.dataset.moduleAction = 'navigation-control';
      action.addEventListener('click', () => openNavigationReview(action));
      card.append(action);
    }
    if (module.slug === 'homepage-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('homeReviewOpen');
      action.dataset.moduleAction = 'homepage-control';
      action.addEventListener('click', () => openHomeReview(action));
      card.append(action);
    }
    if (module.slug === 'privacy-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('privacyReviewOpen');
      action.dataset.moduleAction = 'privacy-center';
      action.addEventListener('click', () => openPrivacyReview(action));
      card.append(action);
    }
    if (module.slug === 'responsibility-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('responsibilityReviewOpen');
      action.dataset.moduleAction = 'responsibility-control';
      action.addEventListener('click', () => openResponsibilityReview(action));
      card.append(action);
    }
    if (module.slug === 'legal-index-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('legalIndexReviewOpen');
      action.dataset.moduleAction = 'legal-index-control';
      action.addEventListener('click', () => openLegalIndexReview(action));
      card.append(action);
    }
    if (module.slug === 'security-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('securityReviewOpen');
      action.dataset.moduleAction = 'security-center';
      action.addEventListener('click', () => openSecurityReview(action));
      card.append(action);
    }
    if (module.slug === 'legal-shield-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('shieldReviewOpen');
      action.dataset.moduleAction = 'legal-shield-control';
      action.addEventListener('click', () => openShieldReview(action));
      card.append(action);
    }
    if (module.slug === 'campus-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('campusReviewOpen');
      action.dataset.moduleAction = 'campus-management';
      action.addEventListener('click', () => openCampusReview(action));
      card.append(action);
    }
    if (module.slug === 'arena-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('arenaReviewOpen');
      action.dataset.moduleAction = 'arena-management';
      action.addEventListener('click', () => openArenaReview(action));
      card.append(action);
    }
    if (module.slug === 'university-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('universityReviewOpen');
      action.dataset.moduleAction = 'university-management';
      action.addEventListener('click', () => openUniversityReview(action));
      card.append(action);
    }
    if (module.slug === 'exam-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('examReviewOpen');
      action.dataset.moduleAction = 'exam-management';
      action.addEventListener('click', () => openExamReview(action));
      card.append(action);
    }
    if (module.slug === 'certificate-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('certificateReviewOpen');
      action.dataset.moduleAction = 'certificate-center';
      action.addEventListener('click', () => openCertificateReview(action));
      card.append(action);
    }
    if (module.slug === 'legal-ai-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('aiReviewOpen');
      action.dataset.moduleAction = 'legal-ai-control';
      action.addEventListener('click', () => openLegalAiReview(action));
      card.append(action);
    }
    if (module.slug === 'resource-control') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('resourceReviewOpen');
      action.dataset.moduleAction = 'resource-control';
      action.addEventListener('click', () => openResourceReview(action));
      card.append(action);
    }
    if (module.slug === 'news-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('newsReviewOpen');
      action.dataset.moduleAction = 'news-center';
      action.addEventListener('click', () => openNewsReview(action));
      card.append(action);
    }
    if (module.slug === 'media-library') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('mediaOpen');
      action.dataset.moduleAction = 'media-library';
      action.addEventListener('click', () => openMediaLibrary(action));
      card.append(action);
    }
    if (module.slug === 'role-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('roleCatalogOpen');
      action.dataset.moduleAction = 'role-management';
      action.addEventListener('click', () => openRoleCatalog(action));
      card.append(action);
    }
    if (module.slug === 'access-center') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('accessCenterOpen');
      action.dataset.moduleAction = 'access-center';
      action.addEventListener('click', () => openAccessCenter(action));
      card.append(action);
    }
    if (module.slug === 'user-management') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'button secondary module-action';
      action.textContent = t('userManagementOpen');
      action.dataset.moduleAction = 'user-management';
      action.addEventListener('click', () => openUserManagement(action));
      card.append(action);
    }
    return card;
  }

  async function fetchNavigationSource(path) {
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache: 'no-store', credentials: 'omit' });
    if (!response.ok) throw new Error('source');
    const text = await response.text();
    if (text.length > 2_000_000) throw new Error('source size');
    return text;
  }
  function navigationSnapshot(html) {
    const page = new DOMParser().parseFromString(html, 'text/html');
    const nav = page.querySelector('#mainNav');
    const languageSwitch = page.querySelector('.lang-switch');
    if (!nav || !languageSwitch) throw new Error('navigation');
    const links = [...nav.querySelectorAll('a[href]')].map(link => ({
      href: link.getAttribute('href'),
      label: link.textContent.trim(),
      key: link.getAttribute('data-i18n') || ''
    }));
    const locales = [
      ...[...languageSwitch.querySelectorAll('[data-lang]')].map(node => node.getAttribute('data-lang')),
      ...[...languageSwitch.querySelectorAll('[hreflang]')].map(node => node.getAttribute('hreflang'))
    ].filter(Boolean);
    return { links, locales };
  }
  let navigationReviewBackFocus = null;
  let summarizePublicNavigation = null;
  async function openNavigationReview(button) {
    if (!activeModules.some(module => module.slug === 'navigation-control')) return;
    navigationReviewBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('navigationReviewPanel').hidden = false;
    byId('navigationReviewRefresh').focus();
    await loadNavigationReview();
  }
  function closeNavigationReview() {
    byId('navigationReviewPanel').hidden = true;
    byId('homeReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (navigationReviewBackFocus?.isConnected ? navigationReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadNavigationReview() {
    byId('navigationReviewStatus').textContent = t('navigationReviewLoading');
    byId('navigationReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'navigation-control')) throw new Error('permission');
      const [localHtml, englishHtml, translations] = await Promise.all([
        fetchNavigationSource('index.html'), fetchNavigationSource('en.html'), fetchNavigationSource('app.js')
      ]);
      if (!summarizePublicNavigation) {
        const core = await import('./admin-navigation-core.mjs');
        summarizePublicNavigation = core.summarizePublicNavigation;
      }
      const summary = summarizePublicNavigation({
        localPage: navigationSnapshot(localHtml),
        englishPage: navigationSnapshot(englishHtml),
        translations
      });
      const expected = summary.expectedDestinationCount;
      const metrics = [
        ['navigationReviewLocalLinks', `${summary.local.count} / ${expected}`],
        ['navigationReviewEnglishLinks', `${summary.english.count} / ${expected}`],
        ['navigationReviewShared', `${summary.sharedDestinationCount} / ${expected}`],
        ['navigationReviewMarkup', `${8 - summary.missingMarkupKeys.length} / 8`],
        ['navigationReviewKk', `${8 - summary.missingTranslationKeys.kk.length} / 8`],
        ['navigationReviewRu', `${8 - summary.missingTranslationKeys.ru.length} / 8`],
        ['navigationReviewEnglishLabels', `${summary.englishLabelsPresent} / ${summary.expectedEnglishLabelCount}`],
        ['navigationReviewLocalLocales', `${3 - summary.localMissingLocales.length} / 3`],
        ['navigationReviewEnglishLocales', `${3 - summary.englishMissingLocales.length} / 3`],
        ['navigationReviewLocalMissing', String(summary.local.missingRoutes.length)],
        ['navigationReviewEnglishMissing', String(summary.english.missingRoutes.length)],
        ['navigationReviewDuplicates', String(summary.local.duplicateRoutes.length + summary.english.duplicateRoutes.length)],
        ['navigationReviewUnknown', String(summary.local.unrecognizedHrefs.length + summary.english.unrecognizedHrefs.length)]
      ];
      const fragment = document.createDocumentFragment();
      for (const [key, value] of metrics) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(key);
        const detail = document.createElement('span'); detail.textContent = value;
        item.append(label, detail); fragment.append(item);
      }
      byId('navigationReviewMetrics').append(fragment);
      byId('navigationReviewStatus').textContent = t('navigationReviewReady');
    } catch {
      byId('navigationReviewStatus').textContent = t('navigationReviewUnavailable');
    }
  }

  async function fetchHomeSource(path) {
    if (!['index.html', 'en.html'].includes(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit' });
    if (!response.ok) throw new Error('source');
    const html = await response.text();
    if (html.length > 2_000_000) throw new Error('source size');
    return html;
  }
  function homeSnapshot(html) {
    const page = new DOMParser().parseFromString(html, 'text/html');
    return {
      blocks:[...page.querySelectorAll('[data-home-block]')].map(node => node.getAttribute('data-home-block')),
      customize:Boolean(page.querySelector('#homeCustomizeButton'))
    };
  }
  let homeReviewBackFocus = null;
  let summarizePublicHome = null;
  let homeLayoutModel = null;
  let adminHomeLayout = null;
  let adminHomeRevision = 0;
  let summarizePublicPlatform = null;
  async function openHomeReview(button) {
    if (!activeModules.some(module => module.slug === 'homepage-control')) return;
    homeReviewBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('homeReviewPanel').hidden = false;
    byId('homeReviewRefresh').focus();
    await loadHomeReview();
  }
  function closeHomeReview() {
    byId('homeReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (homeReviewBackFocus?.isConnected ? homeReviewBackFocus : byId('refreshModules')).focus();
  }
  function homeLayoutDirty() {
    return Boolean(adminHomeLayout && JSON.stringify({ version:2, order:adminHomeLayout.order, hidden:adminHomeLayout.hidden }) !== adminHomeLayout.saved);
  }
  function renderAdminHomepageLayout(focusId = null) {
    if (!adminHomeLayout || !homeLayoutModel) return;
    const { HOME_BLOCK_IDS, HOME_DASHBOARD_IDS, HOME_MODULE_IDS, HOME_BLOCK_LABELS } = homeLayoutModel;
    const list = byId('homeLayoutAdminRows');
    const fragment = document.createDocumentFragment();
    for (const group of [
      { ids: HOME_DASHBOARD_IDS, label: t('homeLayoutAdminDashboardGroup') },
      { ids: HOME_MODULE_IDS, label: t('homeLayoutAdminModulesGroup') }
    ]) {
      const headingRow = document.createElement('li');
      headingRow.className = 'home-layout-admin-group-title';
      const heading = document.createElement('h4');
      heading.textContent = group.label;
      headingRow.append(heading);
      fragment.append(headingRow);
      const groupOrder = adminHomeLayout.order.filter((id) => group.ids.includes(id));
      groupOrder.forEach((id, index) => {
      const row = document.createElement('li');
      row.className = 'health-item home-layout-admin-row';
      row.dataset.homeLayoutItem = id;
      const name = document.createElement('strong');
      name.textContent = HOME_BLOCK_LABELS[id]?.[lang] || id;
      const controls = document.createElement('div');
      controls.className = 'home-layout-admin-controls';
      const isRequired = id === 'legal-case' || id === 'academy';
      const visible = !adminHomeLayout.hidden.includes(id);
      const visibilityLabel = document.createElement('label');
      visibilityLabel.className = 'home-layout-admin-visibility';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = visible;
      checkbox.disabled = isRequired;
      checkbox.dataset.homeLayoutVisibility = id;
      checkbox.setAttribute('aria-label', `${t(visible ? 'homeLayoutAdminVisible' : 'homeLayoutAdminHidden')}: ${name.textContent}`);
      const visibilityText = document.createElement('span');
      visibilityText.textContent = isRequired ? t('homeLayoutAdminRequired') : t(visible ? 'homeLayoutAdminVisible' : 'homeLayoutAdminHidden');
      visibilityLabel.append(checkbox, visibilityText);
      controls.append(visibilityLabel);
      for (const [action, key, disabled] of [
        ['up', 'homeLayoutAdminMoveUp', index === 0],
        ['down', 'homeLayoutAdminMoveDown', index === groupOrder.length - 1]
      ]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button secondary';
        button.textContent = t(key);
        button.dataset.homeLayoutAction = action;
        button.dataset.homeLayoutId = id;
        button.disabled = disabled;
        button.setAttribute('aria-label', `${t(key)}: ${name.textContent}`);
        controls.append(button);
      }
      row.append(name, controls);
      fragment.append(row);
      });
    }
    list.replaceChildren(fragment);
    byId('homeLayoutAdminSave').disabled = !homeLayoutDirty();
    if (focusId) list.querySelector(`[data-home-layout-item="${focusId}"] button:not(:disabled), [data-home-layout-item="${focusId}"] input:not(:disabled)`)?.focus();
  }
  function handleAdminHomepageLayoutChange(event) {
    const checkbox = event.target.closest('input[data-home-layout-visibility]');
    if (!checkbox || !adminHomeLayout) return;
    const id = checkbox.dataset.homeLayoutVisibility;
    const hidden = new Set(adminHomeLayout.hidden);
    checkbox.checked ? hidden.delete(id) : hidden.add(id);
    adminHomeLayout.hidden = homeLayoutModel.HOME_BLOCK_IDS.filter(blockId => hidden.has(blockId));
    renderAdminHomepageLayout(id);
  }
  function handleAdminHomepageLayoutClick(event) {
    const button = event.target.closest('button[data-home-layout-action]');
    if (!button || !adminHomeLayout) return;
    const nextOrder = homeLayoutModel.moveHomeBlock(adminHomeLayout.order, button.dataset.homeLayoutId, button.dataset.homeLayoutAction === 'up' ? -1 : 1);
    if (nextOrder.every((id, index) => id === adminHomeLayout.order[index])) return;
    adminHomeLayout.order = nextOrder;
    renderAdminHomepageLayout(button.dataset.homeLayoutId);
  }
  async function loadAdminHomepageLayout() {
    const statusNode = byId('homeLayoutAdminStatus');
    const save = byId('homeLayoutAdminSave');
    statusNode.textContent = t('homeLayoutAdminLoading');
    save.disabled = true;
    try {
      const { data, error } = await client.rpc('lc_admin_homepage_layout_get');
      if (error || !Array.isArray(data) || data.length !== 1 || !Number.isInteger(data[0].revision)) throw new Error('load');
      homeLayoutModel ||= await import('./home-layout-core.mjs');
      const normalized = homeLayoutModel.normalizeHomeLayout(data[0].layout);
      adminHomeRevision = data[0].revision;
      adminHomeLayout = { ...normalized, saved: JSON.stringify(normalized) };
      renderAdminHomepageLayout();
      statusNode.textContent = t('homeLayoutAdminReady');
    } catch {
      adminHomeLayout = null;
      byId('homeLayoutAdminRows').replaceChildren();
      statusNode.textContent = t('homeLayoutAdminUnavailable');
    }
  }
  async function saveAdminHomepageLayout() {
    if (!adminHomeLayout || !homeLayoutDirty()) return;
    const button = byId('homeLayoutAdminSave');
    button.disabled = true;
    byId('homeLayoutAdminStatus').textContent = t('homeLayoutAdminLoading');
    try {
      const layout = { version: 2, order: [...adminHomeLayout.order], hidden: [...adminHomeLayout.hidden] };
      const { data, error } = await client.rpc('lc_admin_homepage_layout_save', {
        p_layout: layout, p_expected_revision: adminHomeRevision
      });
      if (error) {
        if (error.code === '40001') {
          byId('homeLayoutAdminStatus').textContent = t('homeLayoutAdminConflict');
          await loadAdminHomepageLayout();
          byId('homeLayoutAdminStatus').textContent = t('homeLayoutAdminConflict');
          return;
        }
        throw error;
      }
      if (!Array.isArray(data) || data.length !== 1 || !Number.isInteger(data[0].revision)) throw new Error('save');
      adminHomeRevision = data[0].revision;
      adminHomeLayout = { ...layout, saved: JSON.stringify(layout) };
      renderAdminHomepageLayout();
      byId('homeLayoutAdminStatus').textContent = t('homeLayoutAdminSaved');
    } catch {
      byId('homeLayoutAdminStatus').textContent = t('homeLayoutAdminSaveError');
      button.disabled = !homeLayoutDirty();
    }
  }
  function resetAdminHomepageLayout() {
    if (!adminHomeLayout || !homeLayoutModel) return;
    const normalized = homeLayoutModel.normalizeHomeLayout(null);
    adminHomeLayout = { ...normalized, saved: adminHomeLayout.saved };
    renderAdminHomepageLayout();
  }
  let featureInventoryBackFocus = null;
  async function openFeatureInventory(button) {
    if (!activeModules.some(module => module.slug === 'feature-control')) return;
    featureInventoryBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    document.querySelectorAll('.panel').forEach(panel => { panel.hidden = true; });
    byId('featureInventoryPanel').hidden = false;
    byId('featureInventoryRefresh').focus();
    await loadFeatureInventory();
  }
  function closeFeatureInventory() {
    byId('featureInventoryPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (featureInventoryBackFocus?.isConnected ? featureInventoryBackFocus : byId('refreshModules')).focus();
  }
  async function loadFeatureInventory() {
    const status = byId('featureInventoryStatus');
    const rows = byId('featureInventoryRows');
    status.textContent = t('featureInventoryLoading');
    rows.replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_admin_feature_module_states');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'feature-control')) throw new Error('permission');
      const fragment = document.createDocumentFragment();
      let enabledCount = 0;
      for (const module of data) {
        const enabled = module.is_enabled === true;
        const core = module.slug === 'admin-dashboard' || module.slug === 'feature-control';
        if (enabled) enabledCount++;
        const row = document.createElement('li');
        row.className = 'health-item feature-control-row';
        const details = document.createElement('div');
        details.className = 'feature-control-details';
        const title = document.createElement('strong');
        title.textContent = String(module.title || module.slug || '');
        const state = document.createElement('span');
        state.className = enabled ? 'feature-state-enabled' : 'feature-state-disabled';
        state.textContent = t(enabled ? 'featureInventoryEnabled' : 'featureInventoryDisabled');
        const grants = document.createElement('small');
        grants.textContent = t('featureInventoryActiveGrants') + ': ' + (Number(module.active_grants) || 0) + ' · ' + t('featureInventoryArchivedGrants') + ': ' + (Number(module.archived_grants) || 0);
        details.append(title, state, grants);
        const action = document.createElement('button');
        action.type = 'button';
        action.className = 'button secondary';
        action.dataset.featureSlug = String(module.slug || '');
        action.dataset.featureEnabled = String(enabled);
        action.disabled = core;
        action.textContent = core ? t('featureInventoryCore') : t(enabled ? 'featureInventoryTurnOff' : 'featureInventoryTurnOn');
        if (!core) action.setAttribute('aria-label', t(enabled ? 'featureInventoryTurnOff' : 'featureInventoryTurnOn') + ': ' + String(module.title || module.slug || ''));
        row.append(details, action);
        fragment.append(row);
      }
      rows.append(fragment);
      byId('featureInventoryCountValue').textContent = String(data.length);
      byId('featureInventoryConnectedValue').textContent = String(enabledCount);
      byId('featureInventoryPendingValue').textContent = String(data.length - enabledCount);
      status.textContent = t('featureInventoryReady');
    } catch {
      status.textContent = t('featureInventoryUnavailable');
      byId('featureInventoryCountValue').textContent = '—';
      byId('featureInventoryConnectedValue').textContent = '—';
      byId('featureInventoryPendingValue').textContent = '—';
    }
    await loadFeatureInventoryEvents();
  }
  async function loadFeatureInventoryEvents() {
    const status = byId('featureInventoryEventsStatus');
    const rows = byId('featureInventoryEventRows');
    status.textContent = '';
    rows.replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_admin_feature_module_events', { p_limit: 20 });
      if (error || !Array.isArray(data)) throw new Error('events');
      const fragment = document.createDocumentFragment();
      for (const event of data) {
        const row = document.createElement('li');
        row.className = 'health-item feature-event-row';
        const message = document.createElement('span');
        message.textContent = event.module_slug + ' · ' + t(event.enabled ? 'featureInventoryEventEnabled' : 'featureInventoryEventDisabled') + ' · ' + (Number(event.affected_grants) || 0) + ' ' + t('featureInventoryEventGrants');
        const time = document.createElement('time');
        const date = new Date(event.occurred_at);
        time.dateTime = date.toISOString();
        time.textContent = new Intl.DateTimeFormat(document.documentElement.lang || 'ru', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
        row.append(message, time);
        fragment.append(row);
      }
      rows.append(fragment);
    } catch {
      status.textContent = t('featureInventoryEventsUnavailable');
    }
  }
  async function setFeatureModuleState(button) {
    const slug = button.dataset.featureSlug;
    const enabled = button.dataset.featureEnabled !== 'true';
    if (!slug || (!enabled && !window.confirm(t('featureInventoryConfirmDisable')))) return;
    button.disabled = true;
    try {
      const { error } = await client.rpc('lc_admin_set_feature_module', {
        p_module_slug: slug,
        p_enabled: enabled
      });
      if (error) throw error;
      await loadFeatureInventory();
      await loadModules();
    } catch {
      byId('featureInventoryStatus').textContent = t('featureInventoryToggleError');
      button.disabled = false;
    }
  }
  let platformReviewBackFocus = null;
  async function openPlatformReview(button) {
    if (!activeModules.some(module => module.slug === 'platform-settings')) return;
    platformReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    document.querySelectorAll('.panel').forEach(panel => { panel.hidden = true; });
    byId('platformReviewPanel').hidden = false;
    byId('platformReviewRefresh').focus();
    await loadPlatformReview();
  }
  function closePlatformReview() {
    byId('platformReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (platformReviewBackFocus?.isConnected ? platformReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadPlatformReview() {
    const status = byId('platformReviewStatus');
    const rows = byId('platformReviewMetrics');
    status.textContent = t('platformReviewLoading');
    rows.replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'platform-settings')) throw new Error('permission');
      const read = async (path, limit = 131072) => {
        const response = await fetchPublicHealthAsset(path);
        if (!response.ok) throw new Error('public source');
        const declared = Number(response.headers.get('content-length'));
        if (Number.isFinite(declared) && declared > limit) throw new Error('source size');
        const text = await response.text();
        if (new TextEncoder().encode(text).byteLength > limit) throw new Error('source size');
        return text;
      };
      const [buildText, localHtml, englishHtml, worker] = await Promise.all([
        read('build-info.json', 4096), read('index.html'), read('en.html'), read('sw.js', 262144)
      ]);
      if (!summarizePublicPlatform) summarizePublicPlatform = (await import('./admin-platform-review-core.mjs')).summarizePublicPlatform;
      const summary = summarizePublicPlatform({ buildText, localHtml, englishHtml, worker });
      const items = [
        [t('platformReviewRevision'), summary.revision],
        [t('platformReviewLanguages'), summary.languages.join(' · ')],
        [t('platformReviewPwa'), summary.shellVersion]
      ];
      const fragment = document.createDocumentFragment();
      for (const [label, value] of items) {
        const item = document.createElement('li');
        item.className = 'health-item report-metric';
        const title = document.createElement('strong');
        const detail = document.createElement('span');
        title.textContent = label;
        detail.textContent = value;
        item.append(title, detail);
        fragment.append(item);
      }
      rows.append(fragment);
      status.textContent = t('platformReviewReady');
    } catch {
      status.textContent = t('platformReviewUnavailable');
    }
  }
  async function loadHomeReview() {
    byId('homeReviewStatus').textContent = t('homeReviewLoading');
    byId('homeReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'homepage-control')) throw new Error('permission');
      const [localHtml, englishHtml] = await Promise.all([fetchHomeSource('index.html'), fetchHomeSource('en.html')]);
      if (!summarizePublicHome) summarizePublicHome = (await import('./admin-home-core.mjs')).summarizePublicHome;
      const summary = summarizePublicHome({ localPage:homeSnapshot(localHtml), englishPage:homeSnapshot(englishHtml) });
      const blocks = value => value.length ? value.join(', ') : '—';
      const metrics = [
        ['homeReviewLocalBlocks', `${summary.local.blockCount} / ${summary.expectedBlockCount}`],
        ['homeReviewEnglishBlocks', `${summary.english.blockCount} / ${summary.expectedBlockCount}`],
        ['homeReviewShared', `${summary.sharedBlockCount} / ${summary.expectedBlockCount}`],
        ['homeReviewOrder', summary.sameOrder ? 'OK' : '—'],
        ['homeReviewCustomize', `${summary.local.customize ? 'KZ/RU: OK' : 'KZ/RU: —'} · ${summary.english.customize ? 'EN: OK' : 'EN: —'}`],
        ['homeReviewMissing', `KZ/RU: ${blocks(summary.local.missing)} · EN: ${blocks(summary.english.missing)}`],
        ['homeReviewDuplicates', `KZ/RU: ${blocks(summary.local.duplicates)} · EN: ${blocks(summary.english.duplicates)}`],
        ['homeReviewUnknown', `KZ/RU: ${blocks(summary.local.unknown)} · EN: ${blocks(summary.english.unknown)}`]
      ];
      const fragment = document.createDocumentFragment();
      for (const [key, value] of metrics) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(key);
        const detail = document.createElement('span'); detail.textContent = value;
        item.append(label, detail); fragment.append(item);
      }
      byId('homeReviewMetrics').append(fragment);
      byId('homeReviewStatus').textContent = t('homeReviewReady');
      await loadAdminHomepageLayout();
    } catch {
      byId('homeReviewStatus').textContent = t('homeReviewUnavailable');
    }
  }

  let privacyReviewBackFocus = null;
  let summarizePrivacyNotice = null;
  async function fetchPrivacySource(path) {
    if (!['index.html', 'en.html', 'cases.html', 'app.js'].includes(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 2_000_000) throw new Error('source size');
    return source;
  }
  async function openPrivacyReview(button) {
    if (!activeModules.some(module => module.slug === 'privacy-center')) return;
    privacyReviewBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('privacyReviewPanel').hidden = false;
    byId('privacyReviewRefresh').focus();
    await loadPrivacyReview();
  }
  function closePrivacyReview() {
    byId('privacyReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (privacyReviewBackFocus?.isConnected ? privacyReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadPrivacyReview() {
    byId('privacyReviewStatus').textContent = t('privacyReviewLoading');
    byId('privacyReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'privacy-center')) throw new Error('permission');
      const [indexHtml, englishHtml, casesHtml, app] = await Promise.all([
        fetchPrivacySource('index.html'), fetchPrivacySource('en.html'), fetchPrivacySource('cases.html'), fetchPrivacySource('app.js')
      ]);
      if (!summarizePrivacyNotice) summarizePrivacyNotice = (await import('./admin-privacy-core.mjs')).summarizePrivacyNotice;
      const summary = summarizePrivacyNotice({ pages:{ 'index.html':indexHtml, 'en.html':englishHtml, 'cases.html':casesHtml }, app });
      const metrics = [
        ['privacyReviewEntryPages', `${summary.entryPageCount} / ${summary.expectedEntryPageCount}`],
        ['privacyReviewLocales', `${Object.values(summary.localeNotices).filter(Boolean).length} / ${summary.expectedLocaleCount}`],
        ['privacyReviewModal', summary.modalWired ? t('designReviewYes') : t('designReviewNo')]
      ];
      const fragment = document.createDocumentFragment();
      for (const [key, value] of metrics) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(key);
        const detail = document.createElement('span'); detail.textContent = value;
        item.append(label, detail); fragment.append(item);
      }
      byId('privacyReviewMetrics').append(fragment);
      byId('privacyReviewStatus').textContent = t(summary.ready ? 'privacyReviewReady' : 'privacyReviewUnavailable');
    } catch {
      byId('privacyReviewStatus').textContent = t('privacyReviewUnavailable');
    }
  }

  let legalIndexReviewBackFocus = null;
  let summarizeLegalIndexReview = null;
  const legalIndexReviewSourceNames = new Set(['legal-index.html', 'legal-index.js']);
  async function fetchLegalIndexReviewSource(path) {
    if (!legalIndexReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 1_000_000) throw new Error('source size');
    return source;
  }
  async function openLegalIndexReview(button) {
    if (!activeModules.some(module => module.slug === 'legal-index-control')) return;
    legalIndexReviewBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('legalIndexReviewPanel').hidden = false;
    byId('legalIndexReviewRefresh').focus();
    await loadLegalIndexReview();
  }
  function closeLegalIndexReview() {
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (legalIndexReviewBackFocus?.isConnected ? legalIndexReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadLegalIndexReview() {
    byId('legalIndexReviewStatus').textContent = t('legalIndexReviewLoading');
    byId('legalIndexReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'legal-index-control')) throw new Error('permission');
      const [page, script] = await Promise.all(['legal-index.html','legal-index.js'].map(fetchLegalIndexReviewSource));
      if (!summarizeLegalIndexReview) summarizeLegalIndexReview = (await import('./admin-legal-index-core.mjs')).summarizeLegalIndex;
      const summary = summarizeLegalIndexReview({ page, script });
      const labels = { sources:'legalIndexCount', officialUrls:'legalIndexOfficial', localizedContent:'legalIndexLocales', externalLinkSafety:'legalIndexLinkSafety', operatorNotice:'legalIndexNotice', privacyBoundary:'legalIndexPrivacy' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('legalIndexReviewMetrics').append(fragment);
      byId('legalIndexReviewStatus').textContent = t(summary.ready ? 'legalIndexReviewReady' : 'legalIndexReviewIncomplete');
    } catch {
      byId('legalIndexReviewStatus').textContent = t('legalIndexReviewUnavailable');
    }
  }

  let shieldReviewBackFocus = null;
  let summarizeLegalShield = null;
  let campusReviewBackFocus = null;
  let summarizeCampus = null;
  const campusReviewSourceNames = new Set(['campus.html', 'campus.js', 'campus-core.mjs', 'campus.css']);
  async function fetchCampusReviewSource(path) {
    if (!campusReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 1_000_000) throw new Error('source size');
    return source;
  }
  const shieldReviewSourceNames = new Set(['legal-shield.html', 'legal-shield.js', 'legal-shield.css', 'legal-shield-drills.mjs']);
  async function fetchShieldReviewSource(path) {
    if (!shieldReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 1_000_000) throw new Error('source size');
    return source;
  }
  async function openShieldReview(button) {
    if (!activeModules.some(module => module.slug === 'legal-shield-control')) return;
    shieldReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('shieldReviewPanel').hidden = false;
    byId('shieldReviewRefresh').focus();
    await loadShieldReview();
  }
  function closeShieldReview() {
    byId('shieldReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (shieldReviewBackFocus?.isConnected ? shieldReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadShieldReview() {
    byId('shieldReviewStatus').textContent = t('shieldReviewLoading');
    byId('shieldReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'legal-shield-control')) throw new Error('permission');
      const [page, script, stylesheet, drills] = await Promise.all(['legal-shield.html','legal-shield.js','legal-shield.css','legal-shield-drills.mjs'].map(fetchShieldReviewSource));
      if (!summarizeLegalShield) summarizeLegalShield = (await import('./admin-legal-shield-core.mjs')).summarizeLegalShield;
      const summary = summarizeLegalShield({ page, script, stylesheet, drills });
      const labels = { page:'shieldPageStructure', locales:'shieldLocales', checklist:'shieldChecklist', scenarios:'shieldScenarios', drills:'shieldDrills', assessment:'shieldAssessment', sources:'shieldOfficialLinks', privacyBoundary:'shieldPrivacy', accessibility:'shieldAccessibility' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('shieldReviewMetrics').append(fragment);
      byId('shieldReviewStatus').textContent = t(summary.ready ? 'shieldReviewReady' : 'shieldReviewIncomplete');
    } catch {
      byId('shieldReviewStatus').textContent = t('shieldReviewUnavailable');
    }
  }

  async function openCampusReview(button) {
    if (!activeModules.some(module => module.slug === 'campus-management')) return;
    campusReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','roleCatalogPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('campusReviewPanel').hidden = false;
    byId('campusReviewRefresh').focus();
    await loadCampusReview();
  }
  function closeCampusReview() {
    byId('campusReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (campusReviewBackFocus?.isConnected ? campusReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadCampusReview() {
    byId('campusReviewStatus').textContent = t('campusReviewLoading');
    byId('campusReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'campus-management')) throw new Error('permission');
      const [page, behavior, content, stylesheet] = await Promise.all(['campus.html','campus.js','campus-core.mjs','campus.css'].map(fetchCampusReviewSource));
      if (!summarizeCampus) summarizeCampus = (await import('./admin-campus-core.mjs')).summarizeCampus;
      const summary = summarizeCampus({ page, script:behavior, content, stylesheet });
      const labels = { page:'campusPageStructure', locales:'campusLocales', choices:'campusChoices', feedback:'campusFeedback', privacyBoundary:'campusPrivacy', accessibleControls:'campusAccessibility', responsiveStyles:'campusResponsive' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('campusReviewMetrics').append(fragment);
      byId('campusReviewStatus').textContent = t(summary.ready ? 'campusReviewReady' : 'campusReviewIncomplete');
    } catch {
      byId('campusReviewStatus').textContent = t('campusReviewUnavailable');
    }
  }

  let arenaReviewBackFocus = null;
  let summarizeArena = null;
  const arenaReviewSourceNames = new Set(['arena.html', 'arena.css', 'arena.js', 'arena-core.mjs', 'sw.js']);
  async function fetchArenaReviewSource(path) {
    if (!arenaReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7_000);
    try {
      const response = await fetch(url, { cache:'no-store', credentials:'omit', redirect:'error', signal:controller.signal });
      if (!response.ok) throw new Error('source');
      const source = await response.text();
      if (source.length > 1_000_000) throw new Error('source size');
      return source;
    } finally { clearTimeout(timer); }
  }
  async function openArenaReview(button) {
    if (!activeModules.some(module => module.slug === 'arena-management')) return;
    arenaReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','roleCatalogPanel','campusReviewPanel','arenaReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('arenaReviewPanel').hidden = false;
    byId('arenaReviewRefresh').focus();
    await loadArenaReview();
  }
  function closeArenaReview() {
    byId('arenaReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (arenaReviewBackFocus?.isConnected ? arenaReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadArenaReview() {
    byId('arenaReviewStatus').textContent = t('arenaReviewLoading');
    byId('arenaReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'arena-management')) throw new Error('permission');
      const [page, stylesheet, script, core, worker] = await Promise.all(['arena.html','arena.css','arena.js','arena-core.mjs','sw.js'].map(fetchArenaReviewSource));
      if (!summarizeArena) summarizeArena = (await import('./admin-arena-core.mjs')).summarizeArenaSources;
      const summary = summarizeArena({ page, stylesheet, script, core, worker });
      const labels = { pageStructure:'arenaPage', locales:'arenaLocales', practiceRound:'arenaScoring', safeRendering:'arenaRendering', noNetworkOrAccounts:'arenaNoNetwork', noAnswerPersistence:'arenaNoStorage', honestDisclosure:'arenaDisclosure', responsiveOffline:'arenaOffline', boundedSources:'arenaBounded' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('arenaReviewMetrics').append(fragment);
      byId('arenaReviewStatus').textContent = t(summary.ready ? 'arenaReviewReady' : 'arenaReviewIncomplete');
    } catch {
      byId('arenaReviewStatus').textContent = t('arenaReviewUnavailable');
    }
  }

  let universityReviewBackFocus = null;
  let summarizeUniversity = null;
  const universityReviewSourceNames = new Set(['university.html', 'university.js', 'university-core.mjs', 'university.css']);
  async function fetchUniversityReviewSource(path) {
    if (!universityReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit', redirect:'error' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 1_000_000) throw new Error('source size');
    return source;
  }
  async function openUniversityReview(button) {
    if (!activeModules.some(module => module.slug === 'university-management')) return;
    universityReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','roleCatalogPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('universityReviewPanel').hidden = false;
    byId('universityReviewRefresh').focus();
    await loadUniversityReview();
  }
  function closeUniversityReview() {
    byId('universityReviewPanel').hidden = true;
    byId('examReviewPanel').hidden = true;
    byId('certificateReviewPanel').hidden = true;
    byId('legalAiReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (universityReviewBackFocus?.isConnected ? universityReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadUniversityReview() {
    byId('universityReviewStatus').textContent = t('universityReviewLoading');
    byId('universityReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'university-management')) throw new Error('permission');
      const [page, script, core, stylesheet] = await Promise.all(['university.html','university.js','university-core.mjs','university.css'].map(fetchUniversityReviewSource));
      if (!summarizeUniversity) summarizeUniversity = (await import('./admin-university-core.mjs')).summarizeUniversity;
      const summary = summarizeUniversity({ page, script, core, stylesheet });
      const labels = { page:'universityPageStructure', locales:'universityLocales', published:'universityPublished', destinations:'universityDestinations', truthful:'universityTruthful', accessibility:'universityAccessibility', responsive:'universityResponsive', privacy:'universityPrivacy', safeRender:'universitySafeRender' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('universityReviewMetrics').append(fragment);
      byId('universityReviewStatus').textContent = t(summary.ready ? 'universityReviewReady' : 'universityReviewIncomplete');
    } catch {
      byId('universityReviewStatus').textContent = t('universityReviewUnavailable');
    }
  }

  Object.assign(copy.kk, { examGuide:'Академиядағы бес қадамдық нұсқаулық', examScope:'Емтихан мен Академияның жария HTML/JS/CSS материалдары тексеріледі. Қатысушылардың жауаптары немесе аккаунттары оқылмайды.' });
  Object.assign(copy.ru, { examGuide:'Пятишаговая памятка Академии', examScope:'Проверяются публичные HTML/JS/CSS материалы экзамена и Академии. Ответы участников и аккаунты не читаются.' });
  Object.assign(copy.en, { examGuide:'Academy five-step guide', examScope:'Public exam and Academy HTML/JS/CSS sources are checked. Participant answers and accounts are not read.' });
  let examReviewBackFocus = null;
  let summarizePracticeExam = null;
  const examReviewSourceNames = new Set(['academy-preview.html', 'academy-preview-v1.5.3.mjs', 'academy-preview-v1.1.15.css', 'academy-lesson-guide.mjs']);
  async function fetchExamReviewSource(path) {
    if (!examReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit', redirect:'error' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 1_000_000) throw new Error('source size');
    return source;
  }
  async function openExamReview(button) {
    if (!activeModules.some(module => module.slug === 'exam-management')) return;
    examReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','roleCatalogPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('examReviewPanel').hidden = false;
    byId('examReviewRefresh').focus();
    await loadExamReview();
  }
  function closeExamReview() {
    byId('examReviewPanel').hidden = true;
    byId('certificateReviewPanel').hidden = true;
    byId('legalAiReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (examReviewBackFocus?.isConnected ? examReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadExamReview() {
    byId('examReviewStatus').textContent = t('examReviewLoading');
    byId('examReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'exam-management')) throw new Error('permission');
      const [page, script, stylesheet, lessonGuide] = await Promise.all(['academy-preview.html','academy-preview-v1.5.3.mjs','academy-preview-v1.1.15.css','academy-lesson-guide.mjs'].map(fetchExamReviewSource));
      if (!summarizePracticeExam) summarizePracticeExam = (await import('./admin-exam-core.mjs')).summarizePracticeExam;
      const summary = summarizePracticeExam({ page, script, stylesheet, lessonGuide });
      const labels = { pageStructure:'examPageStructure', locales:'examLocales', boundedExam:'examBounds', publishedOnly:'examPublished', minimalResults:'examResultShape', honestNotice:'examOutcome', noIinPrompt:'examPrivacy', responsiveAndAccessible:'examAccessibility', safeRendering:'examSafeRender', lessonGuide:'examGuide' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('examReviewMetrics').append(fragment);
      byId('examReviewStatus').textContent = t(summary.ready ? 'examReviewReady' : 'examReviewIncomplete');
    } catch {
      byId('examReviewStatus').textContent = t('examReviewUnavailable');
    }
  }

  let certificateReviewBackFocus = null;
  let summarizeCertificateSafety = null;
  const certificateReviewSourceNames = new Set(['app.js']);
  async function fetchCertificateReviewSource(path) {
    if (!certificateReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit', redirect:'error' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 1_000_000) throw new Error('source size');
    return source;
  }
  async function openCertificateReview(button) {
    if (!activeModules.some(module => module.slug === 'certificate-center')) return;
    certificateReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','roleCatalogPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('certificateReviewPanel').hidden = false;
    byId('certificateReviewRefresh').focus();
    await loadCertificateReview();
  }
  function closeCertificateReview() {
    byId('certificateReviewPanel').hidden = true;
    byId('legalAiReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (certificateReviewBackFocus?.isConnected ? certificateReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadCertificateReview() {
    byId('certificateReviewStatus').textContent = t('certificateReviewLoading');
    byId('certificateReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'certificate-center')) throw new Error('permission');
      const app = await fetchCertificateReviewSource('app.js');
      if (!summarizeCertificateSafety) summarizeCertificateSafety = (await import('./admin-certificate-core.mjs')).summarizeCertificateSafety;
      const summary = summarizeCertificateSafety({ app });
      const labels = { disabledIssue:'certificateIssueDisabled', legacyRecordsPreserved:'certificateLegacy', viewerTruth:'certificateTruth', maskedIdentity:'certificateMask', escapedFields:'certificateEscape', noCertificateWrites:'certificateReadOnly' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        detail.textContent = t(check.passed ? 'designReviewYes' : 'designReviewNo');
        item.append(label, detail); fragment.append(item);
      }
      byId('certificateReviewMetrics').append(fragment);
      byId('certificateReviewStatus').textContent = t(summary.ready ? 'certificateReviewReady' : 'certificateReviewIncomplete');
    } catch {
      byId('certificateReviewStatus').textContent = t('certificateReviewUnavailable');
    }
  }

  let legalAiReviewBackFocus = null;
  let summarizeLegalAiControl = null;
  const legalAiReviewSourceNames = new Set(['legal-ai-kk.html','legal-ai-ru.html','legal-ai-en.html','legal-ai-client.js','supabase/functions/legal-ai/index.ts','supabase/functions/legal-ai/shared/legal-ai-handler.mjs','supabase/functions/legal-ai/shared/legal-ai-core.mjs']);
  async function fetchLegalAiReviewSource(path) {
    if (!legalAiReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit', redirect:'error' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 1_000_000) throw new Error('source size');
    return source;
  }
  async function openLegalAiReview(button) {
    if (!activeModules.some(module => module.slug === 'legal-ai-control')) return;
    legalAiReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','roleCatalogPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('legalAiReviewPanel').hidden = false;
    byId('legalAiReviewRefresh').focus();
    await loadLegalAiReview();
  }
  function closeLegalAiReview() {
    byId('legalAiReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (legalAiReviewBackFocus?.isConnected ? legalAiReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadLegalAiReview() {
    byId('legalAiReviewStatus').textContent = t('aiReviewLoading');
    byId('legalAiReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'legal-ai-control')) throw new Error('permission');
      const [kk, ru, en, clientSource, serverEntry, serverHandler, core] = await Promise.all(['legal-ai-kk.html','legal-ai-ru.html','legal-ai-en.html','legal-ai-client.js','supabase/functions/legal-ai/index.ts','supabase/functions/legal-ai/shared/legal-ai-handler.mjs','supabase/functions/legal-ai/shared/legal-ai-core.mjs'].map(fetchLegalAiReviewSource));
      const server = `${serverEntry}\n${serverHandler}`;
      if (!summarizeLegalAiControl) summarizeLegalAiControl = (await import('./admin-legal-ai-core.mjs')).summarizeLegalAiControl;
      const summary = summarizeLegalAiControl({ pages:{ kk,ru,en }, client:clientSource, server, core });
      const labels = { notices:'aiNotices', consent:'aiConsent', clientIin:'aiIin', clientAuth:'aiAuth', noBrowserKeyOrStorage:'aiClientSafety', userAuth:'aiServerAuth', boundedAndGuarded:'aiInputBounds', serverConfigured:'aiSecretGate', noAnswerStorage:'aiNoStorage', boundedOutput:'aiBudget' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('legalAiReviewMetrics').append(fragment);
      byId('legalAiReviewStatus').textContent = t(summary.ready ? 'aiReviewReady' : 'aiReviewIncomplete');
    } catch {
      byId('legalAiReviewStatus').textContent = t('aiReviewUnavailable');
    }
  }
  async function checkLegalAiRuntime() {
    const status = byId('legalAiRuntimeStatus');
    const button = byId('legalAiRuntimeCheck');
    status.textContent = t('aiRuntimeChecking');
    button.disabled = true;
    try {
      const { data: modules, error: accessError } = await client.rpc('lc_my_admin_modules');
      if (accessError || !Array.isArray(modules) || !modules.some(module => module.slug === 'legal-ai-control')) throw new Error('permission');
      const { data, error } = await client.functions.invoke('legal-ai', { body: { action: 'status', locale: lang } });
      if (error) throw new Error('runtime');
      status.textContent = data?.status === 'ready' ? t('aiRuntimeReady') : data?.status === 'not_configured' ? t('aiRuntimeOff') : t('aiRuntimeUnavailable');
    } catch {
      status.textContent = t('aiRuntimeUnavailable');
    } finally {
      button.disabled = false;
    }
  }

  let resourceReviewBackFocus = null;
  let summarizeResources = null;
  const resourceReviewSourceNames = new Set(['sw.js', 'manifest.webmanifest']);
  async function fetchResourceReviewSource(path) {
    if (!resourceReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 1_000_000) throw new Error('source size');
    return source;
  }
  async function openResourceReview(button) {
    if (!activeModules.some(module => module.slug === 'resource-control')) return;
    resourceReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','roleCatalogPanel','resourceReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('resourceReviewPanel').hidden = false;
    byId('resourceReviewRefresh').focus();
    await loadResourceReview();
  }
  function closeResourceReview() {
    byId('resourceReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (resourceReviewBackFocus?.isConnected ? resourceReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadResourceReview() {
    byId('resourceReviewStatus').textContent = t('resourceReviewLoading');
    byId('resourceReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'resource-control')) throw new Error('permission');
      const [worker, manifest] = await Promise.all(['sw.js','manifest.webmanifest'].map(fetchResourceReviewSource));
      if (!summarizeResources) summarizeResources = (await import('./admin-resource-core.mjs')).summarizeResources;
      const summary = summarizeResources({ worker, manifest, origin:location.href });
      const labels = { shell:'resourceShell', publicRoutes:'resourceRoutes', privateRoutes:'resourcePrivate', manifest:'resourceManifest', noUserData:'resourceNoUserData' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('resourceReviewMetrics').append(fragment);
      byId('resourceReviewStatus').textContent = t(summary.ready ? 'resourceReviewReady' : 'resourceReviewIncomplete');
    } catch {
      byId('resourceReviewStatus').textContent = t('resourceReviewUnavailable');
    }
  }

  const newsReviewSourceNames = new Set(['updates.html', 'updates.js']);
  let newsReviewBackFocus = null;
  let summarizeNewsHistory = null;
  async function fetchNewsReviewSource(path) {
    if (!newsReviewSourceNames.has(path)) throw new Error('source');
    const url = new URL(path, window.location.href);
    if (url.origin !== window.location.origin) throw new Error('origin');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(url, { cache:'no-store', credentials:'omit', redirect:'error', signal:controller.signal });
      if (!response.ok) throw new Error('source');
      const declaredLength = Number(response.headers.get('content-length') || 0);
      if (declaredLength > 1_000_000) throw new Error('source size');
      const source = await response.text();
      if (source.length > 1_000_000) throw new Error('source size');
      return source;
    } finally {
      window.clearTimeout(timer);
    }
  }
  async function openNewsReview(button) {
    if (!activeModules.some(module => module.slug === 'news-center')) return;
    newsReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','roleCatalogPanel','newsReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('newsReviewPanel').hidden = false;
    byId('newsReviewRefresh').focus();
    await loadNewsReview();
  }
  function closeNewsReview() {
    byId('newsReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (newsReviewBackFocus?.isConnected ? newsReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadNewsReview() {
    byId('newsReviewStatus').textContent = t('newsReviewLoading');
    byId('newsReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'news-center')) throw new Error('permission');
      const [html, script] = await Promise.all(['updates.html', 'updates.js'].map(fetchNewsReviewSource));
      if (!summarizeNewsHistory) summarizeNewsHistory = (await import('./admin-news-core.mjs')).summarizeNewsCenter;
      const summary = summarizeNewsHistory({ html, script });
      const labels = { page:'newsReviewPage', locales:'newsReviewLocales', parity:'newsReviewParity', boundary:'newsReviewBoundary', safeRendering:'newsReviewRendering', localData:'newsReviewData' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^(?:\d+\/\d+|\d+\/locale)$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('newsReviewMetrics').append(fragment);
      byId('newsReviewStatus').textContent = t(summary.ready ? 'newsReviewReady' : 'newsReviewIncomplete');
    } catch {
      byId('newsReviewStatus').textContent = t('newsReviewUnavailable');
    }
  }

  const mediaSourceNames = new Set(['logo.png', 'favicon.svg']);
  let mediaLibraryBackFocus = null;
  let mediaLibraryCatalog = [];
  let mediaLibrarySummary = null;
  let createMediaCatalog = null;
  let searchMediaCatalog = null;
  let summarizeMediaLibrary = null;
  async function readMediaText(response, maximumBytes) {
    if (!response.body?.getReader) {
      const text = await response.text();
      const bytes = new TextEncoder().encode(text).byteLength;
      if (bytes > maximumBytes) throw new Error('asset size');
      return { text, bytes };
    }
    const reader = response.body.getReader();
    const chunks = [];
    let bytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > maximumBytes) {
          await reader.cancel();
          throw new Error('asset size');
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
    const body = new Uint8Array(bytes);
    let offset = 0;
    for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
    return { text:new TextDecoder().decode(body), bytes };
  }
  async function fetchMediaMetadata(path) {
    if (!mediaSourceNames.has(path)) throw new Error('source');
    const url = new URL(path, window.location.href);
    if (url.origin !== window.location.origin) throw new Error('origin');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(url, { method:'HEAD', cache:'no-store', credentials:'omit', redirect:'error', signal:controller.signal });
      if (!response.ok) throw new Error('source');
      const type = response.headers.get('content-type') || '';
      let bytes = Number(response.headers.get('content-length') || 0);
      let source = '';
      if (path === 'favicon.svg') {
        if (bytes > 100_000) throw new Error('asset size');
        const svgResponse = await fetch(url, { cache:'no-store', credentials:'omit', redirect:'error', signal:controller.signal });
        if (!svgResponse.ok || !(svgResponse.headers.get('content-type') || '').toLowerCase().includes('image/svg+xml')) throw new Error('asset type');
        const result = await readMediaText(svgResponse, 100_000);
        bytes = result.bytes;
        source = result.text;
      }
      if (!Number.isSafeInteger(bytes) || bytes <= 0 || bytes > (path === 'favicon.svg' ? 100_000 : 2_000_000)) throw new Error('asset size');
      return { ok:true, type, bytes, source };
    } finally {
      window.clearTimeout(timer);
    }
  }
  function loadMediaImageDimensions(path) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => resolve({ width:image.naturalWidth, height:image.naturalHeight });
      image.onerror = () => reject(new Error('image'));
      image.src = new URL(path, window.location.href).href;
    });
  }
  function renderMediaLibraryMetrics() {
    const list = byId('mediaLibraryMetrics');
    list.replaceChildren();
    if (!mediaLibrarySummary) return;
    const labels = { logo:'mediaLogo', favicon:'mediaFavicon', icons:'mediaIcons' };
    const fragment = document.createDocumentFragment();
    for (const check of mediaLibrarySummary.checks) {
      const item = document.createElement('li'); item.className = 'health-item report-metric';
      const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
      const detail = document.createElement('span');
      detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')} · ${check.value}`;
      item.append(label, detail); fragment.append(item);
    }
    list.append(fragment);
  }
  function renderMediaLibraryCatalog() {
    if (!searchMediaCatalog) return;
    renderMediaLibraryMetrics();
    const grid = byId('mediaLibraryGrid');
    grid.setAttribute('aria-label', t('mediaFiles'));
    grid.replaceChildren();
    const visible = searchMediaCatalog(mediaLibraryCatalog, byId('mediaLibrarySearch').value);
    byId('mediaLibraryStatus').textContent = visible.length
      ? t('mediaShowing').replace('{shown}', String(visible.length)).replace('{total}', String(mediaLibraryCatalog.length))
      : t('mediaEmpty');
    const fragment = document.createDocumentFragment();
    for (const entry of visible) {
      const card = document.createElement('article');
      card.className = 'media-library-card';
      card.setAttribute('role', 'listitem');
      const preview = document.createElement('div');
      preview.className = 'media-library-preview';
      if (entry.kind === 'image') {
        const image = document.createElement('img');
        image.src = entry.src;
        image.alt = t(entry.id === 'logo' ? 'mediaLogo' : 'mediaFavicon');
        image.loading = 'lazy';
        image.decoding = 'async';
        preview.append(image);
      } else if (window.LEGAL_CASE_ICONS?.has(entry.icon)) {
        preview.append(window.LEGAL_CASE_ICONS.createIcon(entry.icon, { size:32, label:entry.label }));
      }
      const title = document.createElement('strong');
      title.textContent = entry.kind === 'icon' ? entry.icon : t(entry.id === 'logo' ? 'mediaLogo' : 'mediaFavicon');
      const value = document.createElement('code');
      value.textContent = entry.copyValue;
      const copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'button secondary media-library-copy';
      copy.textContent = t(entry.kind === 'icon' ? 'mediaCopy' : 'mediaCopyFile');
      copy.addEventListener('click', async () => {
        try {
          if (!navigator.clipboard?.writeText) throw new Error('clipboard');
          await navigator.clipboard.writeText(entry.copyValue);
          byId('mediaLibraryStatus').textContent = t('mediaCopied');
        } catch {
          byId('mediaLibraryStatus').textContent = t('mediaCopyError');
        }
      });
      card.append(preview, title, value, copy);
      fragment.append(card);
    }
    grid.append(fragment);
  }
  async function openMediaLibrary(button) {
    if (!activeModules.some(module => module.slug === 'media-library')) return;
    mediaLibraryBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','campusReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','roleCatalogPanel','newsReviewPanel','mediaLibraryPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('mediaLibraryPanel').hidden = false;
    byId('mediaLibraryRefresh').focus();
    await loadMediaLibrary();
  }
  function closeMediaLibrary() {
    byId('mediaLibraryPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (mediaLibraryBackFocus?.isConnected ? mediaLibraryBackFocus : byId('refreshModules')).focus();
  }
  async function loadMediaLibrary() {
    byId('mediaLibraryStatus').textContent = t('mediaLoading');
    byId('mediaLibraryGrid').replaceChildren();
    byId('mediaLibraryMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'media-library')) throw new Error('permission');
      if (!window.LEGAL_CASE_ICONS || typeof window.LEGAL_CASE_ICONS.createIcon !== 'function' || !Array.isArray(window.LEGAL_CASE_ICONS.names)) throw new Error('icons');
      if (!createMediaCatalog) {
        const core = await import('./admin-media-core.mjs');
        createMediaCatalog = core.createMediaCatalog;
        searchMediaCatalog = core.searchMediaCatalog;
        summarizeMediaLibrary = core.summarizeMediaLibrary;
      }
      const [logo, favicon, dimensions] = await Promise.all([
        fetchMediaMetadata('logo.png'),
        fetchMediaMetadata('favicon.svg'),
        loadMediaImageDimensions('logo.png')
      ]);
      mediaLibraryCatalog = createMediaCatalog(window.LEGAL_CASE_ICONS.names);
      mediaLibrarySummary = summarizeMediaLibrary({
        iconNames:window.LEGAL_CASE_ICONS.names,
        logo:{ ...logo, ...dimensions },
        favicon
      });
      renderMediaLibraryCatalog();
      byId('mediaLibraryStatus').textContent = t(mediaLibrarySummary.ready ? 'mediaReady' : 'mediaIncomplete');
    } catch {
      mediaLibrarySummary = null;
      byId('mediaLibraryStatus').textContent = t('mediaUnavailable');
    }
  }

  async function openRoleCatalog(button) {
    if (!activeModules.some(module => module.slug === 'role-management')) return;
    roleCatalogBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    byId('accessCenterPanel').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','roleCatalogPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('roleCatalogPanel').hidden = false;
    byId('roleCatalogRefresh').focus();
    await loadRoleCatalog();
  }
  async function openAccessCenter(button) {
    if (!activeModules.some(module => module.slug === 'access-center')) return;
    accessCenterBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    byId('roleCatalogPanel').hidden = true;
    byId('accessCenterPanel').hidden = false;
    byId('accessCenterRefresh').focus();
    await loadAccessCenter();
  }
  function closeAccessCenter() {
    byId('accessCenterPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (accessCenterBackFocus?.isConnected ? accessCenterBackFocus : byId('refreshModules')).focus();
  }
  async function openUserManagement(button) {
    if (!activeModules.some(module => module.slug === 'user-management')) return;
    userManagementBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    byId('userManagementPanel').hidden = false;
    byId('userLookupId').focus();
  }
  function closeUserManagement() {
    byId('userManagementPanel').hidden = true;
    if (userDirectoryTrainingMode) {
      userDirectoryTrainingMode = false;
      byId('userDirectoryTraining').dataset.copy = 'userDirectoryTraining';
      byId('userDirectoryTrainingBanner').hidden = true;
      byId('loadUserDirectory').disabled = false;
      clearUserDirectory();
      renderLanguage();
    }
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (userManagementBackFocus?.isConnected ? userManagementBackFocus : byId('refreshModules')).focus();
  }
  let sessionControlBackFocus = null;
  function openSessionControl(button) {
    if (!activeModules.some(module => module.slug === 'session-control')) return;
    sessionControlBackFocus = button;
    showNotificationPanel('sessionControlPanel');
    byId('sessionControlStatus').textContent = '';
    byId('sessionControlAction').focus();
  }
  function closeSessionControl() {
    byId('sessionControlPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (sessionControlBackFocus?.isConnected ? sessionControlBackFocus : byId('refreshModules')).focus();
  }
  async function requestOtherSessionRevocation() {
    const button = byId('sessionControlAction');
    if (!activeModules.some(module => module.slug === 'session-control') || !window.confirm(t('sessionControlConfirm'))) return;
    button.disabled = true;
    byId('sessionControlStatus').textContent = t('sessionControlLoading');
    try {
      const { data, error } = await client.functions.invoke('session-control', { body: { locale: lang } });
      if (error || data?.error || data?.ok !== true) throw new Error('session_control_failed');
      byId('sessionControlStatus').textContent = t('sessionControlReady');
    } catch {
      byId('sessionControlStatus').textContent = t('sessionControlError');
    } finally {
      button.disabled = false;
    }
  }
  let supportAdminBackFocus = null;
  let supportAdminTickets = [];
  let supportAdminSelectedId = null;
  let supportAdminMessages = [];
  function openSupportCenter(button) {
    if (!activeModules.some(module => module.slug === 'support-center')) return;
    supportAdminBackFocus = button;
    supportAdminSelectedId = null;
    supportAdminMessages = [];
    showNotificationPanel('supportCenterPanel');
    byId('adminSupportConversation').hidden = true;
    byId('supportCenterRefresh').focus();
    void loadAdminSupportTickets();
  }
  function closeSupportCenter() {
    byId('supportCenterPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (supportAdminBackFocus?.isConnected ? supportAdminBackFocus : byId('refreshModules')).focus();
  }
  function supportCategoryLabel(value) {
    const key = ({technical:'supportCenterTopicTechnical',account:'supportCenterTopicAccount',accessibility:'supportCenterTopicAccessibility',content:'supportCenterTopicContent'})[value];
    return key ? t(key) : '';
  }
  function supportDate(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    const dateLocale = lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en' : 'ru';
    return new Intl.DateTimeFormat(dateLocale,{dateStyle:'medium',timeStyle:'short'}).format(date);
  }
  function renderAdminSupportTickets() {
    const list=byId('adminSupportTicketList'); list.replaceChildren();
    for (const ticket of supportAdminTickets) {
      const item=document.createElement('li'); item.className='health-item';
      const button=document.createElement('button'); button.type='button'; button.className='support-admin-ticket';
      button.setAttribute('aria-current',String(ticket.ticket_id===supportAdminSelectedId));
      const summary=document.createElement('span');
      const subject=document.createElement('strong'); subject.textContent=ticket.subject;
      const meta=document.createElement('small'); meta.textContent=`${supportCategoryLabel(ticket.category)} · ${t(ticket.status==='closed'?'supportCenterClosed':ticket.status==='answered'?'supportCenterAnswer':'supportCenterOpenStatus')} · ${supportDate(ticket.updated_at)}`;
      summary.append(subject,meta);
      const account=document.createElement('code'); account.textContent=ticket.requester_id;
      button.append(summary,account);
      button.addEventListener('click',()=>void openAdminSupportTicket(ticket.ticket_id));
      item.append(button); list.append(item);
    }
    if (!supportAdminTickets.length) byId('supportCenterStatus').textContent=t('supportCenterEmpty');
  }
  function renderAdminSupportMessages() {
    const list=byId('adminSupportMessages'); list.replaceChildren();
    for (const message of supportAdminMessages) {
      const item=document.createElement('li'); item.className='health-item support-admin-message';
      const title=document.createElement('strong'); title.textContent=message.author_kind==='support'?t('supportCenterStaff'):t('supportCenterRequester');
      const body=document.createElement('p'); body.textContent=message.body;
      const time=document.createElement('small'); time.textContent=supportDate(message.created_at);
      item.append(title,body,time); list.append(item);
    }
  }
  async function openAdminSupportTicket(id) {
    if (!activeModules.some(module => module.slug === 'support-center')) return;
    supportAdminSelectedId=id;
    renderAdminSupportTickets();
    byId('supportCenterStatus').textContent=t('supportCenterLoading');
    try {
      const {data,error}=await client.rpc('lc_admin_support_ticket_messages',{p_ticket_id:id});
      if (error||!Array.isArray(data)) throw error||new Error('invalid_response');
      supportAdminMessages=data;
      renderAdminSupportMessages();
      const ticket=supportAdminTickets.find(row=>row.ticket_id===id);
      if (!ticket) throw new Error('missing_ticket');
      byId('adminSupportConversationTitle').textContent=`${ticket.subject} · ${supportCategoryLabel(ticket.category)}`;
      byId('adminSupportAccount').textContent=`${t('supportCenterUserId')}: ${ticket.requester_id} · ${t(ticket.status==='closed'?'supportCenterClosed':ticket.status==='answered'?'supportCenterAnswer':'supportCenterOpenStatus')}`;
      byId('adminSupportStatusButton').textContent=t(ticket.status==='closed'?'supportCenterReopenTicket':'supportCenterCloseTicket');
      byId('adminSupportReplyForm').hidden=ticket.status==='closed';
      byId('adminSupportConversation').hidden=false;
      byId('supportCenterStatus').textContent='';
    } catch { supportAdminSelectedId=null; supportAdminMessages=[]; byId('adminSupportConversation').hidden=true; byId('supportCenterStatus').textContent=t('supportCenterUnavailable'); }
  }
  async function loadAdminSupportTickets() {
    if (!activeModules.some(module => module.slug === 'support-center')) return;
    byId('supportCenterStatus').textContent=t('supportCenterLoading');
    try {
      const {data,error}=await client.rpc('lc_admin_support_ticket_list');
      if (error||!Array.isArray(data)) throw error||new Error('invalid_response');
      supportAdminTickets=data;
      if (!supportAdminTickets.some(ticket=>ticket.ticket_id===supportAdminSelectedId)) supportAdminSelectedId=null;
      renderAdminSupportTickets();
      if (supportAdminSelectedId) await openAdminSupportTicket(supportAdminSelectedId);
      else { supportAdminMessages=[]; byId('adminSupportConversation').hidden=true; byId('supportCenterStatus').textContent=t(supportAdminTickets.length?'supportCenterSelect':'supportCenterEmpty'); }
    } catch { byId('supportCenterStatus').textContent=t('supportCenterUnavailable'); }
  }
  async function submitAdminSupportReply(event) {
    event.preventDefault();
    if (!supportAdminSelectedId || !activeModules.some(module=>module.slug==='support-center')) return;
    const body=byId('adminSupportReply').value.trim();
    if (body.replace(/\D/g,'').length>=12) { byId('supportCenterStatus').textContent=t('supportCenterUnavailable'); return; }
    if (!window.confirm(t('supportCenterReplyConfirm'))) return;
    byId('supportCenterStatus').textContent=t('supportCenterLoading');
    try {
      const {error}=await client.rpc('lc_admin_support_ticket_reply',{p_ticket_id:supportAdminSelectedId,p_locale:lang,p_body:body});
      if (error) throw error;
      byId('adminSupportReplyForm').reset();
      byId('supportCenterStatus').textContent=t('supportCenterReady');
      await loadAdminSupportTickets();
    } catch { byId('supportCenterStatus').textContent=t('supportCenterUnavailable'); }
  }
  async function changeAdminSupportStatus() {
    const ticket=supportAdminTickets.find(row=>row.ticket_id===supportAdminSelectedId);
    if (!ticket||!activeModules.some(module=>module.slug==='support-center')||!window.confirm(t('supportCenterStatusConfirm'))) return;
    const nextStatus=ticket.status==='closed'?'open':'closed';
    byId('supportCenterStatus').textContent=t('supportCenterLoading');
    try {
      const {error}=await client.rpc('lc_admin_support_ticket_set_status',{p_ticket_id:ticket.ticket_id,p_locale:lang,p_status:nextStatus});
      if(error)throw error;
      await loadAdminSupportTickets();
      byId('supportCenterStatus').textContent=t('supportCenterReady');
    } catch { byId('supportCenterStatus').textContent=t('supportCenterUnavailable'); }
  }
  function renderUserManagement(account) {
    const list = byId('userManagementResult');
    list.replaceChildren();
    const dateLocale = lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en' : 'ru';
    const created = new Intl.DateTimeFormat(dateLocale, { dateStyle:'medium', timeStyle:'short' }).format(new Date(account.createdAt));
    const fields = [
      ['userManagementAccountId', account.id],
      ['userManagementCreated', created],
      ['userManagementEmailStatus', t(account.emailConfirmed ? 'userManagementConfirmed' : 'userManagementUnconfirmed')],
      ['userManagementRestriction', t(account.restricted ? 'userManagementRestricted' : 'userManagementUnrestricted')]
    ];
    for (const [key, value] of fields) {
      const item = document.createElement('li');
      item.className = 'health-item user-account-result';
      const label = document.createElement('strong');
      label.textContent = t(key);
      const valueNode = document.createElement('span');
      valueNode.textContent = number(value);
      item.append(label, valueNode);
      list.append(item);
    }
    list.hidden = false;
  }
  function userManagementFailureMessage(failure) {
    if (failure === 'second-factor') {
      if (lang === 'kk') return 'Бұл әрекет үшін екі фактор расталған әкімші сессиясына қайта кіріңіз.';
      if (lang === 'en') return 'Sign in again and complete two-factor verification to use this tool.';
      return 'Войдите заново и подтвердите второй фактор для работы с этим инструментом.';
    }
    if (failure === 'module-access') return t('userManagementModuleRequired');
    if (failure === 'owner-access') return t('userManagementOwnerRequired');
    return t('userManagementAccessDenied');
  }
  async function loadUserManagement(event) {
    event?.preventDefault();
    const requestId = ++userManagementRequestId;
    const trainingMode = userDirectoryTrainingMode;
    byId('userManagementStatus').textContent = t('userManagementLoading');
    const results = byId('userManagementResult');
    results.replaceChildren();
    results.hidden = true;
    try {
      const { classifyUserManagementFailure, normalizeAccountId, normalizeTrainingAccountId, normalizeAdminAccount, normalizeTrainingAdminAccount } = await import('./admin-user-core.mjs?v=training-id-boundary-1');
      if (requestId !== userManagementRequestId) return;
      const accountId = trainingMode
        ? normalizeTrainingAccountId(byId('userLookupId').value)
        : normalizeAccountId(byId('userLookupId').value);
      if (!accountId) {
        byId('userManagementStatus').textContent = t('userManagementInvalid');
        return;
      }
      if (trainingMode) {
        const { createTrainingAccountPage, normalizeTrainingAdminAccount } = await import('./admin-user-core.mjs?v=training-id-boundary-1');
        const sample = [];
        for (let page = 1; page <= 4; page += 1) sample.push(...createTrainingAccountPage(page).accounts);
        if (requestId !== userManagementRequestId) return;
        const account = sample.find(item => item.id === accountId);
        if (!account) {
          byId('userManagementStatus').textContent = t('userManagementNotFound');
          return;
        }
        renderUserManagement(normalizeTrainingAdminAccount(account));
        byId('userManagementStatus').textContent = t('userDirectorySampleLoaded');
        return;
      }
      const { data, error } = await client.functions.invoke('user-management', { body:{ action:'lookup', accountId } });
      if (requestId !== userManagementRequestId) return;
      const failure = await classifyUserManagementFailure(error, data);
      if (failure === 'forbidden' || failure === 'second-factor' || failure === 'module-access' || failure === 'owner-access') {
        byId('userManagementStatus').textContent = userManagementFailureMessage(failure);
        return;
      }
      if (failure === 'session') {
        byId('userManagementStatus').textContent = t('userManagementSessionRequired');
        return;
      }
      if (error) throw error;
      if (data?.error === 'not_found') {
        byId('userManagementStatus').textContent = t('userManagementNotFound');
        return;
      }
      if (!data?.account) throw new Error('response');
      renderUserManagement(normalizeAdminAccount(data.account));
      byId('userManagementStatus').textContent = t('userManagementReady');
    } catch {
      if (requestId !== userManagementRequestId) return;
      byId('userManagementStatus').textContent = t('userManagementUnavailable');
    }
  }
  function renderUserDirectory() {
    const list = byId('userDirectoryResult');
    list.replaceChildren();
    const accounts = filterUserAccounts
      ? filterUserAccounts(userDirectoryAccounts, byId('userDirectoryFilter').value, byId('userDirectorySearch').value)
      : [];
    const locale = lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU';
    for (const account of accounts) {
      const item = document.createElement('li');
      item.className = 'health-item user-account-result user-directory-account';
      const identity = document.createElement('div');
      const id = document.createElement('strong');
      id.textContent = account.id;
      const created = document.createElement('small');
      created.textContent = `${t('userManagementCreated')}: ${new Intl.DateTimeFormat(locale, { dateStyle:'medium', timeStyle:'short' }).format(new Date(account.createdAt))}`;
      identity.append(id, created);
      const state = document.createElement('span');
      state.textContent = `${t(account.emailConfirmed ? 'userManagementConfirmed' : 'userManagementUnconfirmed')} · ${t(account.restricted ? 'userManagementRestricted' : 'userManagementUnrestricted')}`;
      const open = document.createElement('button');
      open.type = 'button';
      open.className = 'button secondary';
      open.textContent = t('userDirectoryOpenDetails');
      open.addEventListener('click', () => {
        byId('userLookupId').value = account.id;
        void loadUserManagement();
        byId('userLookupId').focus();
      });
      const copyId = document.createElement('button');
      copyId.type = 'button';
      copyId.className = 'button secondary';
      copyId.textContent = t('userDirectoryCopyId');
      copyId.addEventListener('click', async () => {
        try {
          if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
          await navigator.clipboard.writeText(account.id);
          byId('userDirectoryStatus').textContent = `${t('userDirectoryLoaded')} · ${t('userDirectoryIdCopied')}`;
        } catch {
          byId('userDirectoryStatus').textContent = `${t('userDirectoryLoaded')} · ${t('userDirectoryCopyFailed')}`;
        }
      });
      const actions = document.createElement('div');
      actions.className = 'user-directory-actions';
      actions.append(open, copyId);
      item.append(identity, state, actions);
      list.append(item);
    }
    if (!accounts.length) {
      const empty = document.createElement('li');
      empty.className = 'health-item';
      empty.textContent = t('userDirectoryEmpty');
      list.append(empty);
    }
    list.hidden = false;
    byId('userDirectoryPrevious').disabled = userDirectoryPage <= 1;
    byId('userDirectoryNext').disabled = !userDirectoryHasNext;
    byId('userDirectoryStatus').textContent = `${t(userDirectoryTrainingMode ? 'userDirectorySampleLoaded' : 'userDirectoryLoaded')} · ${t('userDirectoryPage')} ${number(userDirectoryPage)} · ${number(accounts.length)}`;
  }
  function clearUserDirectory() {
    userDirectoryRequestId += 1;
    userManagementRequestId += 1;
    byId('userLookupId').value = '';
    userDirectoryPage = 1;
    userDirectoryHasNext = false;
    userDirectoryAccounts = [];
    userDirectoryLoaded = false;
    byId('userDirectorySearch').value = '';
    byId('userDirectorySearch').disabled = true;
    byId('userDirectoryFilter').value = 'all';
    byId('userDirectoryFilter').disabled = true;
    byId('userDirectoryPrevious').disabled = true;
    byId('userDirectoryNext').disabled = true;
    byId('userDirectoryResult').replaceChildren();
    byId('userDirectoryResult').hidden = true;
    byId('userManagementResult').replaceChildren();
    byId('userManagementResult').hidden = true;
    byId('userManagementStatus').textContent = '';
    byId('userDirectoryStatus').textContent = '';
  }
  function toggleUserDirectoryTraining() {
    if (!activeModules.some(module => module.slug === 'user-management')) return;
    clearUserDirectory();
    userDirectoryTrainingMode = !userDirectoryTrainingMode;
    byId('userDirectoryTraining').dataset.copy = userDirectoryTrainingMode ? 'userDirectoryTrainingExit' : 'userDirectoryTraining';
    byId('userDirectoryTrainingBanner').hidden = !userDirectoryTrainingMode;
    byId('loadUserDirectory').disabled = userDirectoryTrainingMode;
    renderLanguage();
    if (userDirectoryTrainingMode) void loadUserDirectory(1);
  }
  async function loadUserDirectory(page = 1) {
    const requestId = ++userDirectoryRequestId;
    const trainingMode = userDirectoryTrainingMode;
    byId('userDirectoryStatus').textContent = t('userDirectoryLoading');
    byId('loadUserDirectory').disabled = true;
    byId('userDirectorySearch').disabled = true;
    byId('userDirectoryFilter').disabled = true;
    byId('userDirectoryPrevious').disabled = true;
    byId('userDirectoryNext').disabled = true;
    try {
      const { classifyUserManagementFailure, normalizeAdminAccountPage, normalizeTrainingAdminAccountPage, filterAdminAccounts, createTrainingAccountPage } = await import('./admin-user-core.mjs?v=training-id-boundary-1');
      let result;
      if (trainingMode) {
        result = normalizeTrainingAdminAccountPage(createTrainingAccountPage(page));
      } else {
        const { data, error } = await client.functions.invoke('user-management', { body:{ action:'list', page } });
        const failure = await classifyUserManagementFailure(error, data);
        if (failure === 'forbidden' || failure === 'second-factor' || failure === 'module-access' || failure === 'owner-access') {
        userDirectoryAccounts = [];
        userDirectoryHasNext = false;
        userDirectoryLoaded = false;
        byId('userDirectoryResult').replaceChildren();
        byId('userDirectoryResult').hidden = true;
        byId('userDirectorySearch').disabled = true;
        byId('userDirectoryFilter').disabled = true;
          byId('userDirectoryStatus').textContent = userManagementFailureMessage(failure);
          return;
        }
        if (failure === 'session') {
        userDirectoryAccounts = [];
        userDirectoryHasNext = false;
        userDirectoryLoaded = false;
        byId('userDirectoryResult').replaceChildren();
        byId('userDirectoryResult').hidden = true;
        byId('userDirectorySearch').disabled = true;
        byId('userDirectoryFilter').disabled = true;
          byId('userDirectoryStatus').textContent = t('userManagementSessionRequired');
          return;
        }
        if (error || !data) throw error || new Error('invalid_response');
        result = normalizeAdminAccountPage(data);
      }
      if (requestId !== userDirectoryRequestId) return;
      filterUserAccounts = filterAdminAccounts;
      userDirectoryPage = page;
      userDirectoryHasNext = result.hasNext;
      userDirectoryAccounts = result.accounts;
      userDirectoryLoaded = true;
      byId('userDirectorySearch').disabled = false;
      byId('userDirectoryFilter').disabled = false;
      renderUserDirectory();
    } catch {
      if (requestId !== userDirectoryRequestId) return;
      userDirectoryLoaded = false;
      userDirectoryAccounts = [];
      userDirectoryHasNext = false;
      byId('userDirectorySearch').disabled = true;
      byId('userDirectoryFilter').disabled = true;
      byId('userDirectoryResult').replaceChildren();
      byId('userDirectoryResult').hidden = true;
      byId('userDirectoryStatus').textContent = t('userManagementUnavailable');
    } finally {
      if (requestId === userDirectoryRequestId) byId('loadUserDirectory').disabled = userDirectoryTrainingMode;
    }
  }
  function closeRoleCatalog() {
    byId('roleCatalogPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (roleCatalogBackFocus?.isConnected ? roleCatalogBackFocus : byId('refreshModules')).focus();
  }
  async function loadRoleCatalog() {
    byId('roleCatalogStatus').textContent = t('roleCatalogLoading');
    byId('roleCatalogList').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'role-management')) throw new Error('permission');
      const { getAdminRoleCatalog } = await import('./admin-role-core.mjs');
      const roles = getAdminRoleCatalog();
      const fragment = document.createDocumentFragment();
      for (const role of roles) {
        const item = document.createElement('li'); item.className = 'health-item role-catalog-item';
        const details = document.createElement('details');
        const summary = document.createElement('summary'); summary.textContent = role.label;
        const description = document.createElement('p'); description.textContent = t(role.descriptionKey);
        details.append(summary, description); item.append(details); fragment.append(item);
      }
      byId('roleCatalogList').append(fragment);
      byId('roleCatalogStatus').textContent = t('roleCatalogReady');
    } catch {
      byId('roleCatalogStatus').textContent = t('roleCatalogUnavailable');
    }
  }
  async function loadAccessCenter() {
    byId('accessCenterStatus').textContent = t('accessCenterLoading');
    byId('roleAccessStatus').textContent = t('roleAccessLoading');
    byId('roleAccessGrantList').replaceChildren();
    byId('roleAccessRequestList').replaceChildren();
    byId('roleAccessAuditList').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'access-center')) throw new Error('permission');
      const { getAdminRoleCatalog } = await import('./admin-role-core.mjs');
      configureRoleAccessForm(getAdminRoleCatalog());
      await loadRoleAccessData();
      byId('accessCenterStatus').textContent = t('accessCenterReady');
    } catch {
      byId('accessCenterStatus').textContent = t('accessCenterUnavailable');
      byId('roleAccessStatus').textContent = t('roleAccessError');
    }
  }
  function localDateTimeValue(date) {
    const pad = value => String(value).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
  function configureRoleAccessForm(roles) {
    const roleSelect = byId('roleAccessRole');
    roleSelect.replaceChildren();
    for (const role of roles) {
      const option = document.createElement('option');
      option.value = role.id;
      option.textContent = role.label;
      roleSelect.append(option);
    }
    const moduleSelect = byId('roleAccessModule');
    moduleSelect.replaceChildren();
    for (const module of [...activeModules].sort((a, b) => String(a.title).localeCompare(String(b.title)))) {
      const option = document.createElement('option');
      option.value = module.slug;
      option.textContent = module.title || module.slug;
      moduleSelect.append(option);
    }
    const expiry = byId('roleAccessExpiry');
    const maxExpiry = new Date(Date.now() + MAX_ADMIN_GRANT_TERM_MS - ADMIN_GRANT_SAFETY_MARGIN_MS);
    const defaultExpiry = new Date(maxExpiry);
    expiry.value = localDateTimeValue(defaultExpiry);
    const now = new Date();
    expiry.min = localDateTimeValue(now);
    expiry.max = localDateTimeValue(maxExpiry);
    updateRoleAccessActionFields();
  }
  function updateRoleAccessActionFields() {
    const grant = byId('roleAccessAction').value === 'grant';
    byId('roleAccessExpiryField').hidden = !grant;
    byId('roleAccessExpiry').required = grant;
  }
  function accessDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }
  function accessListItem(title, details = []) {
    const item = document.createElement('li');
    item.className = 'health-item role-access-row';
    const heading = document.createElement('strong');
    heading.textContent = title;
    item.append(heading);
    for (const value of details) {
      const line = document.createElement('span');
      line.className = 'role-access-meta';
      line.textContent = value;
      item.append(line);
    }
    return item;
  }
  function accessActionButton(labelKey, action, requestId) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button secondary';
    button.textContent = t(labelKey);
    button.dataset.roleAccessAction = action;
    button.dataset.requestId = requestId;
    return button;
  }
  async function loadRoleAccessData() {
    const [grantsResult, requestsResult, auditResult] = await Promise.all([
      client.rpc('lc_role_access_grants'),
      client.rpc('lc_role_access_requests', { p_limit: 50 }),
      client.rpc('lc_role_access_audit', { p_limit: 50 })
    ]);
    renderRoleAccessGrants(grantsResult);
    renderRoleAccessRequests(requestsResult);
    renderRoleAccessAudit(auditResult);
    const requestsFailed = requestsResult.error;
    byId('roleAccessStatus').textContent = requestsFailed ? t('roleAccessError') : t('roleAccessReady');
  }
  function renderRoleAccessGrants(result) {
    const list = byId('roleAccessGrantList');
    list.replaceChildren();
    if (result.error || !Array.isArray(result.data)) {
      list.append(accessListItem(t('roleAccessGrantRestricted')));
      return;
    }
    if (!result.data.length) list.append(accessListItem(t('roleAccessEmptyGrants')));
    for (const grant of result.data) {
      const item = accessListItem(grant.role_name.toUpperCase(), [
        `${grant.target_account_id} · ${grant.module_slug}`,
        `${t('roleAccessExpires')}: ${accessDate(grant.expires_at)}${grant.is_active ? '' : ` · ${t('roleAccessExpired')}`}`
      ]);
      list.append(item);
    }
  }
  function renderRoleAccessRequests(result) {
    const list = byId('roleAccessRequestList');
    list.replaceChildren();
    if (result.error || !Array.isArray(result.data)) {
      list.append(accessListItem(t('roleAccessError')));
      return;
    }
    if (!result.data.length) list.append(accessListItem(t('roleAccessEmptyRequests')));
    for (const request of result.data) {
      const item = accessListItem(`${t(request.action === 'grant' ? 'roleAccessActionGrant' : 'roleAccessActionRevoke')}: ${request.role_name.toUpperCase()}`, [
        `${request.target_account_id} · ${request.module_slug}`,
        `${t('roleAccessRequestedAt')}: ${accessDate(request.requested_at)} · ${request.reason_code}`,
        `${t('roleAccessExpires')}: ${request.expires_at ? accessDate(request.expires_at) : '—'} · ${t(`roleAccess${request.status[0].toUpperCase()}${request.status.slice(1)}`)}${request.decided_at ? ` · ${t('roleAccessDecidedAt')}: ${accessDate(request.decided_at)}` : ''}`
      ]);
      const actions = document.createElement('div');
      actions.className = 'role-access-buttons';
      if (request.can_approve && request.requested_by !== adminUserId && request.target_account_id !== adminUserId && request.status === 'pending') {
        actions.append(accessActionButton('roleAccessApprove', 'approve', request.request_id));
        actions.append(accessActionButton('roleAccessReject', 'reject', request.request_id));
      }
      if (request.requested_by === adminUserId && request.status === 'pending') {
        actions.append(accessActionButton('roleAccessCancel', 'cancel', request.request_id));
      }
      if (actions.childElementCount) item.append(actions);
      list.append(item);
    }
  }
  function renderRoleAccessAudit(result) {
    const list = byId('roleAccessAuditList');
    list.replaceChildren();
    if (result.error || !Array.isArray(result.data)) {
      list.append(accessListItem(t('roleAccessAuditRestricted')));
      return;
    }
    if (!result.data.length) list.append(accessListItem(t('roleAccessEmptyAudit')));
    for (const event of result.data) {
      list.append(accessListItem(event.event, [
        `${accessDate(event.occurred_at)} · ${event.actor_id}`,
        `${event.target_account_id} · ${event.role_name} · ${event.module_slug}`,
        `${t('roleAccessExpires')}: ${event.expires_at ? accessDate(event.expires_at) : '—'} · ${event.reason_code}`
      ]));
    }
  }
  async function submitRoleAccessRequest(event) {
    event.preventDefault();
    const form = byId('roleAccessForm');
    if (!form.reportValidity()) return;
    const target = byId('roleAccessTarget').value.trim();
    const action = byId('roleAccessAction').value;
    let expiresAt = null;
    if (action === 'grant') {
      const date = new Date(byId('roleAccessExpiry').value);
      const now = Date.now();
      const maxExpiry = now + MAX_ADMIN_GRANT_TERM_MS - ADMIN_GRANT_SAFETY_MARGIN_MS;
      if (Number.isNaN(date.getTime()) || date.getTime() <= now || date.getTime() > maxExpiry) {
        byId('roleAccessStatus').textContent = Number.isNaN(date.getTime()) || date.getTime() <= now
          ? t('roleAccessExpiryRequired')
          : t('roleAccessExpiryMax');
        byId('roleAccessExpiry').focus();
        return;
      }
      expiresAt = date.toISOString();
    }
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    byId('roleAccessStatus').textContent = t('roleAccessLoading');
    try {
      const { error } = await client.rpc('lc_role_access_submit', {
        p_target_account_id: target,
        p_action: action,
        p_role_name: byId('roleAccessRole').value,
        p_module_slug: byId('roleAccessModule').value,
        p_expires_at: expiresAt,
        p_reason_code: byId('roleAccessReason').value,
        p_identity_confirmed_by_admin: byId('roleAccessIdentityConfirmed').checked
      });
      if (error) throw error;
      form.reset();
      byId('roleAccessIdentityConfirmed').checked = false;
      configureRoleAccessForm(await import('./admin-role-core.mjs').then(module => module.getAdminRoleCatalog()));
      byId('roleAccessStatus').textContent = t('roleAccessSubmitted');
      await loadRoleAccessData();
    } catch {
      byId('roleAccessStatus').textContent = t('roleAccessError');
    } finally {
      submit.disabled = false;
    }
  }
  async function handleRoleAccessAction(event) {
    const button = event.target.closest('button[data-role-access-action]');
    if (!button) return;
    const action = button.dataset.roleAccessAction;
    if (action !== 'cancel' && !window.confirm(t('roleAccessConfirmDecision'))) return;
    button.disabled = true;
    try {
      const rpc = action === 'cancel' ? 'lc_role_access_cancel' : 'lc_role_access_decide';
      const args = action === 'cancel'
        ? { p_request_id: button.dataset.requestId }
        : { p_request_id: button.dataset.requestId, p_approve: action === 'approve' };
      const { error } = await client.rpc(rpc, args);
      if (error) throw error;
      byId('roleAccessStatus').textContent = t(action === 'cancel' ? 'roleAccessCancelledNotice' : 'roleAccessDecisionSaved');
      await loadRoleAccessData();
    } catch {
      byId('roleAccessStatus').textContent = t('roleAccessError');
    } finally {
      button.disabled = false;
    }
  }
  let roleCatalogBackFocus = null;
  let accessCenterBackFocus = null;
  let userManagementBackFocus = null;
  let userDirectoryPage = 1;
  let userDirectoryHasNext = false;
  let userDirectoryAccounts = [];
  let userDirectoryLoaded = false;
  let userDirectoryTrainingMode = false;
  let userDirectoryRequestId = 0;
  let userManagementRequestId = 0;
  let filterUserAccounts = null;
  let securityReviewBackFocus = null;
  let summarizeSecurityReview = null;
  const securityReviewSourceNames = new Set(['cloud-config.js', 'admin.html', 'sw.js', 'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html', 'legal-ai-client.js']);
  async function fetchSecurityReviewSource(path) {
    if (!securityReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 2_000_000) throw new Error('source size');
    return source;
  }
  async function openSecurityReview(button) {
    if (!activeModules.some(module => module.slug === 'security-center')) return;
    securityReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('securityReviewPanel').hidden = false;
    byId('securityReviewRefresh').focus();
    await loadSecurityReview();
  }
  function closeSecurityReview() {
    byId('securityReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (securityReviewBackFocus?.isConnected ? securityReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadSecurityReview() {
    byId('securityReviewStatus').textContent = t('securityReviewLoading');
    byId('securityReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'security-center')) throw new Error('permission');
      const paths = ['cloud-config.js','admin.html','sw.js','legal-ai-kk.html','legal-ai-ru.html','legal-ai-en.html','legal-ai-client.js'];
      const sources = await Promise.all(paths.map(fetchSecurityReviewSource));
      const sourceByPath = Object.fromEntries(paths.map((path, index) => [path, sources[index]]));
      if (!summarizeSecurityReview) summarizeSecurityReview = (await import('./admin-security-core.mjs')).summarizeSecuritySources;
      const summary = summarizeSecurityReview({
        cloudConfig:sourceByPath['cloud-config.js'], adminPage:sourceByPath['admin.html'], serviceWorker:sourceByPath['sw.js'],
        aiPages:{ kk:sourceByPath['legal-ai-kk.html'], ru:sourceByPath['legal-ai-ru.html'], en:sourceByPath['legal-ai-en.html'] }, aiClient:sourceByPath['legal-ai-client.js']
      });
      const labels = { publicConfig:'securityConfig', noPrivilegedKeys:'securityKeys', aiConsent:'securityConsent', iinGuard:'securityIin', adminOfflineBoundary:'securityOffline' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('securityReviewMetrics').append(fragment);
      byId('securityReviewStatus').textContent = t(summary.ready ? 'securityReviewReady' : 'securityReviewIncomplete');
    } catch {
      byId('securityReviewStatus').textContent = t('securityReviewUnavailable');
    }
  }

  let responsibilityReviewBackFocus = null;
  let summarizeResponsibleUse = null;
  const responsibilitySourceNames = new Set([
    'legal-ai-kk.html', 'legal-ai-ru.html', 'legal-ai-en.html', 'legal-ai-client.js',
    'legal-shield.html', 'legal-shield.js', 'index.html', 'en.html', 'cases.html', 'app.js'
  ]);
  async function fetchResponsibilitySource(path) {
    if (!responsibilitySourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache:'no-store', credentials:'omit' });
    if (!response.ok) throw new Error('source');
    const source = await response.text();
    if (source.length > 2_000_000) throw new Error('source size');
    return source;
  }
  async function openResponsibilityReview(button) {
    if (!activeModules.some(module => module.slug === 'responsibility-control')) return;
    responsibilityReviewBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('responsibilityReviewPanel').hidden = false;
    byId('responsibilityReviewRefresh').focus();
    await loadResponsibilityReview();
  }
  function closeResponsibilityReview() {
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (responsibilityReviewBackFocus?.isConnected ? responsibilityReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadResponsibilityReview() {
    byId('responsibilityReviewStatus').textContent = t('responsibilityReviewLoading');
    byId('responsibilityReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'responsibility-control')) throw new Error('permission');
      const paths = ['legal-ai-kk.html','legal-ai-ru.html','legal-ai-en.html','legal-ai-client.js','legal-shield.html','legal-shield.js','index.html','en.html','cases.html','app.js'];
      const sources = await Promise.all(paths.map(fetchResponsibilitySource));
      const sourceByPath = Object.fromEntries(paths.map((path, index) => [path, sources[index]]));
      if (!summarizeResponsibleUse) summarizeResponsibleUse = (await import('./admin-responsibility-core.mjs')).summarizeResponsibleUse;
      const summary = summarizeResponsibleUse({
        aiPages:{ kk:sourceByPath['legal-ai-kk.html'], ru:sourceByPath['legal-ai-ru.html'], en:sourceByPath['legal-ai-en.html'] },
        aiClient:sourceByPath['legal-ai-client.js'],
        shieldPage:sourceByPath['legal-shield.html'],
        shieldClient:sourceByPath['legal-shield.js'],
        privacyPages:{ 'index.html':sourceByPath['index.html'], 'en.html':sourceByPath['en.html'], 'cases.html':sourceByPath['cases.html'] },
        privacyApp:sourceByPath['app.js']
      });
      const labelKeys = {
        aiNotices:'responsibilityAiNotice', aiConsent:'responsibilityAiConsent', aiIinGuard:'responsibilityIinGuard',
        shieldNoFreeText:'responsibilityShieldInput', shieldLocalOnly:'responsibilityShieldStorage',
        privacyNotice:'responsibilityPrivacy', clientKeySafe:'responsibilityClientKey'
      };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labelKeys[check.id]);
        const detail = document.createElement('span');
        const count = /^\d+\/\d+$/.test(check.value) ? ` · ${check.value}` : '';
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${count}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('responsibilityReviewMetrics').append(fragment);
      byId('responsibilityReviewStatus').textContent = t(summary.ready ? 'responsibilityReviewReady' : 'responsibilityReviewIncomplete');
    } catch {
      byId('responsibilityReviewStatus').textContent = t('responsibilityReviewUnavailable');
    }
  }

  let designReviewBackFocus = null;
  let summarizePublicDesign = null;
  const designReviewStylesheetNames = Object.freeze(['visual.css', 'global-design.css', 'card-system.css']);
  async function locateDesignStylesheets() {
    const response = await fetch(new URL('index.html', location.href), { cache: 'no-store', credentials: 'omit' });
    if (!response.ok) throw new Error('homepage');
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const links = [...page.querySelectorAll('link[rel="stylesheet"][href]')]
      .map(link => new URL(link.getAttribute('href'), location.href))
      .filter(url => url.origin === location.origin);
    return designReviewStylesheetNames.map(name => {
      const matches = links.filter(url => url.pathname.endsWith(`/${name}`));
      if (matches.length !== 1) throw new Error('stylesheet reference');
      return matches[0].href;
    });
  }
  async function fetchDesignStylesheet(path) {
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const response = await fetch(url, { cache: 'no-store', credentials: 'omit' });
    if (!response.ok) throw new Error('stylesheet');
    return response.text();
  }
  async function openDesignReview(button) {
    if (!activeModules.some(module => module.slug === 'design-control')) return;
    designReviewBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('designReviewPanel').hidden = false;
    byId('designReviewRefresh').focus();
    await loadDesignReview();
  }
  function closeDesignReview() {
    byId('designReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (designReviewBackFocus?.isConnected ? designReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadDesignReview() {
    byId('designReviewStatus').textContent = t('designReviewLoading');
    byId('designReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'design-control')) throw new Error('permission');
      const stylesheets = await locateDesignStylesheets();
      const styles = await Promise.all(stylesheets.map(fetchDesignStylesheet));
      if (!summarizePublicDesign) {
        const core = await import('./admin-design-core.mjs');
        summarizePublicDesign = core.summarizePublicDesign;
      }
      const summary = summarizePublicDesign(Object.fromEntries(designReviewStylesheetNames.map((name, index) => [name, styles[index]])));
      const metrics = [
        ['designReviewSources', String(summary.stylesheetCount)],
        ['designReviewTokens', `${summary.declaredTokenCount} / ${summary.requiredTokenCount}`],
        ['designReviewMissingTokens', summary.missingTokens.length ? summary.missingTokens.join(', ') : t('designReviewNone')],
        ['designReviewCards', `${summary.declaredCardKindCount} / ${summary.expectedCardKindCount}`],
        ['designReviewBreakpoints', summary.breakpoints.map(width => `${width}px`).join(', ') || t('designReviewNone')],
        ['designReviewReducedMotion', t(summary.reducedMotionSupported ? 'designReviewYes' : 'designReviewNo')],
        ['designReviewFocus', t(summary.focusTokenDeclared ? 'designReviewYes' : 'designReviewNo')]
      ];
      const fragment = document.createDocumentFragment();
      for (const [key, value] of metrics) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(key);
        const detail = document.createElement('span'); detail.textContent = value;
        item.append(label, detail); fragment.append(item);
      }
      byId('designReviewMetrics').append(fragment);
      byId('designReviewStatus').textContent = t('designReviewReady');
    } catch {
      byId('designReviewStatus').textContent = t('designReviewUnavailable');
    }
  }

  let reportBackFocus = null;
  let reportAssetsPromise = null;
  function loadReportAsset(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error('asset'));
      document.head.append(script);
    });
  }
  function ensureReportAssets() {
    if (!reportAssetsPromise) {
      reportAssetsPromise = (async () => {
        await loadReportAsset('cases.js?v=5.2.4');
        await loadReportAsset('case-translations.en.js?v=25');
        await loadReportAsset('glossary.js?v=6.0');
      })().catch(error => { reportAssetsPromise = null; throw error; });
    }
    return reportAssetsPromise;
  }
  async function openContentReport(button) {
    if (!activeModules.some(module => module.slug === 'report-center')) return;
    reportBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('reportPanel').hidden = false;
    byId('reportRefresh').focus();
    await loadContentReport();
  }
  function closeContentReport() {
    byId('reportPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (reportBackFocus?.isConnected ? reportBackFocus : byId('refreshModules')).focus();
  }
  async function loadContentReport() {
    byId('reportStatus').textContent = t('reportLoading');
    byId('reportMetrics').replaceChildren();
    byId('reportSourceQueue').open = false;
    byId('reportSourceQueueList').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error) throw error;
      const granted = Array.isArray(data) && data.some(module => module.slug === 'report-center');
      if (!granted) throw new Error('permission');
      await ensureReportAssets();
      if (!Array.isArray(window.INITIAL_CASES) || !Array.isArray(window.LEGAL_CASE_PUBLIC_CATEGORIES) || !Array.isArray(window.LEGAL_CASE_GLOSSARY)) throw new Error('content');
      const { buildAdminContentReport } = await import('./admin-report-core.mjs');
      const report = buildAdminContentReport(window.INITIAL_CASES, window.LEGAL_CASE_PUBLIC_CATEGORIES, window.LEGAL_CASE_GLOSSARY, window.hasCompleteLegalCaseEnglishTranslation, window.LEGAL_CASE_EN_TRANSLATIONS);
      const metrics = [
        ['reportCases',report.publishedCases],['reportKk',report.completeKkCases],['reportRu',report.completeRuCases],['reportEn',report.completeEnCases],
        ['reportAreas',`${report.representedAreas} / ${report.totalAreas}`],['reportGlossaryKk',report.completeKkGlossary],['reportGlossaryRu',report.completeRuGlossary],['reportGlossaryEn',report.completeEnGlossary],
        ['reportDuplicates',report.duplicateCaseIds],['reportIncomplete',`${report.incompleteKkCases} / ${report.incompleteRuCases}`],
        ['reportSources',`${report.casesWithHttpsSource} / ${report.publishedCases}`],['reportMissingSources',report.casesMissingHttpsSource],['reportSourceSample',report.missingSourceCaseIds.join(', ') || '—']
      ];
      const queue = byId('reportSourceQueueList');
      queue.replaceChildren();
      const caseLocale = ['kk', 'ru', 'en'].includes(lang) ? lang : 'ru';
      for (const item of report.missingSourceCases) {
        const row = document.createElement('li');
        row.className = 'report-source-queue-item';
        const link = document.createElement('a');
        link.href = `cases.html?view=trainer&case=${encodeURIComponent(item.id)}&lang=${caseLocale}`;
        link.textContent = item.title[caseLocale] ? `${item.id} · ${item.title[caseLocale]}` : item.id;
        row.append(link);
        queue.append(row);
      }
      const countLocale = caseLocale === 'kk' ? 'kk-KZ' : caseLocale === 'en' ? 'en-US' : 'ru-RU';
      const queueCount = new Intl.NumberFormat(countLocale).format(report.missingSourceCases.length);
      byId('reportSourceQueueSummary').textContent = `${t('reportSourceQueue')} · ${queueCount}`;
      const fragment = document.createDocumentFragment();
      for (const [key, value] of metrics) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(key);
        const detail = document.createElement('span'); detail.textContent = String(value);
        item.append(label, detail); fragment.append(item);
      }
      byId('reportMetrics').append(fragment);
      byId('reportStatus').textContent = t('reportReady');
    } catch {
      byId('reportStatus').textContent = t('reportUnavailable');
    }
  }

  let legalCodeBackFocus = null;
  let legalCodeAssetsPromise = null;
  let summarizeLegalCode = null;
  async function ensureLegalCodeAssets() {
    if (!legalCodeAssetsPromise) {
      legalCodeAssetsPromise = (async () => {
        await loadReportAsset('glossary.js?v=6.0');
        const core = await import('./admin-legal-code-core.mjs');
        summarizeLegalCode = core.summarizeLegalCode;
      })().catch(error => { legalCodeAssetsPromise = null; throw error; });
    }
    return legalCodeAssetsPromise;
  }
  function renderLegalCodeEntries() {
    if (typeof summarizeLegalCode !== 'function') return;
    const locale = byId('legalCodeLocale').value;
    const summary = summarizeLegalCode(window.LEGAL_CASE_GLOSSARY, locale, byId('legalCodeSearch').value);
    const list = byId('legalCodeEntries');
    list.replaceChildren();
    for (const entry of summary.entries) {
      const item = document.createElement('li');
      item.className = 'legal-code-entry';
      const term = document.createElement('h3');
      term.textContent = entry.term;
      const definition = document.createElement('p');
      definition.textContent = entry.definition;
      item.append(term, definition);
      list.append(item);
    }
    byId('legalCodeStatus').textContent = summary.entries.length
      ? t('legalCodeReady').replace('{shown}', String(summary.entries.length)).replace('{total}', String(summary.total)).replace('{missing}', String(summary.missing))
      : t('legalCodeEmpty');
  }
  async function openLegalCodeCenter(button) {
    if (!activeModules.some(module => module.slug === 'legal-code-center')) return;
    legalCodeBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('legalCodePanel').hidden = false;
    byId('legalCodeRefresh').focus();
    await loadLegalCodeCenter();
  }
  function closeLegalCodeCenter() {
    byId('legalCodePanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (legalCodeBackFocus?.isConnected ? legalCodeBackFocus : byId('refreshModules')).focus();
  }
  async function loadLegalCodeCenter() {
    byId('legalCodeStatus').textContent = t('legalCodeLoading');
    byId('legalCodeEntries').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error) throw error;
      const granted = Array.isArray(data) && data.some(module => module.slug === 'legal-code-center');
      if (!granted) throw new Error('permission');
      await ensureLegalCodeAssets();
      if (!Array.isArray(window.LEGAL_CASE_GLOSSARY)) throw new Error('content');
      renderLegalCodeEntries();
    } catch {
      byId('legalCodeStatus').textContent = t('legalCodeUnavailable');
    }
  }

  let academyReviewBackFocus = null;
  let summarizeAcademyCatalog = null;
  async function openAcademyReview(button) {
    if (!activeModules.some(module => module.slug === 'academy-management')) return;
    academyReviewBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('academyReviewPanel').hidden = false;
    byId('academyReviewRefresh').focus();
    await loadAcademyReview();
  }
  function closeAcademyReview() {
    byId('academyReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (academyReviewBackFocus?.isConnected ? academyReviewBackFocus : byId('refreshModules')).focus();
  }
  function renderAcademyReview() {
    if (typeof summarizeAcademyCatalog !== 'function') return;
    const summary = summarizeAcademyCatalog(window.INITIAL_CASES, window.LEGAL_CASE_PUBLIC_CATEGORIES, window.hasCompleteLegalCaseEnglishTranslation, lang, byId('academyReviewSearch').value);
    const list = byId('academyReviewTracks');
    list.replaceChildren();
    const fragment = document.createDocumentFragment();
    for (const track of summary.tracks) {
      const item = document.createElement('li');
      item.className = 'academy-review-track';
      const heading = document.createElement('h3');
      heading.textContent = track.name || track.id;
      const count = document.createElement('p');
      count.textContent = `${track.publishedLessons} ${t('academyReviewCases')}`;
      const locales = document.createElement('div');
      locales.className = 'academy-review-locales';
      for (const [key, value] of [['academyReviewKk',track.completeKk],['academyReviewRu',track.completeRu],['academyReviewEn',track.completeEn]]) {
        const badge = document.createElement('span');
        badge.textContent = `${t(key)}: ${value}/${track.publishedLessons}`;
        locales.append(badge);
      }
      item.append(heading, count, locales);
      fragment.append(item);
    }
    list.append(fragment);
    const ready = t('academyReviewReady');
    byId('academyReviewStatus').textContent = summary.tracks.length
      ? ready.replace('{shown}', String(summary.tracks.length)).replace('{total}', String(summary.totalTracks)).replace('{lessons}', String(summary.publishedLessons)).replace('{represented}', String(summary.representedTracks)).replace('{kk}', String(summary.completeKk)).replace('{ru}', String(summary.completeRu)).replace('{en}', String(summary.completeEn))
      : t('academyReviewEmpty');
  }
  async function loadAcademyReview() {
    byId('academyReviewStatus').textContent = t('academyReviewLoading');
    byId('academyReviewTracks').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error) throw error;
      if (!Array.isArray(data) || !data.some(module => module.slug === 'academy-management')) throw new Error('permission');
      await ensureReportAssets();
      if (!Array.isArray(window.INITIAL_CASES) || !Array.isArray(window.LEGAL_CASE_PUBLIC_CATEGORIES) || typeof window.hasCompleteLegalCaseEnglishTranslation !== 'function') throw new Error('content');
      if (!summarizeAcademyCatalog) {
        const core = await import('./admin-academy-core.mjs');
        summarizeAcademyCatalog = core.summarizeAcademyCatalog;
      }
      renderAcademyReview();
    } catch {
      byId('academyReviewStatus').textContent = t('academyReviewUnavailable');
    }
  }

  let analyticsBackFocus = null;
  let normalizeAnalytics = null;
  async function openAnalytics(button) {
    if (!activeModules.some(module => module.slug === 'analytics-center')) return;
    analyticsBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    byId('analyticsPanel').hidden = false;
    byId('analyticsRefresh').focus();
    await loadAnalytics();
  }
  function closeAnalytics() {
    byId('analyticsPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (analyticsBackFocus?.isConnected ? analyticsBackFocus : byId('refreshModules')).focus();
  }
  function analyticsItem(labelKey, value) {
    const item = document.createElement('li');
    item.className = 'health-item';
    const label = document.createElement('strong');
    label.textContent = t(labelKey);
    const detail = document.createElement('span');
    detail.textContent = value === null ? t('analyticsSuppressed') : typeof value === 'number' ? new Intl.NumberFormat(lang).format(value) : String(value);
    item.append(label, detail);
    return item;
  }
  function renderAnalyticsSnapshot(snapshot) {
    if (!byId('analyticsMetrics')) return;
    const values = [
      ['analyticsRegistered', snapshot.registrations.confirmedTotal],
      ['analyticsNew7', snapshot.registrations.new7Days],
      ['analyticsNew7Prev', snapshot.registrations.previous7Days],
      ['analyticsNew30', snapshot.registrations.new30Days],
      ['analyticsNew30Prev', snapshot.registrations.previous30Days],
      ['analyticsActive7', snapshot.learning.accounts7Days],
      ['analyticsActive7Prev', snapshot.learning.previousAccounts7Days],
      ['analyticsActive30', snapshot.learning.accounts30Days],
      ['analyticsActive30Prev', snapshot.learning.previousAccounts30Days],
      ['analyticsCaseRecords', snapshot.learning.caseAnswerRecords],
      ['analyticsExamAttempts', snapshot.learning.examAttempts],
      ['analyticsExamAverage', snapshot.learning.averageExamScore === null ? null : `${new Intl.NumberFormat(lang, { maximumFractionDigits:1 }).format(snapshot.learning.averageExamScore)} / 100`],
      ['analyticsAiRequests', snapshot.ai.requestsToday]
    ];
    const metrics = document.createDocumentFragment();
    for (const [key, value] of values) {
      const item = analyticsItem(key, value);
      if (key === 'analyticsExamAverage' && value !== null) item.lastChild.textContent = value;
      metrics.append(item);
    }
    byId('analyticsMetrics').replaceChildren(metrics);
    const cases = document.createDocumentFragment();
    if (snapshot.popularCases === null) {
      const item = document.createElement('li'); item.className = 'health-item'; item.textContent = t('analyticsCasesHidden'); cases.append(item);
    } else if (!snapshot.popularCases.length) {
      const item = document.createElement('li'); item.className = 'health-item'; item.textContent = t('analyticsCasesEmpty'); cases.append(item);
    } else {
      for (const entry of snapshot.popularCases) {
        const item = document.createElement('li'); item.className = 'health-item';
        const label = document.createElement('strong'); label.textContent = entry.caseId;
        const detail = document.createElement('span'); detail.textContent = new Intl.NumberFormat(lang).format(entry.learners);
        item.append(label, detail); cases.append(item);
      }
    }
    byId('analyticsCases').replaceChildren(cases);
    const date = new Date(snapshot.asOf);
    byId('analyticsUpdated').textContent = `${t('analyticsUpdated')}: ${new Intl.DateTimeFormat(lang, { dateStyle:'medium', timeStyle:'short' }).format(date)}`;
  }
  async function loadAnalytics() {
    if (!client || !activeModules.some(module => module.slug === 'analytics-center')) return;
    byId('analyticsStatus').textContent = t('analyticsLoading');
    byId('analyticsMetrics').replaceChildren();
    byId('analyticsCases').replaceChildren();
    byId('analyticsRefresh').disabled = true;
    try {
      const { data, error } = await client.functions.invoke('admin-analytics', { body:{} });
      if (error || !data?.analytics) throw new Error('unavailable');
      if (!normalizeAnalytics) ({ normalizeAnalyticsSnapshot:normalizeAnalytics } = await import('./admin-analytics-core.mjs'));
      analyticsSnapshot = normalizeAnalytics(data.analytics);
      renderAnalyticsSnapshot(analyticsSnapshot);
      byId('analyticsStatus').textContent = t('analyticsReady');
    } catch {
      analyticsSnapshot = null;
      byId('analyticsUpdated').textContent = '';
      byId('analyticsStatus').textContent = t('analyticsUnavailable');
    } finally { byId('analyticsRefresh').disabled = false; }
  }

  let caseReviewBackFocus = null;
  async function openCaseReview(button) {
    if (!activeModules.some(module => module.slug === 'case-management')) return;
    caseReviewBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('caseReviewPanel').hidden = false;
    byId('caseReviewRefresh').focus();
    await loadCaseReview();
  }
  function closeCaseReview() {
    byId('caseDraftWorkspace').hidden = true;
    byId('caseCatalogReview').hidden = false;
    byId('caseReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (caseReviewBackFocus?.isConnected ? caseReviewBackFocus : byId('refreshModules')).focus();
  }
  let summarizeCaseCatalog = null;
  function renderCaseReview() {
    if (typeof summarizeCaseCatalog !== 'function' || !Array.isArray(window.INITIAL_CASES)) return;
    const summary = summarizeCaseCatalog(window.INITIAL_CASES, window.LEGAL_CASE_PUBLIC_CATEGORIES, window.hasCompleteLegalCaseEnglishTranslation, lang, byId('caseReviewSearch').value);
    const fragment = document.createDocumentFragment();
    for (const track of summary.tracks) {
      const item = document.createElement('li'); item.className = 'academy-review-track';
      const heading = document.createElement('h3'); heading.textContent = track.name || track.id;
      const count = document.createElement('p'); count.textContent = `${track.published} ${t('caseReviewCases')}`;
      const locales = document.createElement('div'); locales.className = 'academy-review-locales';
      for (const [key, value] of [['caseReviewKk', track.completeKk], ['caseReviewRu', track.completeRu], ['caseReviewEn', track.completeEn]]) {
        const badge = document.createElement('span'); badge.textContent = `${t(key)}: ${value}/${track.published}`; locales.append(badge);
      }
      item.append(heading, count, locales); fragment.append(item);
    }
    byId('caseReviewTracks').replaceChildren(fragment);
    const status = summary.tracks.length ? t('caseReviewReady') : t('caseReviewEmpty');
    byId('caseReviewStatus').textContent = status
      .replace('{total}', String(summary.published)).replace('{kk}', String(summary.completeKk)).replace('{ru}', String(summary.completeRu)).replace('{en}', String(summary.completeEn)).replace('{duplicates}', String(summary.duplicateIds)).replace('{missing}', String(summary.missingIds)).replace('{uncategorized}', String(summary.uncategorized));
  }
  async function loadCaseReview() {
    byId('caseReviewStatus').textContent = t('caseReviewLoading');
    byId('caseReviewTracks').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'case-management')) throw new Error('permission');
      await ensureReportAssets();
      if (!Array.isArray(window.INITIAL_CASES) || !Array.isArray(window.LEGAL_CASE_PUBLIC_CATEGORIES) || typeof window.hasCompleteLegalCaseEnglishTranslation !== 'function') throw new Error('catalog');
      if (!summarizeCaseCatalog) ({ summarizeCaseCatalog } = await import('./admin-case-core.mjs'));
      renderCaseReview();
    } catch {
      byId('caseReviewStatus').textContent = t('caseReviewUnavailable');
    }
  }

  let caseDraftBackFocus = null;
  let caseDraftRows = [];
  let caseDraftSelectedId = null;
  let caseDraftExpectedRevision = 0;
  let caseDraftCore = null;
  let caseDraftWorkingPayload = null;
  let caseDraftLocale = 'kk';
  let caseDraftReviewCaps = { can_submit: false, can_review: false, can_publish: false };
  let caseDraftPublicationRows = [];
  function draftSourceLabel(item) { return String(item.title?.[lang] || item.title?.ru || item.id); }
  function populateCaseDraftSources() {
    const categorySelect = byId('caseDraftCategory');
    const categoryPlaceholder = document.createElement('option'); categoryPlaceholder.value = ''; categoryPlaceholder.textContent = t('caseDraftCategoryNone');
    categorySelect.replaceChildren(categoryPlaceholder);
    for (const item of (window.LEGAL_CASE_PUBLIC_CATEGORIES || [])) {
      const option = document.createElement('option'); option.value = item.id; option.textContent = String(item[lang] || item.ru || item.id); categorySelect.append(option);
    }
    const select = byId('caseDraftSource');
    const first = select.querySelector('option');
    select.replaceChildren(first);
    for (const item of (window.INITIAL_CASES || []).filter(row => row.status === 'published')) {
      const option = document.createElement('option'); option.value = item.id; option.textContent = `${item.id} · ${draftSourceLabel(item)}`; select.append(option);
    }
  }
  function renderCaseDraftRows() {
    const select = byId('caseDraftSelect');
    const first = select.querySelector('option');
    select.replaceChildren(first);
    for (const row of caseDraftRows) {
      const option = document.createElement('option'); option.value = row.draft_id;
      option.textContent = `${row.source_case_id || row.draft_id.slice(0, 8)} · ${t(row.state === 'archived' ? 'caseDraftArchivedState' : 'caseDraftActiveState')} · ${t('caseDraftRevision')} ${row.revision}`;
      select.append(option);
    }
    const list = byId('caseDraftHistoryList'); list.replaceChildren();
    byId('caseDraftComparePanel').hidden = true; byId('caseDraftReviewPanel').hidden = true;
    if (!caseDraftSelectedId) return;
    const selected = caseDraftRows.find(row => row.draft_id === caseDraftSelectedId);
    byId('caseDraftSubmitReview').hidden = !(caseDraftReviewCaps.can_submit && selected?.state === 'draft');
    if (!selected) { byId('caseDraftReviewPanel').hidden = true; return; }
    renderCaseDraftEditor(selected.payload);
    byId('caseDraftSource').value = selected.source_case_id || '';
    caseDraftExpectedRevision = selected.revision;
    byId('caseDraftArchive').hidden = selected.state === 'archived';
  }
  function blankCaseDraftPayload() {
    const firstCategory = window.LEGAL_CASE_PUBLIC_CATEGORIES?.[0]?.id || 'labor';
    return { category:firstCategory, law:'', lawUrl:'', title:{kk:'',ru:'',en:''}, desc:{kk:'',ru:'',en:''}, options:{kk:['','','',''],ru:['','','',''],en:['','','','']}, formats:['multiple-choice'], correct:0, explanation:{kk:'',ru:'',en:''} };
  }
  function setCaseDraftLocale(locale, syncCurrent = true) {
    if (!['kk','ru','en'].includes(locale) || !caseDraftWorkingPayload) return;
    if (syncCurrent) readCaseDraftEditor();
    caseDraftLocale = locale;
    for (const tab of byId('caseDraftLocaleTabs').querySelectorAll('[data-draft-locale]')) {
      tab.setAttribute('aria-pressed', String(tab.dataset.draftLocale === locale));
    }
    byId('caseDraftTitleText').value = caseDraftWorkingPayload.title?.[locale] || '';
    byId('caseDraftDescription').value = caseDraftWorkingPayload.desc?.[locale] || '';
    byId('caseDraftExplanation').value = caseDraftWorkingPayload.explanation?.[locale] || '';
    for (let index = 0; index < 4; index += 1) byId(`caseDraftOption${index}`).value = caseDraftWorkingPayload.options?.[locale]?.[index] || '';
    updateCaseDraftPreview();
  }
  function renderCaseDraftEditor(payload) {
    caseDraftWorkingPayload = payload ? JSON.parse(JSON.stringify(payload)) : blankCaseDraftPayload();
    caseDraftWorkingPayload.options ||= {};
    caseDraftWorkingPayload.title ||= {};
    caseDraftWorkingPayload.desc ||= {};
    caseDraftWorkingPayload.explanation ||= {};
    for (const locale of ['kk','ru','en']) {
      caseDraftWorkingPayload.options[locale] = Array.isArray(caseDraftWorkingPayload.options[locale]) ? caseDraftWorkingPayload.options[locale].slice(0,4) : ['','','',''];
      while (caseDraftWorkingPayload.options[locale].length < 4) caseDraftWorkingPayload.options[locale].push('');
    }
    byId('caseDraftCategory').value = caseDraftWorkingPayload.category || '';
    byId('caseDraftLaw').value = caseDraftWorkingPayload.law || '';
    byId('caseDraftLawUrl').value = caseDraftWorkingPayload.lawUrl || '';
    byId('caseDraftCorrect').value = String(caseDraftWorkingPayload.correct ?? 0);
    for (const checkbox of byId('caseDraftForm').querySelectorAll('[data-draft-format]')) checkbox.checked = (caseDraftWorkingPayload.formats || []).includes(checkbox.value);
    setCaseDraftLocale(caseDraftLocale, false);
  }
  function readCaseDraftEditor() {
    if (!caseDraftWorkingPayload) caseDraftWorkingPayload = blankCaseDraftPayload();
    const locale = caseDraftLocale;
    caseDraftWorkingPayload.category = byId('caseDraftCategory').value;
    caseDraftWorkingPayload.law = byId('caseDraftLaw').value;
    caseDraftWorkingPayload.lawUrl = byId('caseDraftLawUrl').value.trim();
    caseDraftWorkingPayload.correct = Number(byId('caseDraftCorrect').value);
    caseDraftWorkingPayload.formats = [...byId('caseDraftForm').querySelectorAll('[data-draft-format]:checked')].map(input => input.value);
    caseDraftWorkingPayload.title[locale] = byId('caseDraftTitleText').value;
    caseDraftWorkingPayload.desc[locale] = byId('caseDraftDescription').value;
    caseDraftWorkingPayload.explanation[locale] = byId('caseDraftExplanation').value;
    caseDraftWorkingPayload.options[locale] = Array.from({ length:4 }, (_, index) => byId(`caseDraftOption${index}`).value);
    return caseDraftWorkingPayload;
  }
  function updateCaseDraftPreview() {
    if (!caseDraftWorkingPayload) return;
    const payload = readCaseDraftEditor();
    byId('caseDraftPreviewHeading').textContent = payload.title?.[caseDraftLocale] || t('caseDraftNoPreview');
    byId('caseDraftPreviewStory').textContent = payload.desc?.[caseDraftLocale] || '';
    const options = byId('caseDraftPreviewOptions');
    const fragment = document.createDocumentFragment();
    for (const text of payload.options?.[caseDraftLocale] || []) { const item = document.createElement('li'); item.textContent = text || '…'; fragment.append(item); }
    options.replaceChildren(fragment);
    byId('caseDraftPreviewAnswer').textContent = t('caseDraftAnswerPreview').replace('{letter}', ['A','B','C','D'][payload.correct] || 'A');
    updateCaseDraftReadiness(payload);
  }
  function updateCaseDraftReadiness(payload) {
    const result = caseDraftCore.summarizeCaseDraftReadiness(payload);
    const summary = t('caseDraftReadinessSummary').replace('{ready}', String(result.completeLocales));
    byId('caseDraftReadinessStatus').textContent = `${summary} ${result.complete ? t('caseDraftFieldsComplete') : t('caseDraftFieldsIncomplete')}`;
    const localeKeys = { kk:'caseDraftKk', ru:'caseDraftRu', en:'caseDraftEn' };
    const fieldKeys = { title:'caseDraftTitleLabel', desc:'caseDraftDescription', options:'caseDraftMissingOptions', explanation:'caseDraftExplanation' };
    const localeRows = caseDraftCore.CASE_DRAFT_LOCALES.map(locale => {
      const missing = result.locales[locale];
      const message = missing.length ? `${t('caseDraftMissingPrefix')}${missing.map(key => t(fieldKeys[key])).join(', ')}` : t('caseDraftFieldsComplete');
      return `${t(localeKeys[locale])}: ${message}`;
    });
    const commonKeys = { category:'caseDraftCategory', law:'caseDraftLaw', lawUrl:'caseDraftOfficialSource', formats:'caseDraftFormats' };
    const common = result.commonMissing.length
      ? `${t('caseDraftCommonLabel')}: ${t('caseDraftCommonIncomplete')}${result.commonMissing.map(key => t(commonKeys[key])).join(', ')}`
      : `${t('caseDraftCommonLabel')}: ${t('caseDraftCommonComplete')}`;
    const rows = [common, ...localeRows].map(text => { const item = document.createElement('li'); item.textContent = text; return item; });
    byId('caseDraftReadinessLocales').replaceChildren(...rows);
  }
  async function loadCaseDrafts(selectedId = caseDraftSelectedId) {
    const { data, error } = await client.rpc('lc_admin_case_draft_list');
    if (error || !Array.isArray(data)) throw error || new Error('Draft list unavailable');
    caseDraftRows = data;
    caseDraftSelectedId = selectedId && data.some(row => row.draft_id === selectedId) ? selectedId : null;
    renderCaseDraftRows();
    byId('caseDraftSelect').value = caseDraftSelectedId || '';
    byId('caseDraftStatus').textContent = data.length ? t('caseDraftLoaded') : t('caseDraftEmpty');
    if (caseDraftSelectedId) await loadCaseDraftHistory(caseDraftSelectedId);
    await loadCaseDraftReviewQueue();
  }
  async function loadCaseDraftHistory(id) {
    const { data, error } = await client.rpc('lc_admin_case_draft_history', { p_draft_id: id });
    if (error || !Array.isArray(data)) throw error || new Error('Draft history unavailable');
    const latest = data[0];
    if (latest) {
      const index = caseDraftRows.findIndex(row => row.draft_id === id);
      if (index === -1) caseDraftRows.unshift(latest);
      else caseDraftRows[index] = latest;
      if (caseDraftSelectedId === id) {
        renderCaseDraftRows();
        byId('caseDraftSelect').value = id;
      }
    }
    caseDraftComparePayloads = new Map(); byId('caseDraftComparePanel').hidden = true;
    const fragment = document.createDocumentFragment();
    for (const row of data) {
      const item = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = `${t('caseDraftRevision')} ${row.revision} · ${new Date(row.created_at).toLocaleString(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en' : 'ru-RU')}${row.state === 'archived' ? ` · ${t('caseDraftArchivedState')}` : ''}`;
      const compare = document.createElement('button'); compare.type = 'button'; compare.className = 'button secondary'; compare.dataset.compareRevision = String(row.revision); compare.textContent = t('caseDraftCompare');
      const restore = document.createElement('button'); restore.type = 'button'; restore.className = 'button secondary'; restore.dataset.restoreRevision = String(row.revision); restore.textContent = t('caseDraftRestore');
      item.append(label, compare, restore); fragment.append(item);
      if (caseDraftComparePayloads) caseDraftComparePayloads.set(String(row.revision), row.payload);
    }
    byId('caseDraftHistoryList').replaceChildren(fragment);
    await loadCaseDraftPublicationReleases(id);
    await loadCaseDraftReviews(id);
  }
  async function loadCaseDraftReviewCapabilities() {
    const { data, error } = await client.rpc('lc_admin_case_draft_review_capabilities');
    if (error || !Array.isArray(data) || !data[0]) throw error || new Error('Draft review permissions unavailable');
    caseDraftReviewCaps = { can_submit: data[0].can_submit === true, can_review: data[0].can_review === true, can_publish: data[0].can_publish === true };
  }
  async function loadCaseDraftReviews(id) {
    const { data, error } = await client.rpc('lc_admin_case_draft_review_list', { p_draft_id:id });
    if (error || !Array.isArray(data)) throw error || new Error('Draft review history unavailable');
    const fragment = document.createDocumentFragment();
    const statusKeys = { pending:'caseDraftReviewPending',approved:'caseDraftReviewApproved',changes_requested:'caseDraftReviewChangesRequested' };
    if (!data.length) {
      const item = document.createElement('li'); item.textContent = t('caseDraftReviewNone'); fragment.append(item);
    }
    for (const row of data) {
      const item = document.createElement('li');
      const label = document.createElement('span');
      const reviewedAt = row.reviewed_at ? new Date(row.reviewed_at).toLocaleString(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en' : 'ru-RU') : '';
      label.textContent = `${t('caseDraftRevision')} ${row.revision} · ${t(statusKeys[row.status] || 'caseDraftReviewPending')}${reviewedAt ? ` · ${reviewedAt}` : ''}${row.is_latest ? '' : ` · ${t('caseDraftReviewStale')}`}`;
      item.append(label);
      if (row.review_note) { const note = document.createElement('p'); note.className = 'muted small'; note.textContent = row.review_note; item.append(note); }
      if (row.can_current_user_review === true && caseDraftReviewCaps.can_review) {
        const approve = document.createElement('button'); approve.type = 'button'; approve.className = 'button secondary'; approve.dataset.reviewDecision = 'approved'; approve.dataset.reviewRevision = String(row.revision); approve.textContent = t('caseDraftReviewApprove');
        const changes = document.createElement('button'); changes.type = 'button'; changes.className = 'button secondary'; changes.dataset.reviewDecision = 'changes_requested'; changes.dataset.reviewRevision = String(row.revision); changes.textContent = t('caseDraftReviewRequestChanges');
        item.append(approve, changes);
      }
      const selectedDraft = caseDraftRows.find(draft => draft.draft_id === caseDraftSelectedId);
      if (row.status === 'approved' && row.is_latest === true && selectedDraft?.state === 'draft' && (caseDraftReviewCaps.can_submit || caseDraftReviewCaps.can_review)) {
        const exportButton = document.createElement('button'); exportButton.type = 'button'; exportButton.className = 'button secondary';
        exportButton.dataset.exportApprovedRevision = String(row.revision); exportButton.textContent = t('caseDraftApprovedExport');
        item.append(exportButton);
      }
      if (row.status === 'approved' && row.is_latest === true && selectedDraft?.state === 'draft' && caseDraftReviewCaps.can_publish) {
        const publish = document.createElement('button'); publish.type = 'button'; publish.className = 'button primary';
        publish.dataset.publishApprovedRevision = String(row.revision); publish.textContent = t('caseDraftPublishNow');
        const schedule = document.createElement('button'); schedule.type = 'button'; schedule.className = 'button secondary';
        schedule.dataset.scheduleApprovedRevision = String(row.revision); schedule.textContent = t('caseDraftSchedule');
        item.append(publish, schedule);
        if (caseDraftPublicationRows.some(release => release.status === 'published')) {
          const archive = document.createElement('button'); archive.type = 'button'; archive.className = 'button secondary';
          archive.dataset.archiveApprovedRevision = String(row.revision); archive.textContent = t('caseDraftArchiveRelease'); item.append(archive);
        }
      }
      fragment.append(item);
    }
    byId('caseDraftReviewList').replaceChildren(fragment);
    byId('caseDraftReviewPanel').hidden = false;
  }
  async function loadCaseDraftPublicationReleases(id) {
    const panel = byId('caseDraftPublicationPanel');
    const list = byId('caseDraftPublicationList');
    const { data, error } = await client.rpc('lc_admin_case_publication_list', { p_draft_id:id });
    caseDraftPublicationRows = !error && Array.isArray(data) ? data : [];
    const fragment = document.createDocumentFragment();
    if (error || !Array.isArray(data)) {
      const item = document.createElement('li'); item.textContent = t('caseDraftPublicationUnavailable'); fragment.append(item);
    } else if (!data.length) {
      const item = document.createElement('li'); item.textContent = t('caseDraftPublicationNone'); fragment.append(item);
    } else {
      const statusKeys = { scheduled:'caseDraftPublicationScheduled',published:'caseDraftPublicationPublished',archived:'caseDraftPublicationArchived',cancelled:'caseDraftPublicationCancelled' };
      for (const release of data) {
        const item = document.createElement('li');
        const time = document.createElement('time'); time.dateTime = release.publish_at;
        time.textContent = new Date(release.publish_at).toLocaleString(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en' : 'ru-RU');
        const detail = document.createElement('span'); detail.textContent = `${release.case_id} · ${t('caseDraftRevision')} ${release.revision} · ${t(statusKeys[release.status] || 'caseDraftPublicationUnavailable')} · `;
        item.append(detail, time);
        if (release.status === 'scheduled' && caseDraftReviewCaps.can_publish) {
          const cancel = document.createElement('button'); cancel.type = 'button'; cancel.className = 'button secondary';
          cancel.dataset.cancelPublication = release.release_id; cancel.textContent = t('caseDraftPublicationCancel'); item.append(cancel);
        }
        fragment.append(item);
      }
    }
    list.replaceChildren(fragment);
    panel.hidden = false;
  }
  async function loadCaseDraftReviewQueue() {
    const section = byId('caseDraftReviewQueue');
    const list = byId('caseDraftReviewQueueList');
    list.replaceChildren();
    section.hidden = !caseDraftReviewCaps.can_review;
    if (section.hidden) return;
    const { data, error } = await client.rpc('lc_admin_case_draft_review_queue');
    const fragment = document.createDocumentFragment();
    if (error || !Array.isArray(data)) {
      const item = document.createElement('li'); item.textContent = t('caseDraftReviewQueueUnavailable'); fragment.append(item);
    } else if (!data.length) {
      const item = document.createElement('li'); item.textContent = t('caseDraftReviewQueueEmpty'); fragment.append(item);
    } else {
      for (const row of data) {
        const item = document.createElement('li');
        const detail = document.createElement('span');
        const category = (window.LEGAL_CASE_PUBLIC_CATEGORIES || []).find(value => value.id === row.category);
        const categoryLabel = category?.[lang] || category?.ru || row.category || '';
        const title = row.title?.[lang] || row.title?.ru || row.title?.kk || row.draft_id;
        detail.textContent = `${title} · ${t('caseDraftReviewQueueCategory').replace('{category}', categoryLabel).replace('{revision}', String(row.revision))}`;
        const submitted = document.createElement('time'); submitted.dateTime = row.submitted_at;
        submitted.textContent = new Date(row.submitted_at).toLocaleString(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en' : 'ru-RU');
        const open = document.createElement('button'); open.type = 'button'; open.className = 'button secondary'; open.dataset.reviewOpenDraft = row.draft_id; open.textContent = t('caseDraftReviewQueueOpen');
        item.append(detail, submitted, open); fragment.append(item);
      }
    }
    list.replaceChildren(fragment);
  }
  async function openCaseDraftReviewQueueItem(id) {
    caseDraftSelectedId = id;
    try {
      await loadCaseDraftHistory(id);
      byId('caseDraftSelect').value = id;
      byId('caseDraftStatus').textContent = t('caseDraftLoaded');
    } catch {
      byId('caseDraftStatus').textContent = t('caseDraftUnavailable');
    }
  }
  let caseDraftComparePayloads = new Map();
  function renderCaseDraftComparison(revision) {
    const panel = byId('caseDraftComparePanel');
    const list = byId('caseDraftCompareList');
    const previous = caseDraftComparePayloads.get(String(revision));
    if (!previous) return;
    const current = readCaseDraftEditor();
    const changes = caseDraftCore.compareCaseDraftPayloads(previous, current);
    const fragment = document.createDocumentFragment();
    if (!changes.length) {
      const item = document.createElement('li'); item.textContent = t('caseDraftCompareEmpty'); fragment.append(item);
    } else {
      for (const change of changes) {
        const item = document.createElement('li');
        const details = document.createElement('details');
        const summary = document.createElement('summary'); summary.textContent = change.label;
        const before = document.createElement('p'); before.className = 'muted small'; before.textContent = `${t('caseDraftComparePrevious')}: ${change.before || '—'}`;
        const after = document.createElement('p'); after.className = 'muted small'; after.textContent = `${t('caseDraftCompareCurrent')}: ${change.after || '—'}`;
        details.append(summary, before, after); item.append(details); fragment.append(item);
      }
    }
    list.replaceChildren(fragment);
    panel.hidden = false;
  }
  async function openCaseDraftWorkspace(button) {
    if (!activeModules.some(module => module.slug === 'case-management')) return;
    caseDraftBackFocus = button;
    await openCaseReview(button);
    byId('caseCatalogReview').hidden = true;
    byId('caseDraftWorkspace').hidden = false;
    byId('caseDraftCategory').focus();
    try {
      if (!caseDraftCore) caseDraftCore = await import('./admin-case-draft-core.mjs?publication=1');
      populateCaseDraftSources();
      await loadCaseDraftReviewCapabilities();
      await loadCaseDrafts(null);
      caseDraftExpectedRevision = 0;
      renderCaseDraftEditor(null);
    } catch { byId('caseDraftStatus').textContent = t('caseDraftUnavailable'); }
  }
  function closeCaseDraftWorkspace() {
    byId('caseDraftWorkspace').hidden = true;
    byId('caseCatalogReview').hidden = false;
    (caseDraftBackFocus?.isConnected ? caseDraftBackFocus : byId('caseReviewRefresh')).focus();
  }
  async function saveCaseDraft(event) {
    event.preventDefault();
    try {
      const payload = readCaseDraftEditor();
      if (caseDraftCore.validateCaseDraftPayload(payload) || new TextEncoder().encode(JSON.stringify(payload)).length > 30000) throw new Error('validation');
      const source = byId('caseDraftSource').value || null;
      const { data, error } = await client.rpc('lc_admin_case_draft_save', { p_draft_id:caseDraftSelectedId, p_expected_revision:caseDraftExpectedRevision, p_source_case_id:source, p_payload:payload });
      if (error) { if (error.code === '40001') byId('caseDraftStatus').textContent = t('caseDraftConflict'); else throw error; return; }
      const saved = Array.isArray(data) ? data[0] : null;
      if (!saved) throw new Error('Save failed');
      byId('caseDraftStatus').textContent = t('caseDraftSaved');
      await loadCaseDrafts(saved.draft_id);
    } catch (error) { byId('caseDraftStatus').textContent = error.message === 'validation' || error instanceof SyntaxError ? t('caseDraftInvalid') : t('caseDraftUnavailable'); }
  }
  async function archiveCaseDraft() {
    if (!caseDraftSelectedId || !window.confirm(t('caseDraftArchiveConfirm'))) return;
    const { error } = await client.rpc('lc_admin_case_draft_archive', { p_draft_id:caseDraftSelectedId, p_expected_revision:caseDraftExpectedRevision });
    if (error) { byId('caseDraftStatus').textContent = error.code === '40001' ? t('caseDraftConflict') : t('caseDraftUnavailable'); return; }
    byId('caseDraftStatus').textContent = t('caseDraftArchived'); await loadCaseDrafts(caseDraftSelectedId);
  }
  async function restoreCaseDraftRevision(revision) {
    const { error } = await client.rpc('lc_admin_case_draft_restore', { p_draft_id:caseDraftSelectedId, p_revision:Number(revision), p_expected_revision:caseDraftExpectedRevision });
    if (error) { byId('caseDraftStatus').textContent = error.code === '40001' ? t('caseDraftConflict') : t('caseDraftUnavailable'); return; }
    byId('caseDraftStatus').textContent = t('caseDraftRestored'); await loadCaseDrafts(caseDraftSelectedId);
  }
  async function submitCaseDraftForReview() {
    const selected = caseDraftRows.find(row => row.draft_id === caseDraftSelectedId);
    if (!selected || selected.state !== 'draft') return;
    const payload = readCaseDraftEditor();
    if (JSON.stringify(payload) !== JSON.stringify(selected.payload)) { byId('caseDraftStatus').textContent = t('caseDraftReviewSaveFirst'); return; }
    const { error } = await client.rpc('lc_admin_case_draft_review_submit', { p_draft_id:caseDraftSelectedId, p_revision:caseDraftExpectedRevision });
    if (error) { byId('caseDraftStatus').textContent = error.code === '40001' ? t('caseDraftReviewStale') : t('caseDraftReviewError'); return; }
    byId('caseDraftStatus').textContent = t('caseDraftReviewSubmitted'); await loadCaseDrafts(caseDraftSelectedId);
  }
  async function decideCaseDraftReview(revision, decision) {
    let reviewNote = null;
    if (decision === 'approved' && !window.confirm(t('caseDraftReviewApproveConfirm'))) return;
    if (decision === 'changes_requested') {
      reviewNote = window.prompt(t('caseDraftReviewNotePrompt'));
      if (reviewNote === null) return;
      if (/(^|[^0-9])[0-9](?:[\s-]*[0-9]){11}([^0-9]|$)/.test(reviewNote)) { byId('caseDraftStatus').textContent = t('caseDraftReviewInvalidNote'); return; }
    }
    const { error } = await client.rpc('lc_admin_case_draft_review_decide', {
      p_draft_id:caseDraftSelectedId, p_revision:Number(revision), p_decision:decision, p_review_note:reviewNote
    });
    if (error) { byId('caseDraftStatus').textContent = error.code === '40001' ? t('caseDraftReviewStale') : t('caseDraftReviewError'); return; }
    byId('caseDraftStatus').textContent = t(decision === 'approved' ? 'caseDraftReviewApprovedStatus' : 'caseDraftReviewChangesStatus');
    await loadCaseDrafts(caseDraftSelectedId);
  }
  async function exportApprovedCaseDraft(revision) {
    if (!caseDraftSelectedId || !Number.isInteger(Number(revision))) return;
    const { data, error } = await client.rpc('lc_admin_case_draft_approved_export', {
      p_draft_id:caseDraftSelectedId, p_revision:Number(revision)
    });
    if (error || !Array.isArray(data) || data.length !== 1 || !data[0]?.payload) {
      byId('caseDraftStatus').textContent = t('caseDraftApprovedExportUnavailable'); return;
    }
    const row = data[0];
    const bundle = {
      schemaVersion: 1,
      kind: 'legal-case-approved-draft',
      exportedAt: new Date().toISOString(),
      draftId: row.draft_id,
      sourceCaseId: row.source_case_id,
      revision: row.revision,
      approvedAt: row.reviewed_at,
      payload: row.payload
    };
    const blob = new Blob([`${JSON.stringify(bundle, null, 2)}\n`], { type:'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url; link.download = `legal-case-approved-${row.draft_id}-r${row.revision}.json`;
    link.hidden = true; document.body.append(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    byId('caseDraftStatus').textContent = t('caseDraftApprovedExportReady');
  }
  async function publishApprovedCaseDraft(revision, scheduled = false) {
    const selected = caseDraftRows.find(row => row.draft_id === caseDraftSelectedId);
    if (!caseDraftReviewCaps.can_publish || !selected || selected.state !== 'draft' || selected.revision !== Number(revision)) return;
    const payload = readCaseDraftEditor();
    if (JSON.stringify(payload) !== JSON.stringify(selected.payload)) { byId('caseDraftStatus').textContent = t('caseDraftReviewSaveFirst'); return; }
    let publishAt = null;
    if (scheduled) {
      const value = byId('caseDraftPublishAt').value;
      const date = new Date(value);
      if (!value || !Number.isFinite(date.getTime()) || date.getTime() <= Date.now()) {
        byId('caseDraftStatus').textContent = t('caseDraftScheduleTimeInvalid'); return;
      }
      publishAt = date.toISOString();
    }
    if (!window.confirm(t(scheduled ? 'caseDraftScheduleConfirm' : 'caseDraftPublishConfirm'))) return;
    const { data, error } = await client.rpc('lc_admin_case_draft_publish', {
      p_draft_id:caseDraftSelectedId, p_revision:Number(revision), p_publish_at:publishAt
    });
    if (error || !Array.isArray(data) || !data[0]) {
      byId('caseDraftStatus').textContent = error?.message?.includes('Adilet') ? t('caseDraftPublicationIncomplete') : t('caseDraftPublicationError'); return;
    }
    byId('caseDraftStatus').textContent = data[0].status === 'scheduled' ? t('caseDraftPublicationScheduled') : t('caseDraftPublicationPublished');
    await loadCaseDraftHistory(caseDraftSelectedId);
  }
  async function archiveApprovedCaseDraft(revision) {
    const selected = caseDraftRows.find(row => row.draft_id === caseDraftSelectedId);
    if (!caseDraftReviewCaps.can_publish || !selected || selected.state !== 'draft' || selected.revision !== Number(revision)) return;
    if (JSON.stringify(readCaseDraftEditor()) !== JSON.stringify(selected.payload)) { byId('caseDraftStatus').textContent = t('caseDraftReviewSaveFirst'); return; }
    if (!window.confirm(t('caseDraftArchiveReleaseConfirm'))) return;
    const { data, error } = await client.rpc('lc_admin_case_draft_archive_release', { p_draft_id:caseDraftSelectedId, p_revision:Number(revision) });
    if (error || !Array.isArray(data) || !data[0]) { byId('caseDraftStatus').textContent = t('caseDraftPublicationError'); return; }
    byId('caseDraftStatus').textContent = t('caseDraftPublicationArchived');
    await loadCaseDraftHistory(caseDraftSelectedId);
  }
  async function cancelScheduledCasePublication(releaseId) {
    if (!caseDraftReviewCaps.can_publish || !releaseId) return;
    const { data, error } = await client.rpc('lc_admin_case_publication_cancel', { p_release_id:releaseId });
    if (error || data !== true) { byId('caseDraftStatus').textContent = t('caseDraftPublicationError'); return; }
    byId('caseDraftStatus').textContent = t('caseDraftPublicationCancelled');
    await loadCaseDraftHistory(caseDraftSelectedId);
  }
  async function importCaseDraftFile(file) {
    if (!file) return;
    try {
      if (file.size > 40000) throw new Error('file-too-large');
      const knownSourceIds = (window.INITIAL_CASES || []).filter(item => item.status === 'published').map(item => item.id);
      const imported = caseDraftCore.parseCaseDraftImport(await file.text(), knownSourceIds);
      const selected = caseDraftRows.find(row => row.draft_id === caseDraftSelectedId);
      if (selected && imported.hasSourceCaseId && (imported.sourceCaseId || null) !== (selected.source_case_id || null)) throw new Error('source');
      if (!window.confirm(t('caseDraftImportConfirm'))) return;
      if (!selected && imported.hasSourceCaseId) byId('caseDraftSource').value = imported.sourceCaseId || '';
      renderCaseDraftEditor(imported.payload);
      byId('caseDraftStatus').textContent = t('caseDraftImportLoaded');
    } catch {
      byId('caseDraftStatus').textContent = t('caseDraftImportInvalid');
    } finally {
      byId('caseDraftImportFile').value = '';
    }
  }

  let caseProReviewBackFocus = null;
  let summarizeCasePro = null;
  const caseProReviewSourceNames = new Set(['index.html', 'cases.html', 'cases.js', 'case-translations.en.js', 'app.js', 'sw.js']);
  async function fetchCaseProReviewSource(path) {
    if (!caseProReviewSourceNames.has(path)) throw new Error('path');
    const url = new URL(path, location.href);
    if (url.origin !== location.origin) throw new Error('origin');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7_000);
    try {
      const response = await fetch(url, { cache:'no-store', credentials:'omit', redirect:'error', signal:controller.signal });
      if (!response.ok) throw new Error('source');
      const source = await response.text();
      if (source.length > 1_000_000) throw new Error('source size');
      return source;
    } finally { clearTimeout(timer); }
  }
  async function openCaseProReview(button) {
    if (!activeModules.some(module => module.slug === 'case-pro-management')) return;
    caseProReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','caseProReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','privacyReviewPanel','caseReviewPanel','responsibilityReviewPanel','legalIndexReviewPanel','securityReviewPanel','shieldReviewPanel','roleCatalogPanel','campusReviewPanel','arenaReviewPanel','universityReviewPanel','examReviewPanel','certificateReviewPanel','legalAiReviewPanel','resourceReviewPanel','newsReviewPanel','mediaLibraryPanel'].forEach(id => { byId(id).hidden = true; });
    byId('caseProReviewPanel').hidden = false;
    byId('caseProReviewRefresh').focus();
    await loadCaseProReview();
  }
  function closeCaseProReview() {
    byId('caseProReviewPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (caseProReviewBackFocus?.isConnected ? caseProReviewBackFocus : byId('refreshModules')).focus();
  }
  async function loadCaseProReview() {
    byId('caseProReviewStatus').textContent = t('caseProReviewLoading');
    byId('caseProReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'case-pro-management')) throw new Error('permission');
      const [homepage, page, catalog, translations, app, worker] = await Promise.all(['index.html','cases.html','cases.js','case-translations.en.js','app.js','sw.js'].map(fetchCaseProReviewSource));
      if (!summarizeCasePro) ({ summarizeCaseProSources: summarizeCasePro } = await import('./admin-case-pro-core.mjs'));
      const summary = summarizeCasePro({ homepage, page, catalog, translations, app, worker });
      const labels = { catalogCoverage:'caseProCatalog', englishCoverage:'caseProEnglish', homepageCount:'caseProHomepageCount', guidedAnalysis:'caseProGuided', documentExercise:'caseProDocuments', branchingExercise:'caseProBranches', localPrivacyBoundary:'caseProPrivacy', offlineAssets:'caseProOffline', boundedSources:'caseProSourceBounds' };
      const fragment = document.createDocumentFragment();
      for (const check of summary.checks) {
        const item = document.createElement('li'); item.className = 'health-item report-metric';
        const label = document.createElement('strong'); label.textContent = t(labels[check.id]);
        const detail = document.createElement('span');
        detail.textContent = `${t(check.passed ? 'designReviewYes' : 'designReviewNo')}${check.value ? ` · ${check.value}` : ''}`;
        item.append(label, detail); fragment.append(item);
      }
      byId('caseProReviewMetrics').append(fragment);
      byId('caseProReviewStatus').textContent = t(summary.ready ? 'caseProReviewReady' : 'caseProReviewIncomplete');
    } catch {
      byId('caseProReviewStatus').textContent = t('caseProReviewUnavailable');
    }
  }

  let legalHelpBackFocus = null;
  let summarizeLegalHelp = null;
  async function openLegalHelpCenter(button) {
    if (!activeModules.some(module => module.slug === 'legal-help-center')) return;
    legalHelpBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('legalHelpPanel').hidden = false;
    byId('legalHelpRefresh').focus();
    await loadLegalHelpCenter();
  }
  function closeLegalHelpCenter() {
    byId('legalHelpPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (legalHelpBackFocus?.isConnected ? legalHelpBackFocus : byId('refreshModules')).focus();
  }
  function renderLegalHelpEntries() {
    if (typeof summarizeLegalHelp !== 'function' || !Array.isArray(window.LEGAL_CASE_FAQ_DATA)) return;
    const summary = summarizeLegalHelp(window.LEGAL_CASE_FAQ_DATA, byId('legalHelpLocale').value, byId('legalHelpAdminSearch').value, byId('legalHelpTopic').value);
    const list = byId('legalHelpEntries');
    list.replaceChildren();
    const topicLabels = { about: 'legalHelpAbout', learning: 'legalHelpLearning', account: 'legalHelpAccount', privacy: 'legalHelpPrivacy', ai: 'legalHelpAi' };
    const fragment = document.createDocumentFragment();
    for (const entry of summary.entries) {
      const item = document.createElement('li');
      item.className = 'legal-help-entry';
      const heading = document.createElement('h3');
      heading.textContent = entry.question;
      const answer = document.createElement('p');
      answer.textContent = entry.answer;
      const topic = document.createElement('span');
      topic.textContent = t(topicLabels[entry.topic]);
      item.append(heading, answer, topic);
      fragment.append(item);
    }
    list.append(fragment);
    const ready = t('legalHelpReady');
    byId('legalHelpAdminStatus').textContent = summary.entries.length
      ? ready.replace('{shown}', String(summary.entries.length)).replace('{total}', String(summary.total)).replace('{missing}', String(summary.missing))
      : t('legalHelpEmpty');
  }
  async function loadLegalHelpCenter() {
    byId('legalHelpAdminStatus').textContent = t('legalHelpLoading');
    byId('legalHelpEntries').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error) throw error;
      if (!Array.isArray(data) || !data.some(module => module.slug === 'legal-help-center')) throw new Error('permission');
      if (!Array.isArray(window.LEGAL_CASE_FAQ_DATA)) throw new Error('content');
      if (!summarizeLegalHelp) {
        const core = await import('./admin-legal-help-core.mjs');
        summarizeLegalHelp = core.summarizeLegalHelp;
      }
      renderLegalHelpEntries();
    } catch {
      byId('legalHelpAdminStatus').textContent = t('legalHelpUnavailable');
    }
  }

  function openSystemHealth(button) {
    if (!activeModules.some(module => module.slug === 'system-health')) return;
    healthBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('systemHealthPanel').hidden = false;
    byId('healthRefresh').focus();
    checkSystemHealth();
  }

  function closeSystemHealth() {
    byId('systemHealthPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (healthBackFocus?.isConnected ? healthBackFocus : byId('refreshModules')).focus();
  }

  function renderHealthRows(rows) {
    const list = byId('healthRows');
    list.replaceChildren();
    for (const row of rows) {
      const item = document.createElement('li');
      item.className = `health-item ${row.ok ? 'is-healthy' : 'is-unavailable'}`;
      const heading = document.createElement('strong');
      heading.textContent = t(row.label);
      const detail = document.createElement('span');
      detail.textContent = row.detailKey ? `${t(row.detailKey)}${row.detailValue ? ` ${row.detailValue}` : ''}` : row.detail;
      const state = document.createElement('span');
      state.className = 'health-state';
      state.textContent = t(row.ok ? 'healthReady' : 'healthUnavailable');
      item.append(heading, detail, state);
      list.append(item);
    }
  }

  function renderHealthStatus() {
    if (!healthCheckedAt) return;
    const locale = lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU';
    byId('healthStatus').textContent = `${t('healthChecked')}: ${new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(healthCheckedAt)}`;
  }

  async function fetchPublicHealthAsset(path) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    try {
      return await fetch(new URL(path, window.location.href), {
        cache: 'no-store',
        credentials: 'omit',
        redirect: 'error',
        signal: controller.signal
      });
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function checkSystemHealth() {
    if (healthBusy || !client || !activeModules.some(module => module.slug === 'system-health')) return;
    healthBusy = true;
    byId('healthRefresh').disabled = true;
    byId('healthStatus').textContent = t('healthLoading');
    const [siteResult, buildResult, shellResult, accessResult] = await Promise.allSettled([
      fetchPublicHealthAsset('index.html').then(response => {
        if (!response.ok) throw new Error('site');
        return { label: 'healthSite', detail: `HTTP ${response.status}`, ok: true };
      }),
      fetchPublicHealthAsset('build-info.json').then(async response => {
        if (!response.ok) throw new Error('build');
        const build = await response.json();
        const revision = typeof build.revision === 'string' && /^[a-f0-9]{7,64}$/i.test(build.revision) ? build.revision.slice(0, 12) : '';
        if (!revision) throw new Error('revision');
        return { label: 'healthBuild', detailKey: 'healthRevision', detailValue: revision, ok: true };
      }),
      fetchPublicHealthAsset('sw.js').then(async response => {
        if (!response.ok) throw new Error('service worker');
        const source = await response.text();
        const version = source.match(/CACHE_NAME\s*=\s*['"]legal-case-learning-shell-(\d+)['"]/);
        if (!version) throw new Error('shell version');
        return { label: 'healthPwa', detailKey: 'healthRevision', detailValue: `v${version[1]}`, ok: true };
      }),
      client.rpc('lc_my_admin_modules').then(({ data, error }) => {
        if (error) throw error;
        const allowed = Array.isArray(data) && data.some(module => module.slug === 'system-health');
        if (!allowed) throw new Error('permission');
        return { label: 'healthAccess', detailKey: 'mfaVerified', ok: true };
      })
    ]);
    const errorDetails = ['healthNoSite', 'healthNoRevision', 'healthNoShell', 'healthNoAccess'];
    const results = [siteResult, buildResult, shellResult, accessResult].map((result, index) => result.status === 'fulfilled'
      ? result.value
      : { label: ['healthSite', 'healthBuild', 'healthPwa', 'healthAccess'][index], detailKey: errorDetails[index], ok: false });
    healthRows = results;
    healthCheckedAt = new Date();
    renderHealthRows(healthRows);
    renderHealthStatus();
    healthBusy = false;
    byId('healthRefresh').disabled = false;
  }

  function openReleaseCenter(button) {
    if (!activeModules.some(module => module.slug === 'release-center')) return;
    releaseBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    byId('translationPanel').hidden = true;
    byId('auditPanel').hidden = true;
    byId('systemHealthPanel').hidden = true;
    byId('reportPanel').hidden = true;
    byId('legalCodePanel').hidden = true;
    byId('academyReviewPanel').hidden = true;
    byId('legalHelpPanel').hidden = true;
    byId('designReviewPanel').hidden = true;
    byId('navigationReviewPanel').hidden = true;
    byId('homeReviewPanel').hidden = true;
    byId('releasePanel').hidden = false;
    byId('releaseRefresh').focus();
    loadReleaseRevision();
  }

  function closeReleaseCenter() {
    byId('releasePanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (releaseBackFocus?.isConnected ? releaseBackFocus : byId('refreshModules')).focus();
  }

  function renderReleaseStatus() {
    const statusNode = byId('releaseStatus');
    if (releaseBusy) {
      statusNode.textContent = t('releaseLoading');
      return;
    }
    if (releaseUnavailable) {
      statusNode.textContent = t('releaseUnavailable');
      return;
    }
    if (!releaseCheckedAt) {
      statusNode.textContent = '';
      return;
    }
    const locale = lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU';
    statusNode.textContent = `${t('releaseChecked')}: ${new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(releaseCheckedAt)}`;
  }

  async function loadReleaseRevision() {
    if (releaseBusy || !client || !activeModules.some(module => module.slug === 'release-center')) return;
    releaseBusy = true;
    releaseUnavailable = false;
    const link = byId('releaseRevision');
    link.hidden = true;
    link.removeAttribute('href');
    byId('releaseRefresh').disabled = true;
    renderReleaseStatus();
    try {
      const [access, response] = await Promise.all([
        client.rpc('lc_my_admin_modules'),
        fetchPublicHealthAsset('build-info.json')
      ]);
      if (access.error || !Array.isArray(access.data) || !access.data.some(module => module.slug === 'release-center')) throw new Error('permission');
      if (!response.ok) throw new Error('build');
      const build = await response.json();
      const revision = typeof build.revision === 'string' && /^[a-f0-9]{40}$/i.test(build.revision) ? build.revision.toLowerCase() : '';
      if (!revision) throw new Error('revision');
      link.href = `https://github.com/ORT1N/legal-case/commit/${revision}`;
      link.textContent = revision.slice(0, 12);
      link.setAttribute('aria-label', `${t('releaseCommitLabel')}: ${revision}`);
      link.title = revision;
      link.hidden = false;
      releaseCheckedAt = new Date();
    } catch {
      releaseUnavailable = true;
      releaseCheckedAt = null;
    } finally {
      releaseBusy = false;
      byId('releaseRefresh').disabled = false;
      renderReleaseStatus();
    }
  }

  function translationToken() {
    return `${byId('translationKey').value.trim()}\u0000${byId('translationLocale').value}`;
  }
  function translationHasUnsavedText() {
    return !byId('translationEditForm').hidden && byId('translationBody').value !== translationOriginalBody;
  }
  function updateTranslationSaveState() {
    byId('saveTranslation').disabled = translationBusy || !translationLoadedFor || translationLoadedFor !== translationToken();
    byId('loadTranslation').disabled = translationBusy;
    byId('translationKey').disabled = translationBusy;
    byId('translationLocale').disabled = translationBusy;
    byId('translationBody').disabled = translationBusy;
  }
  function setTranslationBusy(value) {
    translationBusy = value;
    updateTranslationSaveState();
  }
  function openTranslationCenter(button) {
    translationBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['auditPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('translationPanel').hidden = false;
    byId('translationKey').focus();
  }
  function closeTranslationCenter() {
    byId('translationPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    translationBackFocus?.focus();
  }
  function openAuditCenter(button) {
    auditBackFocus = button;
    byId('legalIndexReviewPanel').hidden = true;
    byId('moduleGroups').hidden = true;
    byId('responsibilityReviewPanel').hidden = true;
    byId('moduleNotice').hidden = true;
    ['translationPanel','systemHealthPanel','releasePanel','reportPanel','legalCodePanel','academyReviewPanel','legalHelpPanel','designReviewPanel','navigationReviewPanel','homeReviewPanel','caseReviewPanel','caseProReviewPanel'].forEach(id => { byId(id).hidden = true; });
    byId('auditPanel').hidden = false;
    byId('auditRefresh').focus();
    loadAuditHistory({ reset: true });
  }
  function closeAuditCenter() {
    byId('auditPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    auditBackFocus?.focus();
  }
  let notificationBackFocus = null;
  let notificationRows = [];
  let notificationBusy = false;
  let notificationMode = 'site';
  function setNotificationMode(mode) {
    notificationMode = mode === 'maintenance' ? 'maintenance' : 'site';
    byId('notificationTitle').textContent = t(notificationMode === 'maintenance' ? 'maintenanceTitle' : 'notificationTitle');
    byId('notificationIntro').textContent = t(notificationMode === 'maintenance' ? 'maintenanceIntro' : 'notificationIntro');
  }
  function showNotificationPanel(panelId) {
    document.querySelectorAll('#dashboardView [id$="Panel"]').forEach(panel => { panel.hidden = true; });
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    byId(panelId).hidden = false;
  }
  function openNotificationCenter(button, mode = 'site') {
    setNotificationMode(mode);
    notificationBackFocus = button;
    showNotificationPanel('notificationPanel');
    setNotificationForm(null);
    byId('notificationTitleKk').focus();
    loadNotifications();
  }
  function closeNotificationCenter() {
    byId('notificationPanel').hidden = true;
    setNotificationMode('site');
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    notificationBackFocus?.focus();
  }
  function setNotificationForm(row) {
    byId('notificationId').value = row?.id || '';
    byId('notificationRevision').value = row?.revision || '';
    for (const field of ['title_kk','title_ru','title_en','body_kk','body_ru','body_en']) byId(`notification${field.split('_')[0][0].toUpperCase()}${field.split('_')[0].slice(1)}${field.split('_')[1].toUpperCase()}`).value = row?.[field] || '';
    byId('notificationSeverity').value = row?.severity || 'info';
    byId('notificationLink').value = row?.link_path || '';
    const asLocal = value => { if (!value) return ''; const date = new Date(value); return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0,16); };
    byId('notificationStarts').value = asLocal(row?.starts_at || new Date(Date.now() + 60000).toISOString());
    byId('notificationEnds').value = asLocal(row?.ends_at || new Date(Date.now() + 86400000).toISOString());
  }
  function renderNotifications() {
    const list = byId('notificationList');
    list.replaceChildren();
    if (!notificationRows.length) { const empty=document.createElement('li'); empty.textContent=t(notificationMode === 'maintenance' ? 'maintenanceEmpty' : 'notificationEmpty'); list.append(empty); return; }
    for (const row of notificationRows) {
      const item=document.createElement('li'); item.className='health-row';
      const title=row[`title_${lang}`] || row.title_ru;
      const label=document.createElement('strong'); label.textContent=`${title} · ${row.status} · v${row.revision}`; item.append(label);
      const edit=document.createElement('button'); edit.type='button'; edit.className='button secondary'; edit.textContent=t('notificationEdit'); edit.addEventListener('click',()=>setNotificationForm(row)); item.append(edit);
      const archive=document.createElement('button'); archive.type='button'; archive.className='button secondary'; archive.textContent=t(row.status==='archived'?'notificationRestore':'notificationArchive'); archive.addEventListener('click',()=>saveNotification(row.status==='archived'?'restore':'archive',row)); item.append(archive);
      list.append(item);
    }
  }
  async function loadNotifications() {
    if (notificationBusy || !client) return;
    notificationBusy=true; byId('notificationStatus').textContent=t('notificationLoading');
    try { const {data,error}=await client.rpc(notificationMode === 'maintenance' ? 'lc_admin_maintenance_notice_list' : 'lc_admin_notification_list'); if(error) throw error; notificationRows=Array.isArray(data)?data:[]; renderNotifications(); byId('notificationStatus').textContent=t('notificationLoaded'); }
    catch { byId('notificationStatus').textContent=t('notificationError'); }
    finally { notificationBusy=false; }
  }
  async function saveNotification(action, selectedRow=null) {
    if (notificationBusy || !client) return;
    if (action==='publish' && !window.confirm(t(notificationMode === 'maintenance' ? 'maintenancePublishConfirm' : 'notificationPublishConfirm'))) return;
    if (action==='archive' && !window.confirm(t('notificationArchiveConfirm'))) return;
    const row=selectedRow;
    const input=id=>byId(id).value;
    const value=(id,key)=>row?.[key] ?? input(id);
    const toIso=id=>{const date=new Date(input(id));return Number.isFinite(date.getTime())?date.toISOString():null;};
    const id=row?.id || input('notificationId') || null;
    const revision=row?.revision ?? (input('notificationRevision')?Number(input('notificationRevision')):null);
    const args={p_id:id,p_expected_revision:revision,p_title_kk:value('notificationTitleKk','title_kk'),p_title_ru:value('notificationTitleRu','title_ru'),p_title_en:value('notificationTitleEn','title_en'),p_body_kk:value('notificationBodyKk','body_kk'),p_body_ru:value('notificationBodyRu','body_ru'),p_body_en:value('notificationBodyEn','body_en'),p_severity:row?.severity || input('notificationSeverity'),p_link_path:row?.link_path ?? (input('notificationLink').trim()||null),p_starts_at:row?.starts_at || toIso('notificationStarts'),p_ends_at:row?.ends_at || toIso('notificationEnds'),p_action:action};
    notificationBusy=true; byId('notificationStatus').textContent=t('notificationLoading');
    try { const {error}=await client.rpc(notificationMode === 'maintenance' ? 'lc_admin_maintenance_notice_save' : 'lc_admin_notification_save',args); if(error) throw error; byId('notificationStatus').textContent=t(action==='publish'?'notificationPublished':action==='archive'?'notificationArchived':'notificationSaved'); setNotificationForm(null); notificationBusy=false; await loadNotifications(); }
    catch (error) { byId('notificationStatus').textContent=String(error?.code)==='40001'?t('notificationConflict'):t('notificationError'); }
    finally { notificationBusy=false; }
  }
  function renderAuditRows(rows, { append = false } = {}) {
    const body = byId('auditRows');
    if (!append) body.replaceChildren();
    for (const row of rows) {
      const tr = document.createElement('tr');
      const date = new Date(row.occurred_at);
      const locale = lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU';
      const action = row.action === 'translation.draft_saved' ? t('auditDraftSaved') : String(row.action || '');
      const values = [
        Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(date) : '',
        `${String(row.actor_id || '').slice(0, 8)}…`,
        action,
        String(row.resource_key || ''),
        String(row.revision ?? '')
      ];
      for (const value of values) {
        const cell = document.createElement('td');
        cell.textContent = value;
        tr.append(cell);
      }
      body.append(tr);
    }
  }
  async function loadAuditHistory({ reset = false } = {}) {
    if (auditBusy || !client) return;
    if (reset) { auditCursor = null; auditRows = []; byId('auditRows').replaceChildren(); }
    auditBusy = true;
    byId('auditRefresh').disabled = true;
    byId('auditOlder').disabled = true;
    byId('auditStatus').textContent = t('auditLoading');
    try {
      const { data, error } = await client.rpc('lc_admin_audit_history', {
        p_limit: 50,
        p_before_id: auditCursor
      });
      if (error) throw error;
      const rows = Array.isArray(data) ? data : [];
      if (rows.length) {
        auditCursor = String(rows[rows.length - 1].id);
        auditRows = reset ? rows : auditRows.concat(rows);
        renderAuditRows(rows, { append: !reset });
      }
      byId('auditOlder').hidden = rows.length < 50;
      byId('auditStatus').textContent = auditRows.length ? '' : t('auditEmpty');
    } catch {
      byId('auditStatus').textContent = t('auditError');
    } finally {
      auditBusy = false;
      byId('auditRefresh').disabled = false;
      byId('auditOlder').disabled = false;
    }
  }
  function renderTranslationHistory(rows) {
    const list = byId('translationHistoryList');
    list.replaceChildren();
    if (!rows.length) {
      const empty = document.createElement('li');
      empty.textContent = t('translationEmpty');
      list.append(empty);
      return;
    }
    for (const row of rows) {
      const item = document.createElement('li');
      const heading = document.createElement('strong');
      heading.textContent = `#${row.revision} · ${new Date(row.created_at).toLocaleString(lang)}`;
      const body = document.createElement('p');
      body.textContent = String(row.body || '');
      item.append(heading, body);
      list.append(item);
    }
  }
  async function loadTranslationHistory({ confirmChanges = true } = {}) {
    const key = byId('translationKey').value.trim();
    if (!byId('translationKey').reportValidity()) return;
    const token = translationToken();
    if (confirmChanges && translationHasUnsavedText() && !window.confirm(t('translationReloadConfirm'))) return;
    setTranslationBusy(true);
    try {
      const { data, error } = await client.rpc('lc_translation_history', {
        p_key: key,
        p_locale: byId('translationLocale').value
      });
      if (error) throw error;
      const rows = Array.isArray(data) ? data : [];
      const latest = rows[0] || null;
      translationExpectedRevision = latest ? Number(latest.revision) : 0;
      translationLoadedFor = token;
      translationOriginalBody = String(latest?.body || '');
      byId('translationBody').value = translationOriginalBody;
      byId('translationEditForm').hidden = false;
      renderTranslationHistory(rows);
      status('translationLoaded', false);
    } catch {
      status('translationError');
    } finally {
      setTranslationBusy(false);
    }
  }
  async function saveTranslationDraft(event) {
    event.preventDefault();
    if (translationBusy || !byId('translationEditForm').reportValidity()) return;
    const token = translationToken();
    if (translationLoadedFor !== token || translationExpectedRevision === null) return;
    setTranslationBusy(true);
    try {
      const { data, error } = await client.rpc('lc_save_translation_draft', {
        p_key: byId('translationKey').value.trim(),
        p_locale: byId('translationLocale').value,
        p_expected: translationExpectedRevision,
        p_body: byId('translationBody').value
      });
      if (error) {
        if (error.code === '40001' || String(error.message || '').includes('Translation changed')) {
          translationLoadedFor = '';
          status('translationConflict');
          return;
        }
        throw error;
      }
      translationExpectedRevision = Number(data);
      translationOriginalBody = byId('translationBody').value;
      await loadTranslationHistory({ confirmChanges: false });
      status('translationSaved', false);
    } catch {
      status('translationError');
    } finally {
      setTranslationBusy(false);
    }
  }

  async function beginAdminAccess(session) {
    status('');
    userEmail = session?.user?.email || '';
    adminUserId = session?.user?.id || '';
    if (!userEmail) { resetLogin(); return; }
    const { data: factors, error } = await client.auth.mfa.listFactors();
    if (error) throw error;
    const totpFactors = factors?.totp || [];
    const active = totpFactors.find(factor => factor.status === 'verified');
    if (active) {
      factorId = active.id;
      const assurance = await client.auth.mfa.getAuthenticatorAssuranceLevel();
      if (assurance.error) throw assurance.error;
      if (assurance.data.currentLevel === 'aal2') { await loadModules(); return; }
      byId('mfaForm').hidden = false;
      byId('mfaSetupButton').hidden = true;
      byId('mfaIntro').textContent = t('mfaIntro');
      byId('enrollBox').hidden = true;
      setView('mfaView');
      byId('mfaCode').focus();
      return;
    }
    const pending = totpFactors.find(factor => factor.status !== 'verified');
    if (pending) {
      byId('mfaForm').hidden = true;
      byId('mfaSetupButton').hidden = true;
      byId('mfaIntro').textContent = t('pendingFactor');
      setView('mfaView');
      status('pendingFactor');
      return;
    }
    byId('mfaForm').hidden = true;
    byId('mfaSetupButton').hidden = false;
    byId('mfaIntro').textContent = t('enrollNotice');
    byId('enrollBox').hidden = true;
    setView('mfaView');
    byId('mfaSetupButton').focus();
  }

  async function beginMfaEnrollment() {
    if (busy || factorId) return;
    setBusy(true);
    status('');
    try {
      const enrolled = await client.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'LEGAL CASE admin' });
      if (enrolled.error) throw enrolled.error;
      factorId = enrolled.data.id;
      byId('mfaSetupButton').hidden = true;
      byId('mfaForm').hidden = false;
      byId('enrollBox').hidden = false;
      byId('manualSecret').textContent = enrolled.data.totp.secret;
      byId('qrCode').src = enrolled.data.totp.qr_code;
      byId('qrCode').hidden = false;
      byId('mfaCode').focus();
    } catch {
      safeError('enrollError');
    } finally {
      setBusy(false);
    }
  }

  async function verifyMfa(event) {
    event.preventDefault();
    if (busy) return;
    const code = byId('mfaCode').value.replace(/\s/g, '');
    if (!/^\d{6}$/.test(code) || !factorId) { safeError('mfaError'); byId('mfaCode').focus(); return; }
    setBusy(true);
    status('');
    try {
      const challenge = await client.auth.mfa.challenge({ factorId });
      if (challenge.error) throw challenge.error;
      const result = await client.auth.mfa.verify({ factorId, challengeId: challenge.data.id, code });
      if (result.error) throw result.error;
      byId('mfaCode').value = '';
      clearEnrollmentMaterial();
      await loadModules();
    } catch {
      safeError('mfaError');
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    status('');
    try {
      const { error } = await client.auth.signOut({ scope: 'local' });
      if (error) throw error;
      resetLogin();
      status('signedOut', false);
    } catch { safeError('expired'); }
    finally { setBusy(false); }
  }

  let moderationReviewBackFocus = null;
  let moderationReviewVisiblePanels = [];
  let reviewPublishedContent = null;
  async function openModerationReview(button) {
    if (!activeModules.some(module => module.slug === 'moderation-center')) return;
    moderationReviewBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    moderationReviewVisiblePanels = [...document.querySelectorAll('main .panel')].filter(panel => !panel.hidden);
    moderationReviewVisiblePanels.forEach(panel => { panel.hidden = true; });
    byId('moderationReviewPanel').hidden = false;
    byId('moderationReviewRefresh').focus();
    await loadModerationReview();
  }
  function closeModerationReview() {
    byId('moderationReviewPanel').hidden = true;
    moderationReviewVisiblePanels.forEach(panel => { panel.hidden = false; });
    moderationReviewVisiblePanels = [];
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (moderationReviewBackFocus?.isConnected ? moderationReviewBackFocus : byId('refreshModules')).focus();
  }
  let backupCenterBackFocus = null;
  let backupCenterCore = null;
  async function openBackupCenter(button) {
    if (!activeModules.some(module => module.slug === 'backup-center')) return;
    backupCenterBackFocus = button;
    byId('moduleGroups').hidden = true;
    byId('moduleNotice').hidden = true;
    document.querySelectorAll('.panel').forEach(panel => { panel.hidden = true; });
    byId('backupCenterPanel').hidden = false;
    byId('closeBackupCenter').focus();
    const dashboardLink = byId('backupCenterDashboardLink');
    dashboardLink.hidden = true;
    byId('backupCenterLinkUnavailable').hidden = true;
    try {
      if (!backupCenterCore) backupCenterCore = await import('./admin-backup-center-core.mjs');
      dashboardLink.href = backupCenterCore.supabaseBackupDashboardUrl(window.LEGAL_CASE_CLOUD_CONFIG?.projectUrl);
      dashboardLink.hidden = false;
    } catch {
      byId('backupCenterLinkUnavailable').hidden = false;
    }
  }
  function closeBackupCenter() {
    byId('backupCenterPanel').hidden = true;
    byId('moduleGroups').hidden = false;
    byId('moduleNotice').hidden = false;
    (backupCenterBackFocus?.isConnected ? backupCenterBackFocus : byId('refreshModules')).focus();
  }
  function renderModerationReview(summary) {
    const rows = [
      ['moderationReviewTotal', summary.published], ['moderationReviewIin', summary.iinSignals],
      ['moderationReviewEmail', summary.emailSignals], ['moderationReviewPhone', summary.phoneSignals]
    ].map(([label, value]) => {
      const item = document.createElement('li');
      const title = document.createElement('span'); title.textContent = t(label);
      const count = document.createElement('strong'); count.textContent = String(value);
      item.append(title, count); return item;
    });
    byId('moderationReviewMetrics').replaceChildren(...rows);
    byId('moderationReviewStatus').textContent = t('moderationReviewReady');
  }
  async function loadModerationReview() {
    byId('moderationReviewStatus').textContent = t('moderationReviewLoading');
    byId('moderationReviewMetrics').replaceChildren();
    try {
      const { data, error } = await client.rpc('lc_my_admin_modules');
      if (error || !Array.isArray(data) || !data.some(module => module.slug === 'moderation-center')) throw new Error('permission');
      await ensureReportAssets();
      if (!Array.isArray(window.INITIAL_CASES)) throw new Error('catalog');
      if (!reviewPublishedContent) ({ reviewPublishedContent } = await import('./admin-moderation-core.mjs'));
      renderModerationReview(reviewPublishedContent(window.INITIAL_CASES));
    } catch {
      byId('moderationReviewStatus').textContent = t('moderationReviewUnavailable');
    }
  }


  async function initialize() {
    applyAdminTheme(getAdminThemePreference());
    applyAdminMotion(getAdminMotionPreference());
    applyAdminTableDensity(getAdminTableDensity());
    renderLanguage();
    document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
      lang = button.dataset.lang;
      try { localStorage.setItem('lc_lang', lang); } catch {}
      renderLanguage();
      renderNotifications();
      const dashboard = byId('dashboardView');
      if (!dashboard.hidden) {
        byId('moduleNotice').textContent = t('moduleRoadmap');
        renderModules(activeModules);
        if (!byId('auditPanel').hidden) {
          auditBackFocus = document.querySelector('[data-module-action="audit-center"]');
          renderAuditRows(auditRows);
        }
        if (!auditBusy && !auditRows.length) byId('auditStatus').textContent = t('auditEmpty');
        if (!byId('systemHealthPanel').hidden) {
          healthBackFocus = document.querySelector('[data-module-action="system-health"]');
          renderHealthRows(healthRows);
          if (healthCheckedAt) renderHealthStatus();
          else if (healthBusy) byId('healthStatus').textContent = t('healthLoading');
        }
        if (!byId('releasePanel').hidden) {
          releaseBackFocus = document.querySelector('[data-module-action="release-center"]');
          renderReleaseStatus();
        }
      if (!byId('reportPanel').hidden) {
        reportBackFocus = document.querySelector('[data-module-action="report-center"]');
        loadContentReport();
      }
      if (!byId('legalCodePanel').hidden) {
        legalCodeBackFocus = document.querySelector('[data-module-action="legal-code-center"]');
        loadLegalCodeCenter();
      }
      if (!byId('academyReviewPanel').hidden) {
        academyReviewBackFocus = document.querySelector('[data-module-action="academy-management"]');
        loadAcademyReview();
      }
      if (!byId('designReviewPanel').hidden) {
        designReviewBackFocus = document.querySelector('[data-module-action="design-control"]');
        loadDesignReview();
      }
      if (!byId('navigationReviewPanel').hidden) {
        navigationReviewBackFocus = document.querySelector('[data-module-action="navigation-control"]');
        loadNavigationReview();
      }
      if (!byId('homeReviewPanel').hidden) {
        homeReviewBackFocus = document.querySelector('[data-module-action="homepage-control"]');
        loadHomeReview();
      }
      if (!byId('featureInventoryPanel').hidden) {
        featureInventoryBackFocus = document.querySelector('[data-module-action="feature-control"]');
        loadFeatureInventory();
      }
      if (!byId('privacyReviewPanel').hidden) {
        privacyReviewBackFocus = document.querySelector('[data-module-action="privacy-center"]');
        loadPrivacyReview();
      }
      if (!byId('caseReviewPanel').hidden) {
        caseReviewBackFocus = document.querySelector('[data-module-action="case-management"]');
        loadCaseReview();
      }
      if (!byId('moderationReviewPanel').hidden) {
        moderationReviewBackFocus = document.querySelector('[data-module-action="moderation-center"]');
        loadModerationReview();
      }
      if (!byId('caseProReviewPanel').hidden) {
        caseProReviewBackFocus = document.querySelector('[data-module-action="case-pro-management"]');
        loadCaseProReview();
      }
      if (!byId('shieldReviewPanel').hidden) {
        shieldReviewBackFocus = document.querySelector('[data-module-action="legal-shield-control"]');
        loadShieldReview();
      }
      if (!byId('campusReviewPanel').hidden) {
        campusReviewBackFocus = document.querySelector('[data-module-action="campus-management"]');
        loadCampusReview();
      }
      if (!byId('universityReviewPanel').hidden) {
        universityReviewBackFocus = document.querySelector('[data-module-action="university-management"]');
        loadUniversityReview();
      }
      if (!byId('examReviewPanel').hidden) {
        examReviewBackFocus = document.querySelector('[data-module-action="exam-management"]');
        loadExamReview();
      }
      if (!byId('certificateReviewPanel').hidden) {
        certificateReviewBackFocus = document.querySelector('[data-module-action="certificate-center"]');
        loadCertificateReview();
      }
      if (!byId('legalAiReviewPanel').hidden) {
        legalAiReviewBackFocus = document.querySelector('[data-module-action="legal-ai-control"]');
        loadLegalAiReview();
      }
      if (!byId('resourceReviewPanel').hidden) {
        resourceReviewBackFocus = document.querySelector('[data-module-action="resource-control"]');
        loadResourceReview();
      }
      if (!byId('roleCatalogPanel').hidden) {
        roleCatalogBackFocus = document.querySelector('[data-module-action="role-management"]');
        loadRoleCatalog();
      }
      if (!byId('accessCenterPanel').hidden) {
        accessCenterBackFocus = document.querySelector('[data-module-action="access-center"]');
        loadAccessCenter();
      }
      if (!byId('newsReviewPanel').hidden) {
        newsReviewBackFocus = document.querySelector('[data-module-action="news-center"]');
        loadNewsReview();
      }
      if (!byId('mediaLibraryPanel').hidden) {
        mediaLibraryBackFocus = document.querySelector('[data-module-action="media-library"]');
        renderMediaLibraryCatalog();
      }
      }
    }));
    byId('adminThemeSelect').addEventListener('change', event => applyAdminTheme(event.currentTarget.value, { persist: true }));
    byId('adminMotionSelect').addEventListener('change', event => applyAdminMotion(event.currentTarget.value, { persist: true }));
    byId('adminTableDensity').addEventListener('change', event => applyAdminTableDensity(event.currentTarget.value, { persist: true }));
    window.matchMedia?.('(prefers-color-scheme: light)').addEventListener('change', () => {
      if (byId('adminThemeSelect').value === 'system') updateThemeColorMeta('system');
    });
    const reducedMotionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onReducedMotionChange = () => {
      if (byId('adminMotionSelect').value === 'system') applyAdminMotion('system');
    };
    if (reducedMotionPreference?.addEventListener) reducedMotionPreference.addEventListener('change', onReducedMotionChange);
    else reducedMotionPreference?.addListener?.(onReducedMotionChange);
    byId('loginForm').addEventListener('submit', async event => {
      event.preventDefault();
      if (busy) return;
      const email = byId('email').value.trim();
      const password = byId('password').value;
      if (!email || !password) { safeError('authError'); return; }
      setBusy(true);
      status('');
      try {
        const { data, error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        byId('password').value = '';
        try { await beginAdminAccess(data.session); }
        catch { setView('mfaView'); safeError('enrollError'); }
      } catch { safeError('authError'); }
      finally { setBusy(false); }
    });
    byId('mfaForm').addEventListener('submit', verifyMfa);
    byId('mfaSetupButton').addEventListener('click', beginMfaEnrollment);
    byId('mfaCancel').addEventListener('click', signOut);
    byId('deniedLogout').addEventListener('click', signOut);
    byId('logout').addEventListener('click', signOut);
    byId('refreshModules').addEventListener('click', loadModules);
    byId('moduleSearch').addEventListener('input', () => { clearSavedModuleFilterSelection(); renderModules(activeModules); });
    document.addEventListener('keydown', handleAdminQuickSearch);
    byId('moduleGroupFilter').addEventListener('change', () => { clearSavedModuleFilterSelection(); renderModules(activeModules); });
    byId('savedModuleFilter').addEventListener('change', applySavedModuleFilter);
    byId('saveModuleFilter').addEventListener('click', saveCurrentModuleFilter);
    byId('removeModuleFilter').addEventListener('click', removeSavedModuleFilter);
    byId('translationLoadForm').addEventListener('submit', event => { event.preventDefault(); loadTranslationHistory(); });
    byId('translationEditForm').addEventListener('submit', saveTranslationDraft);
    byId('closeTranslation').addEventListener('click', closeTranslationCenter);
    byId('closeAudit').addEventListener('click', closeAuditCenter);
    byId('auditRefresh').addEventListener('click', () => loadAuditHistory({ reset: true }));
    byId('auditOlder').addEventListener('click', () => loadAuditHistory());
    byId('closeNotifications').addEventListener('click', closeNotificationCenter);
    byId('notificationForm').addEventListener('submit', event => { event.preventDefault(); saveNotification(event.submitter?.dataset.notificationAction || 'draft'); });
    byId('closeHealth').addEventListener('click', closeSystemHealth);
    byId('healthRefresh').addEventListener('click', checkSystemHealth);
    byId('closeRelease').addEventListener('click', closeReleaseCenter);
    byId('releaseRefresh').addEventListener('click', loadReleaseRevision);
    byId('closeReport').addEventListener('click', closeContentReport);
    byId('reportRefresh').addEventListener('click', loadContentReport);
    byId('closeLegalCode').addEventListener('click', closeLegalCodeCenter);
    byId('legalCodeRefresh').addEventListener('click', loadLegalCodeCenter);
    byId('legalCodeLocale').addEventListener('change', renderLegalCodeEntries);
    byId('legalCodeSearch').addEventListener('input', renderLegalCodeEntries);
    byId('closeAcademyReview').addEventListener('click', closeAcademyReview);
    byId('academyReviewRefresh').addEventListener('click', loadAcademyReview);
    byId('academyReviewSearch').addEventListener('input', renderAcademyReview);
    byId('closeLegalHelp').addEventListener('click', closeLegalHelpCenter);
    byId('legalHelpRefresh').addEventListener('click', loadLegalHelpCenter);
    byId('legalHelpLocale').addEventListener('change', renderLegalHelpEntries);
    byId('legalHelpTopic').addEventListener('change', renderLegalHelpEntries);
    byId('legalHelpAdminSearch').addEventListener('input', renderLegalHelpEntries);
    byId('closeDesignReview').addEventListener('click', closeDesignReview);
    byId('designReviewRefresh').addEventListener('click', loadDesignReview);
    byId('closeNavigationReview').addEventListener('click', closeNavigationReview);
    byId('navigationReviewRefresh').addEventListener('click', loadNavigationReview);
    byId('closeHomeReview').addEventListener('click', closeHomeReview);
    byId('homeReviewRefresh').addEventListener('click', loadHomeReview);
    byId('homeLayoutAdminRows').addEventListener('click', handleAdminHomepageLayoutClick);
    byId('homeLayoutAdminRows').addEventListener('change', handleAdminHomepageLayoutChange);
    byId('homeLayoutAdminSave').addEventListener('click', saveAdminHomepageLayout);
    byId('homeLayoutAdminReset').addEventListener('click', resetAdminHomepageLayout);
    byId('closePrivacyReview').addEventListener('click', closePrivacyReview);
    byId('privacyReviewRefresh').addEventListener('click', loadPrivacyReview);
    byId('closeResponsibilityReview').addEventListener('click', closeResponsibilityReview);
    byId('responsibilityReviewRefresh').addEventListener('click', loadResponsibilityReview);
    byId('closeLegalIndexReview').addEventListener('click', closeLegalIndexReview);
    byId('legalIndexReviewRefresh').addEventListener('click', loadLegalIndexReview);
    byId('closeSecurityReview').addEventListener('click', closeSecurityReview);
    byId('securityReviewRefresh').addEventListener('click', loadSecurityReview);
    byId('closeShieldReview').addEventListener('click', closeShieldReview);
    byId('shieldReviewRefresh').addEventListener('click', loadShieldReview);
    byId('closeCampusReview').addEventListener('click', closeCampusReview);
    byId('campusReviewRefresh').addEventListener('click', loadCampusReview);
    byId('closeArenaReview').addEventListener('click', closeArenaReview);
    byId('arenaReviewRefresh').addEventListener('click', loadArenaReview);
    byId('closeUniversityReview').addEventListener('click', closeUniversityReview);
    byId('universityReviewRefresh').addEventListener('click', loadUniversityReview);
    byId('closeExamReview').addEventListener('click', closeExamReview);
    byId('examReviewRefresh').addEventListener('click', loadExamReview);
    byId('closeCertificateReview').addEventListener('click', closeCertificateReview);
    byId('certificateReviewRefresh').addEventListener('click', loadCertificateReview);
    byId('closeLegalAiReview').addEventListener('click', closeLegalAiReview);
    byId('legalAiReviewRefresh').addEventListener('click', loadLegalAiReview);
    byId('legalAiRuntimeCheck').addEventListener('click', checkLegalAiRuntime);
    byId('closeResourceReview').addEventListener('click', closeResourceReview);
    byId('resourceReviewRefresh').addEventListener('click', loadResourceReview);
    byId('closeNewsReview').addEventListener('click', closeNewsReview);
    byId('newsReviewRefresh').addEventListener('click', loadNewsReview);
    byId('closeMediaLibrary').addEventListener('click', closeMediaLibrary);
    byId('mediaLibraryRefresh').addEventListener('click', loadMediaLibrary);
    byId('mediaLibrarySearch').addEventListener('input', renderMediaLibraryCatalog);
    byId('closeRoleCatalog').addEventListener('click', closeRoleCatalog);
    byId('closeUserManagement').addEventListener('click', closeUserManagement);
    byId('userDirectoryTraining').addEventListener('click', toggleUserDirectoryTraining);
    byId('closeSessionControl').addEventListener('click', closeSessionControl);
    byId('sessionControlAction').addEventListener('click', requestOtherSessionRevocation);
    byId('closeSupportCenter').addEventListener('click', closeSupportCenter);
    byId('supportCenterRefresh').addEventListener('click', () => void loadAdminSupportTickets());
    byId('adminSupportReplyForm').addEventListener('submit', submitAdminSupportReply);
    byId('adminSupportStatusButton').addEventListener('click', () => void changeAdminSupportStatus());
    byId('closeAnalytics').addEventListener('click', closeAnalytics);
    byId('analyticsRefresh').addEventListener('click', loadAnalytics);
    byId('userLookupForm').addEventListener('submit', loadUserManagement);
    byId('loadUserDirectory').addEventListener('click', () => void loadUserDirectory(1));
    byId('userDirectorySearch').addEventListener('input', renderUserDirectory);
    byId('userDirectoryFilter').addEventListener('change', renderUserDirectory);
    byId('userDirectoryPrevious').addEventListener('click', () => { if (userDirectoryPage > 1) void loadUserDirectory(userDirectoryPage - 1); });
    byId('userDirectoryNext').addEventListener('click', () => { if (userDirectoryHasNext) void loadUserDirectory(userDirectoryPage + 1); });
    byId('roleCatalogRefresh').addEventListener('click', loadRoleCatalog);
    byId('closeAccessCenter').addEventListener('click', closeAccessCenter);
    byId('accessCenterRefresh').addEventListener('click', loadAccessCenter);
    byId('roleAccessAction').addEventListener('change', updateRoleAccessActionFields);
    byId('roleAccessForm').addEventListener('submit', submitRoleAccessRequest);
    byId('roleAccessRequestList').addEventListener('click', handleRoleAccessAction);
    byId('closeCaseReview').addEventListener('click', closeCaseReview);
    byId('caseReviewRefresh').addEventListener('click', loadCaseReview);
    byId('closeModerationReview').addEventListener('click', closeModerationReview);
    byId('moderationReviewRefresh').addEventListener('click', loadModerationReview);
    byId('closeBackupCenter').addEventListener('click', closeBackupCenter);
    byId('caseReviewSearch').addEventListener('input', renderCaseReview);
    byId('closeCaseDraftWorkspace').addEventListener('click', closeCaseDraftWorkspace);
    byId('caseDraftForm').addEventListener('submit', saveCaseDraft);
    byId('caseDraftArchive').addEventListener('click', () => void archiveCaseDraft());
    byId('caseDraftSubmitReview').addEventListener('click', () => void submitCaseDraftForReview());
    byId('caseDraftSelect').addEventListener('change', async event => {
      const id = event.target.value;
      caseDraftSelectedId = id || null;
      try {
        renderCaseDraftRows();
        if (id) await loadCaseDraftHistory(id);
        else { caseDraftExpectedRevision = 0; byId('caseDraftArchive').hidden = true; byId('caseDraftSubmitReview').hidden = true; }
      } catch { byId('caseDraftStatus').textContent = t('caseDraftUnavailable'); }
    });
    byId('caseDraftSource').addEventListener('change', event => {
      if (caseDraftSelectedId) return;
      const item = (window.INITIAL_CASES || []).find(row => row.id === event.target.value && row.status === 'published');
      if (item && caseDraftCore) renderCaseDraftEditor(caseDraftCore.caseToDraftPayload(item));
    });
    byId('caseDraftNew').addEventListener('click', () => {
      caseDraftSelectedId = null; caseDraftExpectedRevision = 0;
      byId('caseDraftSelect').value = ''; byId('caseDraftSource').value = '';
      byId('caseDraftArchive').hidden = true; byId('caseDraftSubmitReview').hidden = true; byId('caseDraftHistoryList').replaceChildren(); byId('caseDraftComparePanel').hidden = true; byId('caseDraftReviewPanel').hidden = true;
      renderCaseDraftEditor(null);
      byId('caseDraftStatus').textContent = t('caseDraftEmpty');
    });
    byId('caseDraftImport').addEventListener('click', () => byId('caseDraftImportFile').click());
    byId('caseDraftImportFile').addEventListener('change', event => { void importCaseDraftFile(event.target.files?.[0]); });
    byId('caseDraftLocaleTabs').addEventListener('click', event => {
      const tab = event.target.closest('[data-draft-locale]');
      if (tab) setCaseDraftLocale(tab.dataset.draftLocale);
    });
    byId('caseDraftForm').addEventListener('input', updateCaseDraftPreview);
    byId('caseDraftForm').addEventListener('change', updateCaseDraftPreview);
    byId('caseDraftHistoryList').addEventListener('click', event => {
      const compare = event.target.closest('[data-compare-revision]');
      if (compare && caseDraftSelectedId) { renderCaseDraftComparison(compare.dataset.compareRevision); return; }
      const button = event.target.closest('[data-restore-revision]');
      if (button && caseDraftSelectedId) void restoreCaseDraftRevision(button.dataset.restoreRevision);
    });
    byId('caseDraftReviewQueueList').addEventListener('click', event => {
      const button = event.target.closest('[data-review-open-draft]');
      if (button) void openCaseDraftReviewQueueItem(button.dataset.reviewOpenDraft);
    });
    byId('caseDraftReviewList').addEventListener('click', event => {
      const button = event.target.closest('[data-review-decision]');
      if (button && caseDraftSelectedId) void decideCaseDraftReview(button.dataset.reviewRevision, button.dataset.reviewDecision);
      const exportButton = event.target.closest('[data-export-approved-revision]');
      if (exportButton && caseDraftSelectedId) void exportApprovedCaseDraft(exportButton.dataset.exportApprovedRevision);
      const publishButton = event.target.closest('[data-publish-approved-revision]');
      if (publishButton && caseDraftSelectedId) void publishApprovedCaseDraft(publishButton.dataset.publishApprovedRevision, false);
      const scheduleButton = event.target.closest('[data-schedule-approved-revision]');
      if (scheduleButton && caseDraftSelectedId) void publishApprovedCaseDraft(scheduleButton.dataset.scheduleApprovedRevision, true);
      const archiveButton = event.target.closest('[data-archive-approved-revision]');
      if (archiveButton && caseDraftSelectedId) void archiveApprovedCaseDraft(archiveButton.dataset.archiveApprovedRevision);
    });
    byId('caseDraftPublicationList').addEventListener('click', event => {
      const button = event.target.closest('[data-cancel-publication]');
      if (button && caseDraftSelectedId) void cancelScheduledCasePublication(button.dataset.cancelPublication);
    });
    byId('closeCaseProReview').addEventListener('click', closeCaseProReview);
    byId('closeFeatureInventory').addEventListener('click', closeFeatureInventory);
    byId('featureInventoryRefresh').addEventListener('click', loadFeatureInventory);
    byId('featureInventoryRows').addEventListener('click', event => {
      const button = event.target.closest('button[data-feature-slug]');
      if (button) void setFeatureModuleState(button);
    });
    byId('closePlatformReview').addEventListener('click', closePlatformReview);
    byId('platformReviewRefresh').addEventListener('click', loadPlatformReview);
    byId('caseProReviewRefresh').addEventListener('click', loadCaseProReview);
    byId('translationKey').addEventListener('input', updateTranslationSaveState);
    byId('translationLocale').addEventListener('change', updateTranslationSaveState);
    byId('copySecret').addEventListener('click', async () => {
      const secret = byId('manualSecret').textContent;
      try { await navigator.clipboard.writeText(secret); status('copied', false); }
      catch { status('copyError'); }
    });
    if (!window.supabase?.createClient || !window.LEGAL_CASE_CLOUD_CONFIG) { setView('loginView'); safeError('loadError'); return; }
    try {
      const config = window.LEGAL_CASE_CLOUD_CONFIG;
      client = window.supabase.createClient(config.projectUrl, config.publishableKey, {
        auth: { storageKey: config.storageKey, flowType: 'pkce', detectSessionInUrl: false }
      });
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      if (data.session) await beginAdminAccess(data.session);
      else setView('loginView');
      client.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_OUT') { resetLogin(); status('expired'); }
      });
    } catch {
      setView('loginView');
      safeError('loadError');
    }
  }

  initialize();
})();
