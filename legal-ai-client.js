(() => {
  'use strict';

  const copy = {
    kk: {
      title:'LEGAL AI — оқу көмекшісі', notice:'Бұл — оқу құралы, заңгердің кеңесі емес. Нақты жағдайды, құпия мәліметті, құпиясөзді немесе ЖСН жібермеңіз. Жауап беру үшін сұрақ мәтіні OpenAI API қызметіне жіберіледі; провайдердің API деректер саясаты қолданылады. Сайт чат тарихын оқу прогресіне сақтамайды. Жауапты ресми дереккөзден тексеріңіз.', checking:'Қауіпсіз AI қызметінің күйі тексерілуде…', login:'Жалғастыру үшін аккаунтқа кіріңіз', questionLabel:'Гипотетикалық сұрақ', questionPlaceholder:'Жеке деректерсіз жалпы сұрақ қойыңыз', consent:'Жауап дайындау үшін тек осы сұрақ мәтінін OpenAI қызметіне жіберуге келісемін.', send:'Сұрақты жіберу', signedOut:'AI көмекшісі үшін аккаунтқа кіріңіз.', notConfigured:'AI қызметі әлі бапталмаған. Ресми құқықтық дереккөздерді пайдаланыңыз.', ready:'AI қызметі қосулы. Гипотетикалық сұрақ қойыңыз.', checkingQuestion:'Жауап дайындалып жатыр…', answerReady:'Жауап дайын. Заң нормасын ресми дереккөзден тексеріңіз.', iin:'Сұрақта ЖСН-ге ұқсас 12 таңбалы нөмір бар. Қауіпсіздік үшін ол жіберілген жоқ.', invalid:'Сұрақты 8–1 400 таңба аралығында енгізіңіз.', dailyLimit:'Бүгінгі сұрақ лимиті бітті. Кейінірек қайталап көріңіз.', busy:'AI провайдері уақытша қолжетімсіз. Кейінірек көріңіз.', serviceError:'Қызметті тексеру мүмкін болмады. Кейінірек қайталап көріңіз.', askError:'Жауап алу мүмкін болмады. Қайтадан сұраңыз.', question:'Сұрақ', answer:'LEGAL AI жауабы'
    },
    ru: {
      title:'LEGAL AI — учебный помощник', notice:'Это учебный инструмент, а не юридическая консультация. Не отправляйте реальные обстоятельства дела, конфиденциальные сведения, пароль или ИИН. Текст вопроса передаётся OpenAI API для подготовки ответа; действуют правила обработки данных провайдера. Сайт не сохраняет историю чата в учебном прогрессе. Проверяйте ответ по официальным источникам.', checking:'Проверяем защищённый AI-сервис…', login:'Войдите в аккаунт, чтобы продолжить', questionLabel:'Гипотетический вопрос', questionPlaceholder:'Задайте общий вопрос без личных данных', consent:'Согласен отправить только текст этого вопроса в OpenAI для подготовки ответа.', send:'Отправить вопрос', signedOut:'Войдите в аккаунт, чтобы пользоваться AI-помощником.', notConfigured:'AI-сервис ещё не настроен. Пока используйте официальные правовые источники.', ready:'AI-сервис подключён. Задайте гипотетический вопрос.', checkingQuestion:'Готовим ответ…', answerReady:'Ответ готов. Проверьте правовую норму по официальному источнику.', iin:'В вопросе обнаружен 12-значный номер, похожий на ИИН. В целях безопасности запрос не отправлен.', invalid:'Введите вопрос длиной от 8 до 1 400 символов.', dailyLimit:'Дневной лимит вопросов исчерпан. Попробуйте позже.', busy:'AI-провайдер временно недоступен. Попробуйте позже.', serviceError:'Не удалось проверить сервис. Попробуйте позже.', askError:'Не удалось получить ответ. Попробуйте ещё раз.', question:'Вопрос', answer:'Ответ LEGAL AI'
    },
    en: {
      title:'LEGAL AI — study assistant', notice:'This is a learning tool, not legal advice. Do not submit real case details, confidential information, passwords, or IIN. Your question text is sent to the OpenAI API to prepare an answer; the provider’s API data policy applies. The site does not save chat history as learning progress. Verify answers against official sources.', checking:'Checking the protected AI service…', login:'Sign in to continue', questionLabel:'Hypothetical question', questionPlaceholder:'Ask a general question without personal information', consent:'I agree to send only this question text to OpenAI to prepare an answer.', send:'Send question', signedOut:'Sign in to use the AI assistant.', notConfigured:'The AI service is not configured yet. Use official legal sources for now.', ready:'The AI service is connected. Ask a hypothetical question.', checkingQuestion:'Preparing an answer…', answerReady:'The answer is ready. Verify the legal rule with an official source.', iin:'The question contains a 12-digit sequence that may be an IIN. It was not sent for safety.', invalid:'Enter a question between 8 and 1,400 characters.', dailyLimit:'Today’s question limit has been reached. Try again later.', busy:'The AI provider is temporarily unavailable. Try again later.', serviceError:'Could not check the service. Try again later.', askError:'Could not get an answer. Try again.', question:'Question', answer:'LEGAL AI answer'
    }
  };

  const lang = document.documentElement.lang === 'kk' ? 'kk' : document.documentElement.lang === 'en' ? 'en' : 'ru';
  const t = key => copy[lang][key] || copy.ru[key] || key;
  const status = document.getElementById('legalAiStatus');
  const login = document.getElementById('legalAiLogin');
  const form = document.getElementById('legalAiForm');
  const textarea = document.getElementById('legalAiQuestion');
  const consent = document.getElementById('legalAiConsent');
  const submit = document.getElementById('legalAiSubmit');
  const messages = document.getElementById('legalAiMessages');
  if (!status || !form) return;

  document.querySelectorAll('[data-ai]').forEach(node => { node.textContent = t(node.dataset.ai); });
  document.querySelectorAll('[data-ai-placeholder]').forEach(node => { node.setAttribute('placeholder', t(node.dataset.aiPlaceholder)); });

  function setStatus(key, state = '') {
    status.textContent = t(key);
    status.dataset.state = state;
  }
  function addMessage(label, value) {
    const item = document.createElement('li');
    item.className = 'legal-ai-message';
    const heading = document.createElement('strong');
    heading.textContent = t(label);
    const content = document.createElement('p');
    content.textContent = value;
    item.append(heading, content);
    messages.append(item);
  }
  async function invokeStatus(client) {
    const { data, error } = await client.functions.invoke('legal-ai', { body:{ action:'status', locale:lang } });
    if (error) throw error;
    return data;
  }
  async function readError(error) {
    try { return (await error.context.json()).error || ''; } catch { return ''; }
  }
  async function initialize() {
    const config = window.LEGAL_CASE_CLOUD_CONFIG;
    if (!window.supabase?.createClient || !config?.projectUrl || !config?.publishableKey) {
      setStatus('serviceError', 'error');
      return;
    }
    const client = window.supabase.createClient(config.projectUrl, config.publishableKey, {
      auth:{ autoRefreshToken:true, persistSession:true, detectSessionInUrl:true }
    });
    const { data, error } = await client.auth.getUser();
    if (error || !data?.user) {
      login.hidden = false;
      setStatus('signedOut');
      return;
    }
    try {
      const result = await invokeStatus(client);
      if (result?.status !== 'ready') {
        setStatus('notConfigured');
        return;
      }
      form.hidden = false;
      setStatus('ready', 'ready');
      form.addEventListener('submit', event => submitQuestion(event, client));
    } catch {
      setStatus('serviceError', 'error');
    }
  }
  async function submitQuestion(event, client) {
    event.preventDefault();
    if (!form.reportValidity() || submit.disabled) return;
    const question = textarea.value.trim();
    if (/(?:^|\D)\d(?:[\s-]*\d){11}(?!\d)/u.test(question)) {
      setStatus('iin', 'error');
      textarea.focus();
      return;
    }
    const { data:userData, error:userError } = await client.auth.getUser();
    if (userError || !userData?.user) {
      login.hidden = false;
      setStatus('signedOut', 'error');
      return;
    }
    submit.disabled = true;
    setStatus('checkingQuestion');
    try {
      const { data, error } = await client.functions.invoke('legal-ai', { body:{ action:'ask', locale:lang, question } });
      if (error) {
        const code = await readError(error);
        setStatus(code === 'daily_limit' ? 'dailyLimit' : code === 'provider_busy' ? 'busy' : code === 'iin_detected' ? 'iin' : code === 'invalid_question' ? 'invalid' : 'askError', 'error');
        return;
      }
      if (typeof data?.answer !== 'string' || !data.answer.trim()) throw new Error('empty');
      addMessage('question', question);
      addMessage('answer', data.answer.trim());
      textarea.value = '';
      consent.checked = false;
      setStatus('answerReady', 'ready');
    } catch {
      setStatus('askError', 'error');
    } finally {
      submit.disabled = false;
    }
  }
  initialize().catch(() => setStatus('serviceError', 'error'));
})();
