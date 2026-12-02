(() => {
  'use strict';

  const copy = {
    kk: {
      brand: 'Құқықтық тренажер', home: '← Басты бет', title: 'Бұлттық аккаунт',
      intro: 'Электрондық пошта арқылы кіріңіз. Тренажердегі оқу нәтижелері осы браузерде сақталады.',
      login: 'Кіру', signup: 'Тіркелу', email: 'Электрондық пошта', password: 'Құпиясөз',
      modes: 'Аккаунтқа кіру немесе тіркелу', resend: 'Растау хатын қайта жіберу',
      signedIn: 'Аккаунтқа кірдіңіз', trainer: 'Тренажерге өту', logout: 'Шығу',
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
      unavailable: 'Авторизация жүктелмеді. Бетті жаңартыңыз.'
    },
    ru: {
      brand: 'Правовой тренажёр', home: '← На главную', title: 'Облачный аккаунт',
      intro: 'Войдите по электронной почте. Учебные результаты тренажёра сохраняются в этом браузере.',
      login: 'Войти', signup: 'Зарегистрироваться', email: 'Электронная почта', password: 'Пароль',
      modes: 'Вход или регистрация', resend: 'Отправить письмо подтверждения ещё раз',
      signedIn: 'Вы вошли в аккаунт', trainer: 'Перейти в тренажёр', logout: 'Выйти',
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
      unavailable: 'Не удалось загрузить авторизацию. Обновите страницу.'
    },
    en: {
      brand: 'Legal learning platform', home: '← Home', title: 'Cloud account',
      intro: 'Sign in with email. Practice results are stored in this browser.',
      login: 'Sign in', signup: 'Create account', email: 'Email address', password: 'Password',
      modes: 'Sign in or create an account', resend: 'Resend confirmation email',
      signedIn: 'You are signed in', trainer: 'Open the case library', logout: 'Sign out',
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
      unavailable: 'Could not load authentication. Refresh the page.'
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
  let notice = 'loading';
  let isError = false;
  let auth;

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
    el('guest').hidden = !ready || !!session;
    el('account').hidden = !ready || !session;
    el('account-email').textContent = session?.user?.email || '';
    el('password').autocomplete = mode === 'login' ? 'current-password' : 'new-password';
    el('submit').textContent = t[mode];
    el('resend').hidden = !canResend;
    for (const id of ['email', 'password', 'submit', 'resend', 'logout']) el(id).disabled = busy;
    el('status').textContent = t[notice] || '';
    el('status').dataset.error = String(isError);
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
  el('logout').onclick = () => perform(async () => {
    const { error } = await auth.signOut({ scope: 'local' });
    if (error) throw error;
    session = null;
    el('credentials').reset();
    canResend = false;
    mode = 'login';
    message('signedOut');
  });

  async function init() {
    render();
    try {
      const config = window.LEGAL_CASE_CLOUD_CONFIG;
      if (!config) throw new Error('Cloud configuration is unavailable');
      const client = window.supabase.createClient(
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
        session = nextSession;
        if (event === 'SIGNED_OUT') {
          el('credentials').reset();
          canResend = false;
          mode = 'login';
          notice = 'signedOut';
          isError = false;
        }
        render();
      });
      if (linkError || (hasCallback && !code && !(hash && type === 'signup'))) {
        canResend = true;
        message('expired', true);
      } else if (code || hash) {
        const result = code
          ? await auth.exchangeCodeForSession(code)
          : await auth.verifyOtp({ token_hash: hash, type: 'signup' });
        if (result.error) {
          const key = errorKey(result.error);
          canResend = true;
          message(key === 'failed' ? 'anotherBrowser' : key, true);
        } else {
          session = result.data.session;
          message('confirmed');
        }
      }
    } catch {
      message('unavailable', true);
    } finally {
      busy = false;
      render();
    }
  }

  init();
})();
