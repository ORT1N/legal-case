(() => {
  'use strict';

  const copy = {
    kk: {
      brand: 'Құқықтық тренажер', home: '← Басты бет', localToolsTitle: 'Құрылғыдағы деректерді басқару', accountToolsTitle: 'Қосымша аккаунт баптаулары', title: 'Бұлттық аккаунт',
      intro: 'Электрондық пошта арқылы кіріңіз. Жауаптар осы браузерде сақталады және оларды аккаунтқа тек өзіңіз көшіресіз.',
      login: 'Кіру', signup: 'Тіркелу', email: 'Электрондық пошта', password: 'Құпиясөз',
      modes: 'Аккаунтқа кіру немесе тіркелу', resend: 'Растау хатын қайта жіберу', forgotPassword: 'Құпиясөзді ұмыттыңыз ба?',
      recoveryTitle: 'Жаңа құпиясөз', recoveryIntro: 'Жаңа құпиясөзді екі рет енгізіңіз.', newPassword: 'Жаңа құпиясөз', confirmPassword: 'Жаңа құпиясөзді қайталаңыз', savePassword: 'Құпиясөзді сақтау',
      recoveryRequested: 'Егер бұл мекенжай аккаунтқа тіркелген болса, құпиясөзді қалпына келтіру сілтемесі жіберіледі. Поштаңызды тексеріңіз.', recoveryReady: 'Құпиясөзді өзгерту үшін жаңа құпиясөзді енгізіңіз.', passwordMismatch: 'Енгізілген құпиясөздер сәйкес келмейді.', passwordUpdated: 'Құпиясөз жаңартылды.',
      signedIn: 'Аккаунтқа кірдіңіз', accountUidTitle: 'Аккаунт ID · UUID', accountUidIntro: 'Бұл UID әкімшіге сіздің аккаунтыңызды табуға көмектеседі. Бұл құпиясөз емес және аккаунтқа қолжетімділік бермейді.', copyAccountUid: 'UID көшіру', accountUidCopied: 'UID көшірілді.', accountUidCopyFailed: 'Көшіру мүмкін болмады. ID-ді қолмен таңдаңыз.', trainer: 'Тренажерге өту', logout: 'Шығу', adminPanel: 'Әкімші панеліне кіру',
      loading: 'Байланыс орнатылуда…', working: 'Сұрау жіберілуде…',
      checkMail: 'Тіркелуді аяқтау үшін поштаңызды тексеріп, хаттағы растау сілтемесін ашыңыз.',
      confirmed: 'Поштаңыз расталды.', signedOut: 'Аккаунттан шықтыңыз.',
      validEmail: 'Электрондық пошта мекенжайын дұрыс енгізіңіз.',
      needPassword: 'Құпиясөзді енгізіңіз.', weak: 'Ұзынырақ әрі күрделірек құпиясөз таңдаңыз.',
      invalid: 'Пошта немесе құпиясөз қате.', unconfirmed: 'Алдымен поштаңызды растаңыз. Қажет болса, жаңа хат сұратыңыз.',
      expired: 'Растау сілтемесінің мерзімі өткен немесе ол қолданылған. Құпиясөзбен кіріңіз немесе жаңа хат сұратыңыз.',
      anotherBrowser: 'Растауды аяқтау үшін осы браузерде поштаңыз бен құпиясөзіңізді енгізіп көріңіз.',
      limited: 'Сұрау тым көп жіберілді. Сәлден кейін қайталаңыз.',
      mailDenied: 'Бұл мекенжайға хат жіберу мүмкін болмады. Жоба әкімшісіне хабарласыңыз.',
      failed: 'Сұрау орындалмады. Қайта көріңіз.', network: 'Серверге қосылу мүмкін болмады. Байланысты тексеріп, қайталаңыз.',
      unavailable: 'Авторизация жүктелмеді. Бетті жаңартыңыз.',
      syncTitle: 'Бұлттық оқу үлгерімі',
      syncIntro: 'Жауаптарды аккаунтқа тек өз таңдауыңызбен көшіріңіз.',
      syncSourceLabel: 'Осы браузердегі жауаптар',
      syncPrivacy: 'Тек кейс идентификаторы мен таңдалған жауап нөмірі беріледі. ИИН, аты-жөні және байланыс деректері көшірілмейді.',
      syncConsent: 'Жауаптарды тек осы таңдау бойынша жүктеуге не қалпына келтіруге келісемін.',
      syncAnalyze: 'Прогресті салыстыру',
      syncUpload: 'Бұлтта жоқ жауаптарды сақтау',
      syncReplace: 'Айырмашылығы бар бұлттық жауаптарды ауыстыру',
      syncRestore: 'Бұлттағы жетіспейтін жауаптарды осы браузерге қосу',
      sourceGuest: 'Қонақ прогресі',
      sourceProfile: 'Осы браузерде ашылған жергілікті профиль',
      sourceDemo: 'Осы браузердегі уақытша демо',
      syncAnalyzing: 'Салыстыру…',
      syncReport: 'Браузерде: {local}; бұлтта: {cloud}; бірдей: {matching}; айырмашылығы бар: {conflicts}; тек браузерде: {localOnly}; тек бұлтта: {cloudOnly}. Деректер әлі көшірілмеді.',
      syncSaved: 'Бұлтта болмаған {count} жауап сақталды. Бұрын болған жауаптар өзгерген жоқ.',
      syncReplaced: 'Алдын ала көрсетілген {count} бұлттық жауап ауыстырылды.',
      syncRestored: 'Браузерге {count} жауап қосылды. Онда бұрын болған жауаптар сақталды.',
      syncNoChanges: 'Синхрондау қажет емес.',
      syncConsentRequired: 'Алдымен жауаптарды көшіруге келісіміңізді белгілеңіз.',
      syncNoSource: 'Таңдалған жергілікті прогресс табылмады.',
      syncFailed: 'Синхрондау орындалмады. Қайта кіріп, интернет байланысын тексеріңіз.',
      syncSkipped: 'Қолдау көрсетілмейтін {count} жергілікті жазба есепке алынбады.',
      confirmReplace: 'Тек салыстыру кезінде көрсетілген айырмашылығы бар жауаптарды бұлттағылардың орнына жергілікті жауаптармен ауыстыру керек пе?',
      syncStale: 'Бұлттағы прогресс салыстырудан кейін өзгерді. Ештеңе ауыстырылған жоқ; қайта салыстырыңыз.',
      designSyncTitle: 'Дизайн баптауларын синхрондау',
      designSyncIntro: 'Расталған аккаунтқа кіргенде, жаңа дизайн баптаулары осы құрылғы мен аккаунт арасында синхрондалады. Тек тақырып, екпін түсі, мәтін өлшемі, контраст және анимация сақталады; жауаптар, ЖСН және байланыс деректері қосылмайды. Төмендегі батырмалармен баптауларды қолмен де сақтауға не қолдануға болады.',
      designSave: 'Осы құрылғы баптауларын аккаунтқа сақтау',
      designRestore: 'Аккаунт баптауларын осы құрылғыға қолдану',
      designAutoSaved: 'Осы құрылғыдағы жаңа дизайн баптаулары аккаунтпен синхрондалды.',
      designAutoRestored: 'Аккаунттағы дизайн баптаулары осы құрылғымен синхрондалды.',
      designSyncConflict: 'Құрылғы мен аккаунт баптаулары бір уақытта өзгерген. Төмендегі батырмалармен қай нұсқаны қолданатыныңызды таңдаңыз.',
      designSaved: 'Осы құрылғының дизайн баптаулары аккаунтқа сақталды.',
      designRestored: 'Аккаунттың дизайн баптаулары осы құрылғыда қолданылды.',
      designMissing: 'Аккаунтта әлі сақталған дизайн баптаулары жоқ.',
      designSyncFailed: 'Баптауларды синхрондау мүмкін болмады. Байланысты тексеріп, қайта кіріңіз.',
      exportTitle: 'Аккаунт деректерін жүктеу',
      exportIntro: 'Файлға расталған электрондық пошта, бұлттағы кейс жауаптары, Академиядағы оқу орны мен сынақ нәтижелері және рұқсат етілген көрініс баптаулары кіреді. ЖСН мен аты-жөні, браузердегі жергілікті жазбалар, таңдаулылар мен черновиктер кірмейді. Файл осы құрылғыға жүктеледі; оны құпия сақтаңыз.',
      exportButton: 'Бұлттағы деректерді жүктеу', exportWorking: 'Аккаунт деректері оқылып жатыр…',
      exportSuccess: 'Экспорт файлы жүктелді.', exportFailed: 'Экспорт орындалмады. Есептік жазбаға кіріп, байланысты тексеріңіз.',
      deletionRequestTitle: 'Аккаунтты жою туралы өтініш',
      deletionRequestIntro: 'Бұл сұрау аккаунтты немесе оқу деректерін жоймайды. Ол қорғалған қолдау кезегіне аккаунт ID-ін, тақырыпты және тұрақты мәтінді жібереді. ЖСН немесе қосымша жеке мәлімет жіберілмейді. Жауапты Қолдау орталығынан көресіз.',
      deletionRequestButton: 'Жою мүмкіндігін қарастыруды сұрау',
      deletionRequestConfirm: 'Аккаунтты жою мүмкіндігін қарастыру туралы өтініш жіберілсін бе? Бұл әрекет деректерді жоймайды.',
      deletionRequestWorking: 'Қолдау орталығына өтініш жіберілуде…',
      deletionRequestSuccess: 'Өтініш жіберілді. Ешбір дерек жойылған жоқ. Жауапты Қолдау орталығынан көріңіз.',
      deletionRequestFailed: 'Өтініш жіберілмеді. Аккаунтқа қайта кіріп, кейінірек көріңіз.',
      deletionSupportLink: 'Қолдау орталығындағы өтініштерімді ашу',
      deletionRequestSubject: 'Аккаунтты жою туралы өтініш',
      deletionRequestBody: 'Аккаунтымды жою мүмкіндігін қарастыруыңызды сұраймын. Жауапты қорғалған қолдау бетінде күтемін.'
    },
    ru: {
      brand: 'Правовой тренажёр', home: '← На главную', localToolsTitle: 'Данные на этом устройстве', accountToolsTitle: 'Дополнительные настройки аккаунта', title: 'Облачный аккаунт',
      intro: 'Войдите по электронной почте. Ответы хранятся в этом браузере и попадут в облако только по вашему выбору.',
      login: 'Войти', signup: 'Зарегистрироваться', email: 'Электронная почта', password: 'Пароль',
      modes: 'Вход или регистрация', resend: 'Отправить письмо подтверждения ещё раз', forgotPassword: 'Забыли пароль?',
      recoveryTitle: 'Новый пароль', recoveryIntro: 'Введите новый пароль дважды.', newPassword: 'Новый пароль', confirmPassword: 'Повторите новый пароль', savePassword: 'Сохранить пароль',
      recoveryRequested: 'Если аккаунт с таким адресом существует, мы отправим ссылку для восстановления пароля. Проверьте почту.', recoveryReady: 'Введите новый пароль, чтобы завершить восстановление.', passwordMismatch: 'Пароли не совпадают.', passwordUpdated: 'Пароль обновлён.',
      signedIn: 'Вы вошли в аккаунт', accountUidTitle: 'ID аккаунта · UUID', accountUidIntro: 'UID поможет администратору найти именно ваш аккаунт. Это не пароль и не даёт доступ к аккаунту.', copyAccountUid: 'Скопировать UID', accountUidCopied: 'UID скопирован.', accountUidCopyFailed: 'Не удалось скопировать. Выделите ID вручную.', trainer: 'Перейти в тренажёр', logout: 'Выйти', adminPanel: 'Вход в панель администратора',
      loading: 'Подключение…', working: 'Отправляем запрос…',
      checkMail: 'Для завершения регистрации проверьте почту и откройте ссылку подтверждения в письме.',
      confirmed: 'Почта подтверждена.', signedOut: 'Вы вышли из аккаунта.',
      validEmail: 'Введите корректный адрес электронной почты.',
      needPassword: 'Введите пароль.', weak: 'Выберите более длинный и сложный пароль.',
      invalid: 'Неверная почта или пароль.', unconfirmed: 'Сначала подтвердите почту. При необходимости запросите новое письмо.',
      expired: 'Ссылка истекла или уже использована. Войдите с паролем или запросите новое письмо.',
      anotherBrowser: 'Попробуйте войти в этом браузере с почтой и паролем, чтобы завершить вход после подтверждения.',
      limited: 'Слишком много запросов. Попробуйте немного позже.',
      mailDenied: 'Отправить письмо на этот адрес не удалось. Обратитесь к администратору проекта.',
      failed: 'Запрос не выполнен. Попробуйте ещё раз.', network: 'Не удалось связаться с сервером. Проверьте соединение и повторите попытку.',
      unavailable: 'Не удалось загрузить авторизацию. Обновите страницу.',
      syncTitle: 'Облачный учебный прогресс',
      syncIntro: 'Переносите ответы в аккаунт только по своему выбору.',
      syncSourceLabel: 'Ответы в этом браузере',
      syncPrivacy: 'Передаются только идентификатор кейса и номер выбранного ответа. ИИН, ФИО и контакты не копируются.',
      syncConsent: 'Согласен переносить ответы только по своему выбору.',
      syncAnalyze: 'Сравнить прогресс',
      syncUpload: 'Сохранить отсутствующие в облаке ответы',
      syncReplace: 'Заменить отличающиеся облачные ответы',
      syncRestore: 'Добавить недостающие ответы в этот браузер',
      sourceGuest: 'Прогресс гостя',
      sourceProfile: 'Открытый локальный профиль этого браузера',
      sourceDemo: 'Временное демо в этом браузере',
      syncAnalyzing: 'Сравниваем…',
      syncReport: 'В браузере: {local}; в облаке: {cloud}; совпадают: {matching}; различаются: {conflicts}; только в браузере: {localOnly}; только в облаке: {cloudOnly}. Данные ещё не перенесены.',
      syncSaved: 'Сохранено новых ответов: {count}. Ранее сохранённые в облаке ответы не менялись.',
      syncReplaced: 'Заменено ответов в облаке: {count}, после отдельного подтверждения.',
      syncRestored: 'Добавлено в браузер ответов: {count}. Уже существовавшие локальные ответы сохранены.',
      syncNoChanges: 'Синхронизация не требуется.',
      syncConsentRequired: 'Отметьте согласие перед переносом ответов.',
      syncNoSource: 'В выбранном локальном профиле нет ответов.',
      syncFailed: 'Не удалось синхронизировать ответы. Проверьте вход в аккаунт и соединение.',
      syncSkipped: 'Пропущено некорректных локальных записей: {count}.',
      confirmReplace: 'Заменить в облаке только те ответы, которые отличались при сравнении, значениями из браузера?',
      syncStale: 'Облачный прогресс изменился после сравнения. Ответы не заменены; сравните данные ещё раз.',
      designSyncTitle: 'Синхронизация оформления',
      designSyncIntro: 'После входа в подтверждённый аккаунт более новые настройки оформления синхронизируются между устройством и аккаунтом. Передаются только тема, акцент, размер текста, контраст и анимация; ответы, ИИН и контакты не включаются. Ниже настройки также можно сохранить или применить вручную.',
      designSave: 'Сохранить настройки этого устройства в аккаунте',
      designRestore: 'Применить настройки аккаунта на этом устройстве',
      designAutoSaved: 'Новые настройки оформления этого устройства синхронизированы с аккаунтом.',
      designAutoRestored: 'Настройки оформления аккаунта синхронизированы с этим устройством.',
      designSyncConflict: 'Настройки устройства и аккаунта менялись одновременно. Выберите нужную версию кнопкой ниже.',
      designSaved: 'Настройки оформления этого устройства сохранены в аккаунте.',
      designRestored: 'Настройки оформления аккаунта применены на этом устройстве.',
      designMissing: 'В аккаунте пока нет сохранённых настроек оформления.',
      designSyncFailed: 'Не удалось синхронизировать настройки. Проверьте подключение и войдите снова.',
      exportTitle: 'Скачать данные аккаунта',
      exportIntro: 'В файл войдут подтверждённая электронная почта, облачные ответы на кейсы, учебная позиция и результаты пробных экзаменов в Академии, а также разрешённые настройки оформления. ИИН и ФИО, локальные записи браузера, избранное и черновики не включаются. Файл скачивается на это устройство; храните его конфиденциально.',
      exportButton: 'Скачать облачные данные', exportWorking: 'Читаем данные аккаунта…',
      exportSuccess: 'Файл экспорта скачан.', exportFailed: 'Не удалось выполнить экспорт. Войдите в аккаунт и проверьте соединение.',
      deletionRequestTitle: 'Запрос на рассмотрение удаления аккаунта',
      deletionRequestIntro: 'Этот запрос не удаляет аккаунт или учебные данные. В защищённую очередь поддержки поступят ID аккаунта, тема и фиксированный текст. ИИН и дополнительные личные сведения не отправляются. Ответ появится в Центре поддержки.',
      deletionRequestButton: 'Запросить рассмотрение удаления',
      deletionRequestConfirm: 'Отправить запрос на рассмотрение удаления аккаунта? Это действие не удаляет данные.',
      deletionRequestWorking: 'Отправляем запрос в Центр поддержки…',
      deletionRequestSuccess: 'Запрос отправлен. Данные не удалены. Ответ можно прочитать в Центре поддержки.',
      deletionRequestFailed: 'Не удалось отправить запрос. Войдите в аккаунт и попробуйте позже.',
      deletionSupportLink: 'Открыть мои запросы в Центре поддержки',
      deletionRequestSubject: 'Запрос о рассмотрении удаления аккаунта',
      deletionRequestBody: 'Прошу рассмотреть удаление моего аккаунта. Жду ответ в защищённом разделе поддержки.'
    },
    en: {
      brand: 'Legal learning platform', home: '← Home', localToolsTitle: 'Data on this device', accountToolsTitle: 'Additional account settings', title: 'Cloud account',
      intro: 'Sign in with email. Answers stay in this browser until you explicitly sync them to your cloud account.',
      login: 'Sign in', signup: 'Create account', email: 'Email address', password: 'Password',
      modes: 'Sign in or create an account', resend: 'Resend confirmation email', forgotPassword: 'Forgot your password?',
      recoveryTitle: 'New password', recoveryIntro: 'Enter your new password twice.', newPassword: 'New password', confirmPassword: 'Confirm new password', savePassword: 'Save password',
      recoveryRequested: 'If an account exists for this address, we will send a password recovery link. Check your email.', recoveryReady: 'Enter a new password to finish recovery.', passwordMismatch: 'The passwords do not match.', passwordUpdated: 'Your password has been updated.',
      signedIn: 'You are signed in', accountUidTitle: 'Account ID · UUID', accountUidIntro: 'This UID helps an administrator find your account. It is not a password and does not grant account access.', copyAccountUid: 'Copy UID', accountUidCopied: 'UID copied.', accountUidCopyFailed: 'Could not copy it. Select the ID and copy it manually.', trainer: 'Open the case library', logout: 'Sign out', adminPanel: 'Admin panel sign-in',
      loading: 'Connecting…', working: 'Sending request…',
      checkMail: 'Check your email and open the confirmation link to finish creating your account.',
      confirmed: 'Your email is confirmed.', signedOut: 'You have signed out.',
      validEmail: 'Enter a valid email address.',
      needPassword: 'Enter your password.', weak: 'Choose a longer, stronger password.',
      invalid: 'Email or password is incorrect.', unconfirmed: 'Confirm your email first. Request a new email if needed.',
      expired: 'This link expired or was already used. Sign in with your password or request a new email.',
      anotherBrowser: 'To finish confirmation, try signing in with your email and password in this browser.',
      limited: 'Too many requests. Try again shortly.',
      mailDenied: 'We could not send email to this address. Contact the project administrator.',
      failed: 'The request failed. Please try again.', network: 'Could not reach the server. Check your connection and try again.',
      unavailable: 'Could not load authentication. Refresh the page.',
      syncTitle: 'Cloud learning progress',
      syncIntro: 'Move answers to your account only when you choose to.',
      syncSourceLabel: 'Answers in this browser',
      syncPrivacy: 'Only case IDs and selected answer numbers are transferred. IIN, names and contact details are not copied.',
      syncConsent: 'I agree to transfer answers only when I choose an action.',
      syncAnalyze: 'Compare progress',
      syncUpload: 'Save answers missing from the cloud',
      syncReplace: 'Replace differing cloud answers',
      syncRestore: 'Add missing answers to this browser',
      sourceGuest: 'Guest progress',
      sourceProfile: 'Open local profile in this browser',
      sourceDemo: 'Temporary demo in this browser',
      syncAnalyzing: 'Comparing…',
      syncReport: 'In browser: {local}; in cloud: {cloud}; matching: {matching}; different: {conflicts}; browser only: {localOnly}; cloud only: {cloudOnly}. Nothing has been transferred yet.',
      syncSaved: 'Saved {count} answers missing from the cloud. Existing cloud answers were left unchanged.',
      syncReplaced: 'Replaced {count} cloud answers after your separate confirmation.',
      syncRestored: 'Added {count} answers to this browser. Existing local answers were preserved.',
      syncNoChanges: 'No synchronization is needed.',
      syncConsentRequired: 'Check the consent box before transferring answers.',
      syncNoSource: 'No answers were found in the selected local profile.',
      syncFailed: 'Could not synchronize answers. Check your sign-in and connection.',
      syncSkipped: 'Skipped invalid local entries: {count}.',
      confirmReplace: 'Replace only the cloud answers shown as different in the comparison with answers from this browser?',
      syncStale: 'Cloud progress changed after comparison. Nothing was replaced; compare again.',
      designSyncTitle: 'Appearance settings sync',
      designSyncIntro: 'After you sign in to a confirmed account, newer appearance settings sync between this device and your account. Only theme, accent, text size, contrast and motion are stored; answers, IIN and contact details are excluded. You can also save or apply settings manually below.',
      designSave: 'Save this device’s settings to the account',
      designRestore: 'Apply account settings on this device',
      designAutoSaved: 'New appearance settings on this device were synced to the account.',
      designAutoRestored: 'Account appearance settings were synced to this device.',
      designSyncConflict: 'Device and account settings changed at the same time. Choose which version to use with a button below.',
      designSaved: 'This device’s appearance settings were saved to the account.',
      designRestored: 'The account’s appearance settings were applied on this device.',
      designMissing: 'No appearance settings have been saved to this account yet.',
      designSyncFailed: 'Could not sync settings. Check your connection and sign in again.',
      exportTitle: 'Download account data',
      exportIntro: 'The file includes your confirmed email, cloud case answers, Academy course positions and practice exam results, and allowlisted appearance preferences. It excludes IIN and names, browser-only records, bookmarks, and drafts. The file downloads to this device; keep it private.',
      exportButton: 'Download cloud data', exportWorking: 'Reading account data…',
      exportSuccess: 'The export file was downloaded.', exportFailed: 'Could not export data. Sign in and check your connection.',
      deletionRequestTitle: 'Request account deletion review',
      deletionRequestIntro: 'This request does not delete your account or learning data. It sends your account ID, a topic, and fixed text to the protected support queue. No IIN or additional personal details are sent. Replies appear in the Support Center.',
      deletionRequestButton: 'Request deletion review',
      deletionRequestConfirm: 'Send a request to review account deletion? This action does not delete any data.',
      deletionRequestWorking: 'Sending a request to the Support Center…',
      deletionRequestSuccess: 'Request sent. No data was deleted. Read the reply in the Support Center.',
      deletionRequestFailed: 'Could not send the request. Sign in again and try later.',
      deletionSupportLink: 'Open my Support Center requests',
      deletionRequestSubject: 'Account deletion review request',
      deletionRequestBody: 'Please review my request to delete my account. I will wait for a reply in the protected support area.'
    }
  };
  const el = id => document.getElementById(id);
  const redirectTo = new URL('cloud-auth.html', location.href).href;
  const callbackUrl = new URL(location.href);
  const fragment = new URLSearchParams(callbackUrl.hash.slice(1));
  const code = callbackUrl.searchParams.get('code');
  const hash = callbackUrl.searchParams.get('token_hash');
  const type = callbackUrl.searchParams.get('type');
  const linkError = callbackUrl.searchParams.get('error') || fragment.get('error');
  const hasCallback = code || hash || linkError || fragment.has('access_token');
  if (hasCallback) history.replaceState(null, '', location.pathname);

  let lang = 'kk';
  try {
    const savedLanguage = localStorage.getItem('lc_lang');
    if (savedLanguage === 'ru' || savedLanguage === 'en') lang = savedLanguage;
  } catch {}
  let mode = 'login';
  let session = null;
  let ready = false;
  let busy = true;
  let canResend = false;
  let recoveryMode = false;
  let notice = 'loading';
  let isError = false;
  let auth;
  let client;
  let syncBusy = false;
  let syncPlan = null;
  let syncMeta = null;
  let syncNotice = '';
  let syncNoticeOverride = '';
  let designPreferencesApi = null;
  let designSyncBusy = false;
  let designSyncNotice = '';
  let syncedDesignUserId = null;
  let exportBusy = false;
  let exportNotice = '';
  let deletionRequestBusy = false;
  let deletionRequestNotice = '';
  let deletionRequestSubmitted = false;
  let accountUidNotice = '';

  function render() {
    const t = copy[lang];
    document.documentElement.lang = lang;
    document.title = t.title + ' · LEGAL CASE';
    document.querySelectorAll('[data-text]').forEach(node => { node.textContent = t[node.dataset.text]; });
    document.querySelectorAll('[data-lang]').forEach(button => {
      const selected = button.dataset.lang === lang;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    el('modes').setAttribute('aria-label', t.modes);
    document.querySelectorAll('[data-mode]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
      button.disabled = busy;
    });
    el('guest').hidden = !ready || !!session || recoveryMode;
    el('account').hidden = !ready || !session || recoveryMode;
    el('passwordRecovery').hidden = !ready || !recoveryMode;
    el('account-email').textContent = session?.user?.email || '';
    const hasAccountUid = !!session?.user?.id && session.user.is_anonymous !== true;
    el('accountUidPanel').hidden = !ready || !hasAccountUid || recoveryMode;
    el('accountUidValue').textContent = hasAccountUid ? session.user.id : '';
    el('copyAccountUid').disabled = busy || !hasAccountUid;
    el('accountUidStatus').textContent = copy[lang][accountUidNotice] || '';
    const canSyncDesign = !!session?.user?.email_confirmed_at && session.user.is_anonymous !== true;
    const canRequestDeletionReview = !!session?.user?.id && session.user.is_anonymous !== true;
    el('designSync').hidden = !ready || !canSyncDesign;
    for (const id of ['designSave', 'designRestore']) el(id).disabled = designSyncBusy || busy || !canSyncDesign;
    el('designSyncStatus').textContent = copy[lang][designSyncNotice] || '';
    el('accountDataExport').hidden = !ready || !canSyncDesign;
    el('exportAccountData').disabled = exportBusy || busy || !canSyncDesign;
    el('exportStatus').textContent = t[exportNotice] || '';
    el('accountDeletionRequest').hidden = !ready || !canRequestDeletionReview;
    el('requestAccountDeletion').disabled = deletionRequestBusy || busy || !canRequestDeletionReview || deletionRequestSubmitted;
    el('accountDeletionStatus').textContent = t[deletionRequestNotice] || '';
    el('supportAccountDeletionLink').hidden = !deletionRequestSubmitted;
    el('supportAccountDeletionLink').href = `support.html?lang=${encodeURIComponent(lang)}`;
    el('password').autocomplete = mode === 'login' ? 'current-password' : 'new-password';
    el('submit').textContent = t[mode];
    el('resend').hidden = !canResend;
    el('forgotPassword').hidden = mode !== 'login';
    for (const id of ['email', 'password', 'submit', 'resend', 'forgotPassword', 'newPassword', 'confirmPassword', 'saveNewPassword']) el(id).disabled = busy;
    el('logout').disabled = busy || deletionRequestBusy;
    el('status').textContent = t[notice] || '';
    el('status').dataset.error = String(isError);
    renderSync(t);
  }

  const readStoredObject = (storage, key) => {
    try {
      const value = JSON.parse(storage.getItem(key) || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  };

  function currentLocalProfile() {
    try {
      const user = JSON.parse(localStorage.getItem('lc_current_user_v2_competition5') || 'null');
      return user && typeof user.iin === 'string' && user.iin.length > 0 ? user.iin : null;
    } catch { return null; }
  }

  function sourceOptions(t) {
    const choices = [{ value: 'guest', label: t.sourceGuest }];
    if (currentLocalProfile()) choices.push({ value: 'profile', label: t.sourceProfile });
    try {
      if (sessionStorage.getItem('lc_demo5')) choices.push({ value: 'demo', label: t.sourceDemo });
    } catch {}
    return choices;
  }

  function localSourceSnapshot(source) {
    if (source === 'profile') {
      const iin = currentLocalProfile();
      if (!iin) return null;
      const profiles = readStoredObject(localStorage, 'lc_user_progress_map_v3_competition5');
      return { progress: profiles[iin] || {}, localIdentity: iin };
    }
    if (source === 'demo') {
      try { return { progress: readStoredObject(sessionStorage, 'lc_demo_progress5'), localIdentity: 'demo' }; }
      catch { return null; }
    }
    return { progress: readStoredObject(localStorage, 'lc_guest_progress_v4_competition5'), localIdentity: 'guest' };
  }

  function formatSyncText(template, values = {}) {
    return template.replace(/\{([A-Za-z]+)\}/g, (_, key) => String(values[key] ?? '0'));
  }

  function renderSync(t) {
    const section = el('progressSync');
    if (!section) return;
    section.hidden = !ready || !session;
    const selector = el('syncSource');
    const choices = sourceOptions(t);
    const previous = selector.value;
    selector.replaceChildren(...choices.map(({ value, label }) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      return option;
    }));
    selector.value = choices.some(({ value }) => value === previous) ? previous : 'guest';

    const local = syncMeta && syncMeta.source === selector.value ? localSourceSnapshot(selector.value) : null;
    const samePlan = syncPlan && syncMeta && syncMeta.source === selector.value &&
      syncMeta.localIdentity === local?.localIdentity &&
      syncMeta.userId === session?.user?.id;
    const consent = el('syncConsent').checked;
    el('syncAnalyze').disabled = !ready || !session || syncBusy;
    el('syncUpload').disabled = !samePlan || syncBusy || !consent || syncPlan.localOnly.length === 0;
    el('syncReplace').disabled = !samePlan || syncBusy || !consent || syncPlan.conflicts.length === 0;
    el('syncRestore').disabled = !samePlan || syncBusy || !consent || syncPlan.cloudRows.length === 0;
    const summary = el('syncSummary');
    if (syncNoticeOverride) summary.textContent = syncNoticeOverride;
    else if (syncNotice) summary.textContent = t[syncNotice] || '';
    else if (samePlan) {
      summary.textContent = formatSyncText(t.syncReport, {
        local: syncPlan.localRows.length, cloud: syncPlan.cloudRows.length,
        matching: syncPlan.matching.length, conflicts: syncPlan.conflicts.length,
        localOnly: syncPlan.localOnly.length, cloudOnly: syncPlan.cloudOnly.length
      });
      if (syncPlan.skipped) summary.textContent += ' ' + formatSyncText(t.syncSkipped, { count: syncPlan.skipped });
    } else summary.textContent = '';
  }

  function clearSyncPlan() {
    syncPlan = null;
    syncMeta = null;
    syncNotice = '';
    syncNoticeOverride = '';
    render();
  }

  async function verifiedSyncUser() {
    const result = await auth.getUser();
    if (result.error || !result.data?.user?.id || !result.data.user.email_confirmed_at || result.data.user.is_anonymous) {
      throw new Error('A confirmed account session is required');
    }
    return result.data.user;
  }

  async function verifiedDeletionRequester() {
    const result = await auth.getUser();
    const user = result.data?.user;
    if (result.error || !user?.id || user.is_anonymous === true || session?.user?.id !== user.id) {
      throw new Error('A signed-in account session is required');
    }
    return user;
  }

  async function loadCloudProgress(userId) {
    const result = await client.from('v1_case_progress')
      .select('case_id,selected_option').eq('user_id', userId).limit(500);
    if (result.error) throw result.error;
    return Array.isArray(result.data) ? result.data : [];
  }

  function canonicalCloudRows(rows) {
    return JSON.stringify(rows.map(({ case_id, selected_option }) => ({ case_id, selected_option }))
      .sort((left, right) => left.case_id.localeCompare(right.case_id)));
  }

  async function analyzeProgress() {
    if (!ready || !session || syncBusy) return;
    const source = el('syncSource').value;
    const local = localSourceSnapshot(source);
    if (!local) { syncNotice = 'syncNoSource'; syncNoticeOverride = ''; render(); return; }
    syncBusy = true;
    syncPlan = null;
    syncMeta = null;
    syncNoticeOverride = '';
    syncNotice = 'syncAnalyzing';
    render();
    try {
      const user = await verifiedSyncUser();
      const converted = window.LEGAL_CASE_PROGRESS_SYNC.toRows(local.progress);
      const cloudRows = await loadCloudProgress(user.id);
      syncPlan = window.LEGAL_CASE_PROGRESS_SYNC.plan(converted.rows, cloudRows);
      syncPlan.cloudRows = cloudRows;
      syncPlan.skipped = converted.skipped;
      syncMeta = { userId: user.id, source, localIdentity: local.localIdentity };
      syncNotice = '';
    } catch {
      syncPlan = null;
      syncMeta = null;
      syncNotice = 'syncFailed';
    } finally {
      syncBusy = false;
      render();
    }
  }

  function saveLocalSource(source, progress) {
    const current = localSourceSnapshot(source);
    if (!current) return false;
    const merged = window.LEGAL_CASE_PROGRESS_SYNC.mergeLocal(current.progress,
      window.LEGAL_CASE_PROGRESS_SYNC.toRows(progress).rows);
    if (source === 'profile') {
      if (current.localIdentity !== currentLocalProfile()) return false;
      const profiles = readStoredObject(localStorage, 'lc_user_progress_map_v3_competition5');
      profiles[current.localIdentity] = merged.progress;
      localStorage.setItem('lc_user_progress_map_v3_competition5', JSON.stringify(profiles));
    } else if (source === 'demo') {
      sessionStorage.setItem('lc_demo_progress5', JSON.stringify(merged.progress));
    } else {
      localStorage.setItem('lc_guest_progress_v4_competition5', JSON.stringify(merged.progress));
    }
    return merged;
  }

  async function saveCloudRows(rows, userId, ignoreDuplicates) {
    for (let index = 0; index < rows.length; index += 100) {
      const payload = rows.slice(index, index + 100).map((row) => ({
        user_id: userId, case_id: row.case_id, selected_option: row.selected_option,
        updated_at: new Date().toISOString()
      }));
      const result = await client.from('v1_case_progress').upsert(payload, {
        onConflict: 'user_id,case_id', ignoreDuplicates
      });
      if (result.error) throw result.error;
    }
  }

  async function transferProgress(action) {
    if (!syncPlan || !syncMeta || syncBusy) return;
    if (!el('syncConsent').checked) { syncNotice = 'syncConsentRequired'; syncNoticeOverride = ''; render(); return; }
    if (action === 'replace' && !window.confirm(copy[lang].confirmReplace)) return;
    syncBusy = true;
    syncNotice = 'syncAnalyzing';
    syncNoticeOverride = '';
    render();
    try {
      const user = await verifiedSyncUser();
      const source = localSourceSnapshot(syncMeta.source);
      const currentRows = source ? window.LEGAL_CASE_PROGRESS_SYNC.toRows(source.progress).rows : [];
      if (user.id !== syncMeta.userId || !source || source.localIdentity !== syncMeta.localIdentity ||
          JSON.stringify(currentRows) !== JSON.stringify(syncPlan.localRows)) {
        syncPlan = null;
        syncMeta = null;
        throw new Error('The account or local progress changed after comparison');
      }
      if (action === 'upload') {
        if (!syncPlan.localOnly.length) { syncNoticeOverride = copy[lang].syncNoChanges; return; }
        await saveCloudRows(syncPlan.localOnly, user.id, true);
        const cloudAfter = await loadCloudProgress(user.id);
        const saved = syncPlan.localOnly.filter((row) =>
          cloudAfter.some((cloud) => cloud.case_id === row.case_id && cloud.selected_option === row.selected_option)).length;
        syncNoticeOverride = saved ? formatSyncText(copy[lang].syncSaved, { count: saved }) : copy[lang].syncNoChanges;
      } else if (action === 'replace') {
        if (!syncPlan.conflicts.length) { syncNoticeOverride = copy[lang].syncNoChanges; return; }
        const currentCloudRows = await loadCloudProgress(user.id);
        if (canonicalCloudRows(currentCloudRows) !== canonicalCloudRows(syncPlan.cloudRows)) {
          syncPlan = null;
          syncMeta = null;
          syncNotice = 'syncStale';
          return;
        }
        await saveCloudRows(syncPlan.conflicts, user.id, false);
        const cloudAfter = await loadCloudProgress(user.id);
        const replaced = syncPlan.conflicts.filter((row) =>
          cloudAfter.some((cloud) => cloud.case_id === row.case_id && cloud.selected_option === row.selected_option)).length;
        syncNoticeOverride = formatSyncText(copy[lang].syncReplaced, { count: replaced });
      } else {
        const result = saveLocalSource(syncMeta.source, Object.fromEntries(
          syncPlan.cloudRows.map((row) => [row.case_id, row.selected_option])
        ));
        if (!result) throw new Error('The selected local profile is no longer available');
        syncNoticeOverride = formatSyncText(copy[lang].syncRestored, { count: result.restored });
      }
      syncPlan = null;
      syncMeta = null;
      syncNotice = '';
    } catch {
      syncPlan = null;
      syncMeta = null;
      syncNotice = 'syncFailed';
      syncNoticeOverride = '';
    } finally {
      syncBusy = false;
      render();
    }
  }

  async function syncDesignPreferences(direction) {
    if (!ready || !session?.user?.email_confirmed_at || session.user.is_anonymous === true || designSyncBusy) return;
    designSyncBusy = true;
    designSyncNotice = '';
    render();
    try {
      if (!designPreferencesApi) designPreferencesApi = await import('./design-preferences.mjs');
      if (direction === 'save') {
        const preferences = { ...designPreferencesApi.readDesignPreferences(localStorage), updatedAt: Date.now() };
        const { data, error } = await auth.updateUser({ data: { lc_design_preferences: preferences } });
        if (error) throw error;
        if (data.user && session) session = { ...session, user: data.user };
        designSyncNotice = 'designSaved';
      } else {
        const { data, error } = await auth.getUser();
        if (error) throw error;
        const preferences = designPreferencesApi.applyDesignPreferences(
          localStorage,
          data.user?.user_metadata?.lc_design_preferences
        );
        if (!preferences) {
          designSyncNotice = 'designMissing';
          return;
        }
        window.dispatchEvent(new Event('lc-design-preferences-updated'));
        designSyncNotice = 'designRestored';
      }
    } catch {
      designSyncNotice = 'designSyncFailed';
    } finally {
      designSyncBusy = false;
      render();
    }
  }

  async function syncDesignPreferencesAfterSignIn() {
    const userId = session?.user?.id;
    if (!ready || !session?.user?.email_confirmed_at || session.user.is_anonymous === true ||
        !userId || syncedDesignUserId === userId || designSyncBusy) return;
    syncedDesignUserId = userId;
    designSyncBusy = true;
    designSyncNotice = '';
    render();
    try {
      if (!designPreferencesApi) designPreferencesApi = await import('./design-preferences.mjs');
      const { data, error } = await auth.getUser();
      if (error || data.user?.id !== userId) throw error || new Error('Account changed during settings sync');
      const localPreferences = designPreferencesApi.readDesignPreferences(localStorage);
      const remotePreferences = data.user.user_metadata?.lc_design_preferences;
      const resolution = designPreferencesApi.resolveDesignPreferences(
        localPreferences,
        remotePreferences,
        designPreferencesApi.hasSavedDesignPreferences(localStorage)
      );
      if (!resolution) return;
      if (resolution.direction === 'conflict') {
        designSyncNotice = 'designSyncConflict';
        return;
      }
      if (resolution.direction === 'save') {
        const preferences = { ...resolution.preferences, updatedAt: Date.now() };
        const result = await auth.updateUser({ data: { lc_design_preferences: preferences } });
        if (result.error) throw result.error;
        if (result.data.user && session) session = { ...session, user: result.data.user };
        designSyncNotice = 'designAutoSaved';
      } else {
        designPreferencesApi.applyDesignPreferences(localStorage, resolution.preferences);
        window.dispatchEvent(new Event('lc-design-preferences-updated'));
        designSyncNotice = 'designAutoRestored';
      }
    } catch {
      designSyncNotice = 'designSyncFailed';
    } finally {
      designSyncBusy = false;
      render();
    }
  }

  function message(key, error = false) {
    notice = key;
    isError = error;
    render();
  }

  function errorKey(error) {
    const keys = {
      invalid_credentials: 'invalid', email_not_confirmed: 'unconfirmed', weak_password: 'weak',
      email_address_invalid: 'validEmail', email_address_not_authorized: 'mailDenied',
      otp_expired: 'expired', flow_state_expired: 'expired', flow_state_not_found: 'expired',
      bad_code_verifier: 'anotherBrowser', pkce_code_verifier_not_found: 'anotherBrowser',
      over_email_send_rate_limit: 'limited', over_request_rate_limit: 'limited'
    };
    if (error.status === 429) return 'limited';
    if (error.name === 'AuthRetryableFetchError' || error.name === 'TypeError') return 'network';
    return keys[error.code] || 'failed';
  }

  async function perform(action) {
    if (!ready || busy) return;
    busy = true;
    message('working');
    try {
      await action();
    } catch (error) {
      const key = errorKey(error);
      if (key === 'unconfirmed' || key === 'expired') canResend = true;
      message(key, true);
    } finally {
      busy = false;
      render();
    }
  }

  function emailValue() {
    const field = el('email');
    if (!field.validity.valid) {
      message('validEmail', true);
      field.focus();
      return null;
    }
    return field.value.trim();
  }

  document.querySelectorAll('[data-lang]').forEach(button => {
    button.onclick = () => {
      lang = button.dataset.lang;
      try { localStorage.setItem('lc_lang', lang); } catch {}
      render();
    };
  });
  document.querySelectorAll('[data-mode]').forEach(button => {
    button.onclick = () => {
      mode = button.dataset.mode;
      el('password').value = '';
      canResend = false;
      message('');
    };
  });
  el('credentials').onsubmit = event => {
    event.preventDefault();
    const email = emailValue();
    if (!email) return;
    const password = el('password').value;
    if (!password) {
      message('needPassword', true);
      el('password').focus();
      return;
    }
    perform(async () => {
      const result = mode === 'signup'
        ? await auth.signUp({ email, password, options: { emailRedirectTo: redirectTo } })
        : await auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      session = result.data.session;
      el('password').value = '';
      canResend = !session && mode === 'signup';
      if (canResend) mode = 'login';
      message(canResend ? 'checkMail' : '');
    });
  };
  el('resend').onclick = () => {
    const email = emailValue();
    if (!email) return;
    perform(async () => {
      const { error } = await auth.resend({ type: 'signup', email, options: { emailRedirectTo: redirectTo } });
      if (error) throw error;
      message('checkMail');
    });
  };
  el('forgotPassword').onclick = () => {
    if (mode !== 'login') return;
    const email = emailValue();
    if (!email) return;
    perform(async () => {
      const { error } = await auth.resetPasswordForEmail(email, { redirectTo });
      if (error) throw error;
      message('recoveryRequested');
    });
  };
  el('passwordRecoveryForm').onsubmit = event => {
    event.preventDefault();
    if (!ready || !recoveryMode || !session) return;
    const password = el('newPassword').value;
    const confirmation = el('confirmPassword').value;
    if (!password || !confirmation) {
      message('needPassword', true);
      (!password ? el('newPassword') : el('confirmPassword')).focus();
      return;
    }
    if (password !== confirmation) {
      message('passwordMismatch', true);
      el('confirmPassword').focus();
      return;
    }
    perform(async () => {
      const { error } = await auth.updateUser({ password });
      if (error) throw error;
      el('passwordRecoveryForm').reset();
      recoveryMode = false;
      message('passwordUpdated');
    });
  };
  el('logout').onclick = () => perform(async () => {
    const { error } = await auth.signOut({ scope: 'local' });
    if (error) throw error;
    session = null;
    el('credentials').reset();
    recoveryMode = false;
    canResend = false;
    mode = 'login';
    message('signedOut');
  });
  el('syncAnalyze').onclick = analyzeProgress;
  el('syncSource').onchange = () => {
    el('syncConsent').checked = false;
    clearSyncPlan();
  };
  el('syncConsent').onchange = () => {
    if (el('syncConsent').checked && syncNotice === 'syncConsentRequired') syncNotice = '';
    render();
  };
  el('syncUpload').onclick = () => transferProgress('upload');
  el('syncReplace').onclick = () => transferProgress('replace');
  el('syncRestore').onclick = () => transferProgress('restore');
  el('designSave').onclick = () => syncDesignPreferences('save');
  el('designRestore').onclick = () => syncDesignPreferences('restore');

  async function exportAccountData() {
    if (exportBusy) return;
    exportBusy = true;
    exportNotice = 'exportWorking';
    render();
    try {
      const user = await verifiedSyncUser();
      const exporter = await import('./account-data-export.mjs');
      const learning = await exporter.readCloudLearningData(client, user.id);
      const latestUser = await verifiedSyncUser();
      if (latestUser.id !== user.id) throw new Error('Account changed during export');
      if (!designPreferencesApi) designPreferencesApi = await import('./design-preferences.mjs');
      const appearancePreferences = designPreferencesApi.sanitizeDesignPreferences(
        latestUser.user_metadata?.lc_design_preferences
      );
      const file = exporter.buildCloudAccountExport({ user: latestUser, ...learning, appearancePreferences });
      const blob = new Blob([JSON.stringify(file, null, 2)], { type: 'application/json;charset=utf-8' });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = `legal-case-account-export-${new Date().toISOString().slice(0, 10)}.json`;
      anchor.hidden = true;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      exportNotice = 'exportSuccess';
    } catch {
      exportNotice = 'exportFailed';
    } finally {
      exportBusy = false;
      render();
    }
  }
  el('exportAccountData').onclick = exportAccountData;

  el('copyAccountUid').onclick = async () => {
    const accountId = session?.user?.id;
    if (!accountId || session.user.is_anonymous === true || busy) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard_unavailable');
      await navigator.clipboard.writeText(accountId);
      accountUidNotice = 'accountUidCopied';
    } catch {
      accountUidNotice = 'accountUidCopyFailed';
    }
    render();
  };

  async function requestAccountDeletionReview() {
    if (deletionRequestBusy || deletionRequestSubmitted || !window.confirm(copy[lang].deletionRequestConfirm)) return;
    deletionRequestBusy = true;
    deletionRequestNotice = 'deletionRequestWorking';
    render();
    try {
      const user = await verifiedDeletionRequester();
      const { data, error } = await client.rpc('lc_support_ticket_create', {
        p_locale: lang,
        p_category: 'account',
        p_subject: copy[lang].deletionRequestSubject,
        p_body: copy[lang].deletionRequestBody
      });
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : data;
      if (!row?.ticket_id) throw new Error('request_not_created');
      const latestUser = await verifiedDeletionRequester();
      if (latestUser.id !== user.id) throw new Error('account_changed');
      deletionRequestSubmitted = true;
      deletionRequestNotice = 'deletionRequestSuccess';
    } catch {
      deletionRequestNotice = 'deletionRequestFailed';
    } finally {
      deletionRequestBusy = false;
      render();
    }
  }
  el('requestAccountDeletion').onclick = requestAccountDeletionReview;

  async function init() {
    render();
    try {
      const config = window.LEGAL_CASE_CLOUD_CONFIG;
      if (!config) throw new Error('Cloud configuration is unavailable');
      client = window.supabase.createClient(
        config.projectUrl,
        config.publishableKey,
        { auth: { storageKey: config.storageKey, flowType: 'pkce', detectSessionInUrl: false } }
      );
      auth = client.auth;
      const initial = await auth.getSession();
      if (initial.error) throw initial.error;
      session = initial.data.session;
      ready = true;
      notice = '';
      auth.onAuthStateChange((event, nextSession) => {
        if (session?.user?.id !== nextSession?.user?.id) {
          accountUidNotice = '';
          syncedDesignUserId = null;
          exportNotice = '';
          deletionRequestNotice = '';
          deletionRequestSubmitted = false;
          designSyncNotice = '';
          syncPlan = null;
          syncMeta = null;
          syncNotice = '';
          syncNoticeOverride = '';
          el('syncConsent').checked = false;
        }
        session = nextSession;
        if (event === 'PASSWORD_RECOVERY') {
          recoveryMode = true;
          notice = 'recoveryReady';
          isError = false;
        }
        if (event === 'SIGNED_OUT') {
          el('credentials').reset();
          canResend = false;
          mode = 'login';
          recoveryMode = false;
          notice = 'signedOut';
          isError = false;
        }
        render();
        if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') void syncDesignPreferencesAfterSignIn();
      });
      const callbackType = type === 'recovery' ? 'recovery' : type === 'signup' ? 'signup' : null;
      if (linkError || (hasCallback && !code && !(hash && callbackType))) {
        canResend = callbackType !== 'recovery';
        message('expired', true);
      } else if (code || hash) {
        const result = code
          ? await auth.exchangeCodeForSession(code)
          : await auth.verifyOtp({ token_hash: hash, type: callbackType });
        if (result.error) {
          const key = errorKey(result.error);
          canResend = callbackType !== 'recovery';
          message(key === 'failed' ? 'anotherBrowser' : key, true);
        } else {
          session = result.data.session;
          recoveryMode = recoveryMode || callbackType === 'recovery';
          message(recoveryMode ? 'recoveryReady' : 'confirmed');
        }
      }
    } catch {
      message('unavailable', true);
    } finally {
      busy = false;
      render();
      void syncDesignPreferencesAfterSignIn();
    }
  }

  init();
})();
