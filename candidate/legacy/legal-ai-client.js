(() => {
  'use strict';
  const MAX_AI_CHATS = 8;
  const MAX_AI_MESSAGES_PER_CHAT = 20;
  const IIN_LIKE_SEQUENCE = /(?:^|[^\p{Nd}])\p{Nd}(?:[\s\p{P}\p{Cf}]{0,2}\p{Nd}){11}(?!\p{Nd})/u;

  const copy = {
    kk: {
      title:'LEGAL AI — оқу көмекшісі', notice:'Бұл — оқу құралы, заңгердің кеңесі емес. Нақты жағдайды, құпия мәліметті, құпиясөзді немесе ЖСН жібермеңіз. Жауап беру үшін сұрақ мәтіні OpenAI API қызметіне жіберіледі; провайдердің API деректер саясаты қолданылады. Чат тарихы тек осы бет ашық тұрған кезде жадта болады және жабылғанда өшеді. Жауапты ресми дереккөзден тексеріңіз.', checking:'Қауіпсіз AI қызметінің күйі тексерілуде…', login:'Жалғастыру үшін аккаунтқа кіріңіз', questionLabel:'Гипотетикалық сұрақ', questionPlaceholder:'Жеке деректерсіз жалпы сұрақ қойыңыз', consent:'Жауап дайындау үшін тек осы сұрақ мәтінін OpenAI қызметіне жіберуге келісемін.', send:'Сұрақты жіберу', newChat:'Жаңа чат', history:'Осы сеанстағы чаттар', clearHistory:'Тарихты тазарту', cancel:'Жауапты тоқтату', canceled:'Сұрау тоқтатылды. Егер ол провайдерге жетсе, қызмет ақысы есептелуі немесе күндік лимит қолданылуы мүмкін.', copy:'Көшіру', copied:'Жауап көшірілді.', copyError:'Көшіру мүмкін болмады. Мәтінді қолмен белгілеңіз.', helpful:'Пайдалы', notHelpful:'Пайдалы емес', feedbackSaved:'Бағалау осы бет жабылғанша ғана сақталады.', noHistory:'Бұл сеанста чат жоқ.', sourceLimit:'AI жауабы төмендегі құқықтық дереккөздермен автоматты түрде тексерілмейді. Норманың қолданыстағы редакциясын өзіңіз тексеріңіз.', signedOut:'AI көмекшісі үшін аккаунтқа кіріңіз.', notConfigured:'AI қызметі әлі бапталмаған. Ресми құқықтық дереккөздерді пайдаланыңыз.', ready:'AI қызметі қосулы. Гипотетикалық сұрақ қойыңыз.', checkingQuestion:'Жауап дайындалып жатыр…', answerReady:'Жауап дайын. Заң нормасын ресми дереккөзден тексеріңіз.', iin:'Сұрақта ЖСН-ге ұқсас 12 таңбалы нөмір бар. Қауіпсіздік үшін ол жіберілген жоқ.', invalid:'Сұрақты 8–1 400 таңба аралығында енгізіңіз.', dailyLimit:'Бүгінгі сұрақ лимиті бітті. Кейінірек қайталап көріңіз.', busy:'AI провайдері уақытша қолжетімсіз. Кейінірек көріңіз.', serviceError:'Қызметті тексеру мүмкін болмады. Кейінірек қайталап көріңіз.', askError:'Жауап алу мүмкін болмады. Қайтадан сұраңыз.', quota:'Бүгін қалған сұраулар (UTC): {count}/5', question:'Сұрақ', answer:'LEGAL CASE AI жауабы'
    },
    ru: {
      title:'LEGAL AI — учебный помощник', notice:'Это учебный инструмент, а не юридическая консультация. Не отправляйте реальные обстоятельства дела, конфиденциальные сведения, пароль или ИИН. Текст вопроса передаётся OpenAI API для подготовки ответа; действуют правила обработки данных провайдера. История чата хранится только в памяти этой открытой страницы и удаляется при её закрытии. Проверяйте ответ по официальным источникам.', checking:'Проверяем защищённый AI-сервис…', login:'Войдите в аккаунт, чтобы продолжить', questionLabel:'Гипотетический вопрос', questionPlaceholder:'Задайте общий вопрос без личных данных', consent:'Согласен отправить только текст этого вопроса в OpenAI для подготовки ответа.', send:'Отправить вопрос', newChat:'Новый чат', history:'Чаты в этой сессии', clearHistory:'Очистить историю', cancel:'Остановить ответ', canceled:'Запрос остановлен. Если он уже достиг провайдера, списание и дневной лимит всё ещё возможны.', copy:'Копировать', copied:'Ответ скопирован.', copyError:'Не удалось скопировать. Выделите текст вручную.', helpful:'Полезно', notHelpful:'Не полезно', feedbackSaved:'Оценка сохранится только пока открыта эта страница.', noHistory:'В этой сессии пока нет чатов.', sourceLimit:'Ответ AI автоматически не сверяется с правовыми источниками ниже. Самостоятельно проверьте действующую редакцию нормы.', signedOut:'Войдите в аккаунт, чтобы пользоваться AI-помощником.', notConfigured:'AI-сервис ещё не настроен. Пока используйте официальные правовые источники.', ready:'AI-сервис подключён. Задайте гипотетический вопрос.', checkingQuestion:'Готовим ответ…', answerReady:'Ответ готов. Проверьте правовую норму по официальному источнику.', iin:'В вопросе обнаружен 12-значный номер, похожий на ИИН. В целях безопасности запрос не отправлен.', invalid:'Введите вопрос длиной от 8 до 1 400 символов.', dailyLimit:'Дневной лимит вопросов исчерпан. Попробуйте позже.', busy:'AI-провайдер временно недоступен. Попробуйте позже.', serviceError:'Не удалось проверить сервис. Попробуйте позже.', askError:'Не удалось получить ответ. Попробуйте ещё раз.', quota:'Осталось запросов сегодня (UTC): {count} из 5', question:'Вопрос', answer:'Ответ LEGAL AI'
    },
    en: {
      title:'LEGAL AI — study assistant', notice:'This is a learning tool, not legal advice. Do not submit real case details, confidential information, passwords, or IIN. Your question text is sent to the OpenAI API to prepare an answer; the provider’s API data policy applies. Chat history stays only in this open page’s memory and is cleared when you close it. Verify answers against official sources.', checking:'Checking the protected AI service…', login:'Sign in to continue', questionLabel:'Hypothetical question', questionPlaceholder:'Ask a general question without personal information', consent:'I agree to send only this question text to OpenAI to prepare an answer.', send:'Send question', newChat:'New chat', history:'Chats in this session', clearHistory:'Clear history', cancel:'Stop answer', canceled:'Request stopped. If it reached the provider, usage charges and the daily limit may still apply.', copy:'Copy', copied:'Answer copied.', copyError:'Could not copy. Select the text manually.', helpful:'Helpful', notHelpful:'Not helpful', feedbackSaved:'This rating stays only while this page is open.', noHistory:'There are no chats in this session yet.', sourceLimit:'AI answers are not automatically checked against the legal sources below. Verify the current version of any law yourself.', signedOut:'Sign in to use the AI assistant.', notConfigured:'The AI service is not configured yet. Use official legal sources for now.', ready:'The AI service is connected. Ask a hypothetical question.', checkingQuestion:'Preparing an answer…', answerReady:'The answer is ready. Verify the legal rule with an official source.', iin:'The question contains a 12-digit sequence that may be an IIN. It was not sent for safety.', invalid:'Enter a question between 8 and 1,400 characters.', dailyLimit:'Today’s question limit has been reached. Try again later.', busy:'The AI provider is temporarily unavailable. Try again later.', serviceError:'Could not check the service. Try again later.', askError:'Could not get an answer. Try again.', quota:'Requests left today (UTC): {count} of 5', question:'Question', answer:'LEGAL AI answer'
    }
  };

  Object.assign(copy.kk, { accountRestricted:'Бұл аккаунтқа уақытша шектеу қойылған. LEGAL AI сұраулары жіберілмейді.' });
  Object.assign(copy.ru, { accountRestricted:'Для этого аккаунта действует временное ограничение. Запросы в LEGAL AI не отправляются.' });
  Object.assign(copy.en, { accountRestricted:'This account has a temporary access restriction. LEGAL AI requests are disabled.' });

  const searchCopy = {
    kk:{ searchConsent:'Осы гипотетикалық сұрақты тек ресми Әділет дереккөздерінен іздеуге келісемін. Бұл бөлек ақылы іздеу құралы; іздеу нәтижелері мен модель токендері API тарифімен есептеледі.', searchPricing:'OpenAI тарифтері', sources:'Ресми Әділет дереккөздері', sourceSearchNone:'Іздеу кезінде Әділеттен сенімді құжат сілтемесі табылмады.', searchedAt:'Іздеу уақыты', searchUnavailable:'Ресми дереккөз іздеуі қолжетімсіз. Іздеу орындалмады.', sourceLimit:'Ресми дереккөз сілтемелері тек бөлек іздеу қосылып, сіз оны таңдаған кезде беріледі. Бұл заңдық тексеріс емес. Қолданыстағы редакцияны әрдайым тексеріңіз.' },
    ru:{ searchConsent:'Согласен искать этот гипотетический вопрос только по официальным источникам Әділет. Это отдельная платная функция поиска; поиск и токены модели оплачиваются по тарифу API.', searchPricing:'Тарифы OpenAI', sources:'Официальные источники Әділет', sourceSearchNone:'Надёжная ссылка на документ Әділет не найдена.', searchedAt:'Время поиска', searchUnavailable:'Поиск по официальным источникам сейчас недоступен. Поиск не выполнялся.', sourceLimit:'Ссылки на официальные источники появляются только при включённом поиске и вашем отдельном согласии. Это не юридическая проверка. Всегда проверяйте действующую редакцию.' },
    en:{ searchConsent:'I agree to search this hypothetical question only in official Adilet sources. This is a separate paid search feature; search and model tokens are billed at API rates.', searchPricing:'OpenAI pricing', sources:'Official Adilet sources', sourceSearchNone:'No verified Adilet document link was found.', searchedAt:'Search time', searchUnavailable:'Official-source search is unavailable. No search was performed.', sourceLimit:'Official source links appear only when optional search is enabled and you explicitly choose it. This is not legal validation. Always verify the current text.' }
  };

  const lang = document.documentElement.lang === 'kk' ? 'kk' : document.documentElement.lang === 'en' ? 'en' : 'ru';
  const t = key => searchCopy[lang][key] || copy[lang][key] || copy.ru[key] || key;
  const status = document.getElementById('legalAiStatus');
  const quotaStatus = document.getElementById('legalAiQuota');
  const login = document.getElementById('legalAiLogin');
  const form = document.getElementById('legalAiForm');
  const textarea = document.getElementById('legalAiQuestion');
  const consent = document.getElementById('legalAiConsent');
  const searchConsent = document.getElementById('legalAiSearchConsent');
  const searchConsentWrap = document.getElementById('legalAiSearchConsentWrap');
  const searchPricingWrap = document.getElementById('legalAiSearchPricingWrap');
  const submit = document.getElementById('legalAiSubmit');
  const cancel = document.getElementById('legalAiCancel');
  const chatTools = document.getElementById('legalAiChatTools');
  const newChat = document.getElementById('legalAiNewChat');
  const clearHistory = document.getElementById('legalAiClearHistory');
  const historyList = document.getElementById('legalAiHistory');
  const messages = document.getElementById('legalAiMessages');
  if (!status || !form || !messages || !historyList) return;

  let conversations = [];
  let activeConversation = null;
  let activeRequest = null;
  let nextConversationId = 0;
  let submitGeneration = 0;

  document.querySelectorAll('[data-ai]').forEach(node => { node.textContent = t(node.dataset.ai); });
  document.querySelectorAll('[data-ai-placeholder]').forEach(node => { node.setAttribute('placeholder', t(node.dataset.aiPlaceholder)); });

  function setQuota(count) {
    if (!quotaStatus || !Number.isInteger(count) || count < 0 || count > 5) return;
    quotaStatus.textContent = t('quota').replace('{count}', String(count));
    quotaStatus.hidden = false;
  }
  function setStatus(key, state = '') {
    status.textContent = t(key);
    status.dataset.state = state;
  }
  function addMessage(message) {
    const item = document.createElement('li');
    item.className = 'legal-ai-message';
    const heading = document.createElement('strong');
    heading.textContent = t(message.role);
    const content = document.createElement('p');
    content.textContent = message.text;
    item.append(heading, content);
    if (message.role === 'answer') {
      if (typeof message.retrievedAt === 'string' || Array.isArray(message.sources)) {
        const section = document.createElement('section');
        section.className = 'legal-ai-sources';
        const sourceHeading = document.createElement('h3');
        sourceHeading.textContent = t('sources');
        section.append(sourceHeading);
        if (typeof message.retrievedAt === 'string' && Number.isFinite(Date.parse(message.retrievedAt))) {
          const checkedAt = document.createElement('p');
          checkedAt.textContent = `${t('searchedAt')}: ${new Intl.DateTimeFormat(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en' : 'ru-RU', { dateStyle:'medium', timeStyle:'short', timeZone:'UTC' }).format(new Date(message.retrievedAt))} UTC`;
          section.append(checkedAt);
        }
        const sourceList = document.createElement('ul');
        const safeSources = (Array.isArray(message.sources) ? message.sources : []).filter(source => {
          try {
            const url = new URL(source?.url);
            return url.protocol === 'https:' && url.hostname === 'adilet.zan.kz' && /^\/(?:rus|kaz|eng)\/docs(?:\/|$)/u.test(url.pathname);
          } catch { return false; }
        }).slice(0, 5);
        for (const source of safeSources) {
          const li = document.createElement('li');
          const link = document.createElement('a');
          link.href = source.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = typeof source.title === 'string' && source.title.trim() ? source.title.trim().slice(0, 180) : 'Әділет';
          li.append(link);
          sourceList.append(li);
        }
        if (safeSources.length) section.append(sourceList);
        else {
          const noSources = document.createElement('p');
          noSources.textContent = t('sourceSearchNone');
          section.append(noSources);
        }
        item.append(section);
      }
      const actions = document.createElement('div');
      actions.className = 'legal-ai-message-actions';
      const copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.className = 'btn btn-outline btn-sm';
      copyButton.textContent = t('copy');
      copyButton.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(message.text);
          setStatus('copied', 'ready');
        } catch {
          setStatus('copyError', 'error');
        }
      });
      actions.append(copyButton);
      for (const helpful of [true, false]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-outline btn-sm';
        button.textContent = t(helpful ? 'helpful' : 'notHelpful');
        button.setAttribute('aria-pressed', String(message.feedback === helpful));
        button.addEventListener('click', () => {
          message.feedback = helpful;
          actions.querySelectorAll('[data-ai-feedback]').forEach(node => node.setAttribute('aria-pressed', String(node.dataset.aiFeedback === String(helpful))));
          setStatus('feedbackSaved', 'ready');
        });
        button.dataset.aiFeedback = String(helpful);
        actions.append(button);
      }
      item.append(actions);
    }
    messages.append(item);
  }
  function renderHistory() {
    historyList.replaceChildren();
    const empty = document.getElementById('legalAiHistoryEmpty');
    empty.hidden = conversations.length > 0;
    for (const conversation of conversations) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'legal-ai-history-item';
      button.textContent = conversation.title;
      button.setAttribute('aria-current', String(conversation === activeConversation));
      button.addEventListener('click', () => showConversation(conversation));
      item.append(button);
      historyList.append(item);
    }
  }
  function showConversation(conversation) {
    if (activeRequest && activeRequest.conversation !== conversation) stopActiveRequest();
    if (!conversations.includes(conversation)) return;
    activeConversation = conversation;
    messages.replaceChildren();
    conversation.messages.forEach(addMessage);
    renderHistory();
    setStatus('ready', 'ready');
  }
  function createConversation(question) {
    if (!activeConversation || activeConversation.messages.length >= MAX_AI_MESSAGES_PER_CHAT - 1) {
      activeConversation = { id: ++nextConversationId, title: question.slice(0, 64), messages: [] };
      conversations.unshift(activeConversation);
      conversations = conversations.slice(0, MAX_AI_CHATS);
    }
    return activeConversation;
  }
  function clearConversationHistory() {
    submitGeneration += 1;
    stopActiveRequest();
    submit.disabled = false;
    conversations = [];
    activeConversation = null;
    messages.replaceChildren();
    textarea.value = '';
    consent.checked = false;
    if (searchConsent) searchConsent.checked = false;
    renderHistory();
    setStatus('ready', 'ready');
  }
  function stopActiveRequest() {
    if (!activeRequest) return;
    activeRequest.controller.abort();
    activeRequest = null;
    submit.disabled = false;
    if (cancel) cancel.hidden = true;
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
      if (result?.status === 'restricted') {
        setStatus('accountRestricted', 'error');
        return;
      }
      if (result?.status !== 'ready') {
        setStatus('notConfigured');
        return;
      }
      if (searchConsentWrap) searchConsentWrap.hidden = result.officialSearchAvailable !== true;
      if (searchPricingWrap) searchPricingWrap.hidden = result.officialSearchAvailable !== true;
      form.hidden = false;
      chatTools.hidden = false;
      setStatus('ready', 'ready');
      form.addEventListener('submit', event => submitQuestion(event, client));
      newChat.addEventListener('click', () => {
        submitGeneration += 1;
        stopActiveRequest();
        submit.disabled = false;
        activeConversation = null;
        messages.replaceChildren();
        textarea.value = '';
        consent.checked = false;
        if (searchConsent) searchConsent.checked = false;
        renderHistory();
        setStatus('ready', 'ready');
        textarea.focus();
      });
      clearHistory.addEventListener('click', clearConversationHistory);
      cancel?.addEventListener('click', () => activeRequest?.controller.abort());
    } catch {
      setStatus('serviceError', 'error');
    }
  }
  async function submitQuestion(event, client) {
    event.preventDefault();
    if (!form.reportValidity() || submit.disabled) return;
    const question = textarea.value.trim();
    if (IIN_LIKE_SEQUENCE.test(question)) {
      setStatus('iin', 'error');
      textarea.focus();
      return;
    }
    const generation = ++submitGeneration;
    submit.disabled = true;
    let userData;
    let userError;
    try {
      ({ data:userData, error:userError } = await client.auth.getUser());
    } catch {
      if (generation !== submitGeneration) return;
      submit.disabled = false;
      setStatus('serviceError', 'error');
      return;
    }
    if (generation !== submitGeneration) return;
    if (userError || !userData?.user) {
      submit.disabled = false;
      login.hidden = false;
      setStatus('signedOut', 'error');
      return;
    }
    const searchRequested = searchConsent?.checked === true;
    if (searchConsent) searchConsent.checked = false;
    const conversation = createConversation(question);
    conversation.messages.push({ role:'question', text:question });
    if (activeConversation === conversation) addMessage(conversation.messages.at(-1));
    renderHistory();
    if (cancel) cancel.hidden = false;
    setStatus('checkingQuestion');
    const controller = new AbortController();
    activeRequest = { controller, conversation };
    try {
      const { data, error } = await client.functions.invoke('legal-ai', { body:{ action:'ask', locale:lang, question, searchOfficialSources:searchRequested }, signal:controller.signal });
      if (error) {
        if (controller.signal.aborted && activeRequest?.controller === controller) {
          setStatus('canceled', 'error');
          return;
        }
        if (controller.signal.aborted) return;
        const code = await readError(error);
        if (code === 'daily_limit') setQuota(0);
        setStatus(code === 'account_restricted' ? 'accountRestricted' : code === 'search_unavailable' ? 'searchUnavailable' : code === 'daily_limit' ? 'dailyLimit' : code === 'provider_busy' ? 'busy' : code === 'iin_detected' ? 'iin' : code === 'invalid_question' ? 'invalid' : 'askError', 'error');
        return;
      }
      if (typeof data?.answer !== 'string' || !data.answer.trim()) throw new Error('empty');
      if (Number.isInteger(data.remainingToday)) setQuota(data.remainingToday);
      const answer = { role:'answer', text:data.answer.trim(), feedback:null, ...(searchRequested ? { sources:Array.isArray(data.sources) ? data.sources : [], retrievedAt:typeof data.retrievedAt === 'string' ? data.retrievedAt : '' } : {}) };
      conversation.messages.push(answer);
      if (activeConversation === conversation) addMessage(answer);
      textarea.value = '';
      consent.checked = false;
      if (searchConsent) searchConsent.checked = false;
      setStatus('answerReady', 'ready');
    } catch {
      if (controller.signal.aborted && activeRequest?.controller === controller) {
        setStatus('canceled', 'error');
        return;
      }
      if (activeRequest?.controller === controller) setStatus('askError', 'error');
    } finally {
      if (activeRequest?.controller === controller) activeRequest = null;
      if (activeRequest === null && !controller.signal.aborted) {
        submit.disabled = false;
        if (cancel) cancel.hidden = true;
      } else if (controller.signal.aborted && activeConversation === conversation && activeRequest === null) {
        submit.disabled = false;
        if (cancel) cancel.hidden = true;
      }
    }
  }
  initialize().catch(() => setStatus('serviceError', 'error'));
})();
