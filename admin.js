(() => {
  'use strict';

  const copy = {
    kk: {
      admin:'Әкімші панелі',home:'Басты бет',language:'Тіл',loginTitle:'Әкімшілік панельге кіру',loginIntro:'LEGAL CASE расталған аккаунтын пайдаланыңыз. Панельге кіру үшін аутентификатор қолданбасы қажет.',email:'Электрондық пошта',password:'Құпиясөз',login:'Кіру',securityNote:'Құпиясөз тек Supabase Auth жүйесіне жіберіледі және бұл бетте сақталмайды.',mfaTitle:'Кіруді растаңыз',mfaIntro:'Аутентификатор қолданбасындағы бір реттік кодты енгізіңіз.',enrollNotice:'OWNER рөлі үшін көп факторлы аутентификация қажет. LEGAL CASE жүйесін аутентификаторға қосып, кодпен растаңыз.',manualKey:'Қолмен орнату кілті',copyKey:'Кілтті көшіру',otpLabel:'Қолданбадағы код',verify:'Растау',cancel:'Шығу',deniedTitle:'Әкімші құқықтары белсенді емес',deniedIntro:'Аккаунтқа кірдіңіз, бірақ белсенді әкімші модульдері табылмады.',logout:'Шығу',loading:'Қорғалған сессия тексерілуде…',dashboardTitle:'Басқару орталығы',dashboardIntro:'Ағымдағы көп факторлы сессия мен құқықтар серверде тексерілді.',signedInAs:'Кірген аккаунт',secureSession:'Қорғалған сессия',mfaVerified:'MFA расталды',activeModules:'Белсенді модульдер',modulesTitle:'Әкімшілік модульдер',modulesIntro:'Тізім Supabase жүйесінен сессия мен өкілеттіктер тексерілгеннен кейін алынды.',refresh:'Тізімді жаңарту',moduleRoadmap:'Бұл панель қолданыстағы құқықтарды көрсетеді. Жеке модульдердің жұмыс құралдары кезең-кезеңімен қосылады; модуль карточкасы деректерді өзгертпейді.',privatePanel:'Жабық әкімшілік аймақ',groupOverview:'Шолу',groupUsers:'Пайдаланушылар және қолжетімділік',groupEducation:'Білім және тәжірибе',groupLegal:'Құқықтық сервистер',groupContent:'Контент және дизайн',groupCommunication:'Байланыс',groupSecurity:'Қауіпсіздік',groupAnalytics:'Аналитика',groupInfra:'Инфрақұрылым',loadError:'Әкімші құқықтарын тексеру мүмкін болмады. Қосылымды тексеріп, қайта көріңіз.',noModules:'Бұл аккаунтта жарамды әкімші құқықтары жоқ.',authError:'Кіру сәтсіз аяқталды. Электрондық пошта мен құпиясөзді тексеріңіз.',mfaError:'Кодты растау мүмкін болмады. Жаңа кодты енгізіңіз.',enrollError:'Аутентификаторды орнату мүмкін болмады. Қайта жүктеп көріңіз.',copied:'Кілт көшірілді.',copyError:'Көшіру мүмкін болмады. Кілтті қолмен таңдаңыз.',signedOut:'Аккаунттан шықтыңыз.',expired:'Сессия аяқталды. Қайта кіріңіз.'
    },
    ru: {
      admin:'Администрирование',home:'На главную',language:'Язык',loginTitle:'Вход в административную панель',loginIntro:'Используйте подтверждённый аккаунт LEGAL CASE. Для входа потребуется приложение-аутентификатор.',email:'Электронная почта',password:'Пароль',login:'Войти',securityNote:'Пароль отправляется только в Supabase Auth и не сохраняется этой страницей.',mfaTitle:'Подтвердите вход',mfaIntro:'Введите одноразовый код из приложения-аутентификатора.',enrollNotice:'Для доступа OWNER требуется многофакторная авторизация. Добавьте LEGAL CASE в приложение-аутентификатор и подтвердите код.',manualKey:'Ключ для ручной настройки',copyKey:'Скопировать ключ',otpLabel:'Код из приложения',verify:'Подтвердить',cancel:'Выйти',deniedTitle:'Нет активных прав администратора',deniedIntro:'Аккаунт авторизован, но активные административные модули не найдены.',logout:'Выйти',loading:'Проверяем защищённую сессию…',dashboardTitle:'Центр управления',dashboardIntro:'Текущая многофакторная сессия и права проверены сервером.',signedInAs:'Вы вошли как',secureSession:'Защищённая сессия',mfaVerified:'MFA подтверждена',activeModules:'Активные модули',modulesTitle:'Административные модули',modulesIntro:'Список получен из Supabase после проверки сессии и полномочий.',refresh:'Обновить список',moduleRoadmap:'Эта панель показывает действующие права. Рабочие инструменты отдельных модулей подключаются поэтапно; карточка модуля сама по себе не меняет данные.',privatePanel:'Закрытая административная зона',groupOverview:'Обзор',groupUsers:'Пользователи и доступ',groupEducation:'Образование и практика',groupLegal:'Правовые сервисы',groupContent:'Контент и оформление',groupCommunication:'Коммуникации',groupSecurity:'Безопасность',groupAnalytics:'Аналитика',groupInfra:'Инфраструктура',loadError:'Не удалось проверить права администратора. Проверьте соединение и повторите попытку.',noModules:'У этого аккаунта нет действующих прав администратора.',authError:'Не удалось войти. Проверьте почту и пароль.',mfaError:'Не удалось подтвердить код. Введите новый код.',enrollError:'Не удалось настроить приложение-аутентификатор. Обновите страницу и попробуйте снова.',copied:'Ключ скопирован.',copyError:'Не удалось скопировать. Выделите ключ вручную.',signedOut:'Вы вышли из аккаунта.',expired:'Сессия завершена. Войдите снова.'
    },
    en: {
      admin:'Administration',home:'Home',language:'Language',loginTitle:'Sign in to the admin panel',loginIntro:'Use your confirmed LEGAL CASE account. An authenticator app is required for access.',email:'Email address',password:'Password',login:'Sign in',securityNote:'Your password is sent only to Supabase Auth and is not stored by this page.',mfaTitle:'Verify your sign-in',mfaIntro:'Enter the one-time code from your authenticator app.',enrollNotice:'OWNER access requires multi-factor authentication. Add LEGAL CASE to an authenticator app, then verify the code.',manualKey:'Manual setup key',copyKey:'Copy key',otpLabel:'Authenticator code',verify:'Verify',cancel:'Sign out',deniedTitle:'No active admin permissions',deniedIntro:'You are signed in, but no active admin modules were found for this account.',logout:'Sign out',loading:'Checking your secure session…',dashboardTitle:'Control center',dashboardIntro:'The server verified your current multi-factor session and permissions.',signedInAs:'Signed in as',secureSession:'Secure session',mfaVerified:'MFA verified',activeModules:'Active modules',modulesTitle:'Admin modules',modulesIntro:'This list came from Supabase after session and permission checks.',refresh:'Refresh modules',moduleRoadmap:'This panel shows current permissions. Working tools for each module are being connected in stages; module cards do not change data.',privatePanel:'Restricted administration area',groupOverview:'Overview',groupUsers:'Users and access',groupEducation:'Education and practice',groupLegal:'Legal services',groupContent:'Content and design',groupCommunication:'Communications',groupSecurity:'Security',groupAnalytics:'Analytics',groupInfra:'Infrastructure',loadError:'Could not verify admin permissions. Check your connection and try again.',noModules:'This account has no active admin permissions.',authError:'Sign-in failed. Check your email and password.',mfaError:'Could not verify the code. Enter a fresh code.',enrollError:'Could not set up the authenticator app. Refresh the page and try again.',copied:'Key copied.',copyError:'Could not copy the key. Select it manually.',signedOut:'You have signed out.',expired:'Your session ended. Sign in again.'
    }
  };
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
  const statusCopy = {
    kk: { pendingFactor: 'Алдыңғы MFA баптауы аяқталмаған. Қауіпсіздік үшін оны осы беттен қалпына келтіру мүмкін емес. Supabase Auth ішінде расталмаған факторды өшіріп, қайта кіріңіз.' },
    ru: { pendingFactor: 'Предыдущая настройка MFA не завершена. В целях безопасности сбросить её здесь нельзя. Удалите неподтверждённый фактор в Supabase Auth и войдите снова.' },
    en: { pendingFactor: 'A previous MFA setup was not completed. For security, it cannot be reset here. Remove the unverified factor in Supabase Auth, then sign in again.' }
  };
  const byId = id => document.getElementById(id);
  const views = ['loginView','mfaView','deniedView','loadingView','dashboardView'];
  let lang = 'ru';
  let client;
  let factorId = '';
  let busy = false;
  let userEmail = '';
  let activeStatus = '';
  let activeStatusError = true;

  try { const saved = localStorage.getItem('lc_lang'); if (saved === 'kk' || saved === 'ru' || saved === 'en') lang = saved; } catch {}

  function t(key) { return statusCopy[lang]?.[key] || copy[lang][key] || copy.ru[key] || key; }
  function setView(id) {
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
    document.querySelectorAll('[data-lang]').forEach(button => {
      const active = button.dataset.lang === lang;
      button.setAttribute('aria-pressed', String(active));
    });
    if (activeStatus) {
      byId('status').textContent = t(activeStatus);
      byId('status').dataset.error = String(activeStatusError);
    }
  }
  function setBusy(value) {
    busy = value;
    for (const id of ['loginButton','mfaButton','mfaCancel','logout','deniedLogout','refreshModules','copySecret']) {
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
    clearEnrollmentMaterial();
    byId('loginForm').reset();
    byId('mfaForm').reset();
    byId('mfaForm').hidden = false;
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
    const remaining = new Map(modules.map(module => [module.slug, module]));
    for (const [groupKey, slugs] of groups) {
      const items = slugs.map(slug => remaining.get(slug)).filter(Boolean);
      for (const item of items) remaining.delete(item.slug);
      if (!items.length) continue;
      const section = document.createElement('section');
      section.className = 'module-group';
      const heading = document.createElement('h3');
      heading.textContent = t(groupKey);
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
      heading.textContent = t('groupInfra');
      const grid = document.createElement('div');
      grid.className = 'module-grid';
      for (const module of remaining.values()) grid.append(createModuleCard(module));
      section.append(heading, grid);
      root.append(section);
    }
  }
  function createModuleCard(module) {
    const card = document.createElement('article');
    card.className = 'module-card';
    card.setAttribute('role','listitem');
    const mark = document.createElement('span');
    mark.className = 'module-mark';
    mark.setAttribute('aria-hidden','true');
    mark.textContent = '✓';
    const title = document.createElement('strong');
    title.textContent = String(module.title || module.slug || '');
    card.append(mark, title);
    return card;
  }

  async function beginAdminAccess(session) {
    status('');
    userEmail = session?.user?.email || '';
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
      byId('mfaIntro').textContent = t('mfaIntro');
      byId('enrollBox').hidden = true;
      setView('mfaView');
      byId('mfaCode').focus();
      return;
    }
    const pending = totpFactors.find(factor => factor.status !== 'verified');
    if (pending) {
      byId('mfaForm').hidden = true;
      byId('mfaIntro').textContent = t('pendingFactor');
      setView('mfaView');
      status('pendingFactor');
      return;
    }
    const enrolled = await client.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'LEGAL CASE admin' });
    if (enrolled.error) throw enrolled.error;
    factorId = enrolled.data.id;
    byId('mfaForm').hidden = false;
    byId('mfaIntro').textContent = t('enrollNotice');
    byId('enrollBox').hidden = false;
    byId('manualSecret').textContent = enrolled.data.totp.secret;
    byId('qrCode').src = enrolled.data.totp.qr_code;
    byId('qrCode').hidden = false;
    setView('mfaView');
    byId('mfaCode').focus();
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

  async function initialize() {
    renderLanguage();
    document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
      lang = button.dataset.lang;
      try { localStorage.setItem('lc_lang', lang); } catch {}
      renderLanguage();
      const dashboard = byId('dashboardView');
      if (!dashboard.hidden) byId('moduleNotice').textContent = t('moduleRoadmap');
    }));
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
    byId('mfaCancel').addEventListener('click', signOut);
    byId('deniedLogout').addEventListener('click', signOut);
    byId('logout').addEventListener('click', signOut);
    byId('refreshModules').addEventListener('click', loadModules);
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
