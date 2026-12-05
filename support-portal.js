(() => {
  'use strict';

  const words = {
    kk: {
      skip:'Негізгі мазмұнға өту',faqLink:'Көмек орталығы',casesLink:'Кейстер',kicker:'LEGAL CASE · ҚОЛДАУ',title:'Платформаны пайдалану бойынша көмек',intro:'Кіру, сайттың жұмысы, қолжетімділік немесе жарияланған материал туралы сұрақ жолдаңыз. Бұл құқықтық кеңес беру қызметі емес және CAMPUS өтініштерін қабылдамайды.',
      signInTitle:'Қолдау өтініші үшін аккаунтқа кіріңіз',signInBody:'Кіруден кейін осы бетке қайта оралып, өтініш күйі мен жауаптарды көре аласыз.',signIn:'Аккаунтқа кіру',newTicket:'Жаңа өтініш',privacyWarning:'ЖСН, құпиясөз, банк деректері, құжаттар немесе басқа адамдардың жеке мәліметтерін енгізбеңіз. Файл тіркеу жоқ. Хабарлама қолдау қызметінің қорғалған кезегінде сақталады; email жіберілмейді және ИИ-ға берілмейді.',
      categoryLabel:'Тақырып',categoryTechnical:'Сайттың жұмысы',categoryAccount:'Аккаунт пен кіру',categoryAccessibility:'Қолжетімділік',categoryContent:'Жарияланған материал',subjectLabel:'Қысқа тақырып',messageLabel:'Хабарлама',consent:'Мен аккаунтымның ID-і, таңдалған тақырып, қысқа тақырып және хабарлама жауап беру үшін Supabase қолдау кезегінде сақталатынын түсінемін. Жабылған өтінішті кейін өзім өшіре аламын.',send:'Өтінішті жіберу',
      myTickets:'Менің өтініштерім',ticketScope:'Қолдау жауаптары осы бетте көрсетіледі; email немесе push хабарлама жіберілмейді.',refresh:'Жаңарту',replyLabel:'Қосымша хабарлама',reply:'Жауап жіберу',closeTicket:'Өтінішті жабу',deleteTicket:'Жабылған өтінішті өшіру',footer:' Құқықтық білім және тәжірибе',loading:'Жүктелуде…',authRequired:'Қолдау кезегін пайдалану үшін аккаунтқа кіріңіз.',loadError:'Өтініштерді жүктеу мүмкін болмады. Қайталап көріңіз.',empty:'Өтініштер әлі жоқ.',created:'Өтініш жіберілді.',sent:'Хабарлама жіберілді.',closed:'Өтініш жабылды.',deleted:'Өтініш пен оның мәтіндері өшірілді.',
      selectTicket:'Хабарламаларды көру үшін өтінішті таңдаңыз.',requester:'Сіз',support:'Қолдау қызметі',statusOpen:'Ашық',statusAnswered:'Жауап берілді',statusClosed:'Жабық',confirmClose:'Осы өтінішті жабасыз ба? Жабылғаннан кейін оған жауап жазу мүмкін болмайды.',confirmDelete:'Осы жабық өтініш пен оның мәтіндерін өшіресіз бе? Бұл әрекетті қайтару мүмкін емес.',
      invalidIin:'ЖСН-ге ұқсайтын 12 цифр табылды. ЖСН немесе құпия мәліметтерді жібермеңіз.',invalidFields:'Тақырыпты және кемінде 20 таңбадан тұратын хабарламаны тексеріңіз.',rateLimit:'Өтініш лимитіне жеттіңіз. Бар өтінішке жауап беріңіз немесе кейін қайталаңыз.',sendError:'Өтінішті сақтау мүмкін болмады. Кіру күйін тексеріп, кейін қайталаңыз.',
      placeholderSubject:'Мәселені қысқаша сипаттаңыз',placeholderBody:'Қандай бетте және қандай жағдайда мәселе болды? Құпия деректерді қоспаңыз.',placeholderReply:'Қосымша мәліметті осында жазыңыз.',noTicket:'Өтініш табылмады.'
    },
    ru: {
      skip:'Перейти к основному содержимому',faqLink:'Центр помощи',casesLink:'Кейсы',kicker:'LEGAL CASE · ПОДДЕРЖКА',title:'Помощь по использованию платформы',intro:'Напишите о входе, работе сайта, доступности интерфейса или опубликованном материале. Это не юридическая консультация; обращения CAMPUS здесь не принимаются.',
      signInTitle:'Войдите, чтобы обратиться в поддержку',signInBody:'После входа вернитесь на эту страницу, чтобы видеть статус обращения и ответы.',signIn:'Войти в аккаунт',newTicket:'Новое обращение',privacyWarning:'Не указывайте ИИН, пароль, банковские данные, документы или личные сведения других людей. Файлы прикрепить нельзя. Сообщение сохраняется в защищённой очереди поддержки; email не отправляется, в ИИ текст не передаётся.',
      categoryLabel:'Тема',categoryTechnical:'Работа сайта',categoryAccount:'Аккаунт и вход',categoryAccessibility:'Доступность',categoryContent:'Опубликованный материал',subjectLabel:'Краткая тема',messageLabel:'Сообщение',consent:'Я понимаю, что ID моего аккаунта, выбранная тема, краткая тема и сообщение будут сохранены в очереди поддержки Supabase для ответа. Закрытое обращение можно удалить самостоятельно.',send:'Отправить обращение',
      myTickets:'Мои обращения',ticketScope:'Ответы поддержки появятся здесь; email и push-уведомления не отправляются.',refresh:'Обновить',replyLabel:'Дополнительное сообщение',reply:'Отправить ответ',closeTicket:'Закрыть обращение',deleteTicket:'Удалить закрытое обращение',footer:' Правовое образование и практика',loading:'Загрузка…',authRequired:'Войдите в аккаунт, чтобы открыть очередь поддержки.',loadError:'Не удалось загрузить обращения. Попробуйте ещё раз.',empty:'Обращений пока нет.',created:'Обращение отправлено.',sent:'Сообщение отправлено.',closed:'Обращение закрыто.',deleted:'Обращение и его тексты удалены.',
      selectTicket:'Выберите обращение, чтобы посмотреть переписку.',requester:'Вы',support:'Поддержка',statusOpen:'Открыто',statusAnswered:'Есть ответ',statusClosed:'Закрыто',confirmClose:'Закрыть обращение? После этого ответить в нём будет нельзя.',confirmDelete:'Удалить это закрытое обращение вместе с текстами? Отменить действие нельзя.',
      invalidIin:'Найдены 12 цифр, похожих на ИИН. Не отправляйте ИИН или конфиденциальные сведения.',invalidFields:'Проверьте тему и сообщение длиной не менее 20 символов.',rateLimit:'Достигнут лимит обращений. Ответьте в существующем обращении или попробуйте позже.',sendError:'Не удалось сохранить обращение. Проверьте вход и попробуйте позже.',
      placeholderSubject:'Кратко опишите проблему',placeholderBody:'На какой странице и при каких действиях возникла проблема? Не включайте конфиденциальные сведения.',placeholderReply:'Дополнительные сведения',noTicket:'Обращение не найдено.'
    },
    en: {
      skip:'Skip to main content',faqLink:'Help center',casesLink:'Cases',kicker:'LEGAL CASE · SUPPORT',title:'Help with using the platform',intro:'Ask about sign-in, site behavior, interface accessibility, or published content. This is not legal advice and does not accept CAMPUS submissions.',
      signInTitle:'Sign in to contact support',signInBody:'After signing in, return here to view your request status and replies.',signIn:'Sign in to your account',newTicket:'New request',privacyWarning:'Do not include IIN, passwords, banking details, documents, or other people’s personal information. File attachments are unavailable. Messages are stored in the protected support queue; they are not emailed or sent to AI.',
      categoryLabel:'Topic',categoryTechnical:'Site behavior',categoryAccount:'Account and sign-in',categoryAccessibility:'Accessibility',categoryContent:'Published content',subjectLabel:'Short subject',messageLabel:'Message',consent:'I understand that my account ID, selected topic, short subject, and message will be stored in the Supabase support queue so staff can respond. I can delete a closed request later.',send:'Submit request',
      myTickets:'My requests',ticketScope:'Support replies appear here; no email or push notifications are sent.',refresh:'Refresh',replyLabel:'Additional message',reply:'Send reply',closeTicket:'Close request',deleteTicket:'Delete closed request',footer:' Legal education and practice',loading:'Loading…',authRequired:'Sign in to access the support queue.',loadError:'Could not load requests. Please try again.',empty:'No requests yet.',created:'Request submitted.',sent:'Message sent.',closed:'Request closed.',deleted:'Request and its messages deleted.',
      selectTicket:'Select a request to view its messages.',requester:'You',support:'Support',statusOpen:'Open',statusAnswered:'Answered',statusClosed:'Closed',confirmClose:'Close this request? You will not be able to reply after closing it.',confirmDelete:'Delete this closed request and its messages? This cannot be undone.',
      invalidIin:'Twelve digits that may be an IIN were found. Do not send IIN or confidential information.',invalidFields:'Check the subject and ensure the message has at least 20 characters.',rateLimit:'Request limit reached. Reply to an existing request or try again later.',sendError:'Could not save the request. Check your sign-in and try again later.',
      placeholderSubject:'Briefly describe the issue',placeholderBody:'Which page and action caused the issue? Do not include confidential details.',placeholderReply:'Add more information',noTicket:'Request not found.'
    }
  };

  let locale = ['kk','ru','en'].includes(new URLSearchParams(location.search).get('lang'))
    ? new URLSearchParams(location.search).get('lang')
    : (() => { try { const value=localStorage.getItem('lc_lang'); return ['kk','ru','en'].includes(value)?value:'kk'; } catch { return 'kk'; } })();
  let client = null;
  let session = null;
  let tickets = [];
  let selectedId = null;
  let messages = [];
  let busy = false;
  let statusKeys = { global:'',form:'',list:'' };

  const $ = id => document.getElementById(id);
  const t = key => words[locale][key] || words.ru[key] || key;
  function setStatus(id, key, error=false, scope=null) {
    const node=$(id);
    if (!node) return;
    node.textContent=key?t(key):'';
    node.dataset.error=String(error);
    if (scope) statusKeys[scope]=key;
  }
  function renderLocale() {
    document.documentElement.lang=locale;
    document.title=`${t('title')} · LEGAL CASE`;
    document.querySelectorAll('[data-support]').forEach(node=>{ const key=node.dataset.support; node.textContent=t(key); });
    document.querySelectorAll('[data-locale]').forEach(button=>{
      const active=button.dataset.locale===locale;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    });
    $('supportSubject').placeholder=t('placeholderSubject');
    $('supportBody').placeholder=t('placeholderBody');
    $('supportReply').placeholder=t('placeholderReply');
    for (const [id,key,scope] of [['supportGlobalStatus',statusKeys.global,'global'],['supportFormStatus',statusKeys.form,'form'],['supportListStatus',statusKeys.list,'list']]) {
      if (key) setStatus(id,key,false,scope);
    }
    renderTickets();
    renderMessages();
  }
  function statusName(value) { return value==='answered'?t('statusAnswered'):value==='closed'?t('statusClosed'):t('statusOpen'); }
  function dateText(value) {
    const date=new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    return new Intl.DateTimeFormat(locale==='kk'?'kk-KZ':locale==='en'?'en':'ru',{dateStyle:'medium',timeStyle:'short'}).format(date);
  }
  function renderTickets() {
    const list=$('supportTicketList');
    list.replaceChildren();
    for (const ticket of tickets) {
      const item=document.createElement('li');
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-current',String(ticket.ticket_id===selectedId));
      const subject=document.createElement('strong'); subject.textContent=ticket.subject;
      const meta=document.createElement('span'); meta.className='support-ticket-meta'; meta.textContent=`${statusName(ticket.status)} · ${dateText(ticket.updated_at)}`;
      button.append(subject,meta);
      button.addEventListener('click',()=>void openTicket(ticket.ticket_id));
      item.append(button); list.append(item);
    }
    if (session && !busy && tickets.length===0) setStatus('supportListStatus','empty',false,'list');
  }
  function renderMessages() {
    const list=$('supportMessages');
    if (!list) return;
    list.replaceChildren();
    for (const message of messages) {
      const item=document.createElement('li'); item.className='support-message'; item.dataset.author=message.author_kind==='support'?'support':'requester';
      const title=document.createElement('strong'); title.textContent=message.author_kind==='support'?t('support'):t('requester');
      const body=document.createElement('p'); body.textContent=message.body;
      const time=document.createElement('time'); time.dateTime=message.created_at; time.textContent=dateText(message.created_at);
      item.append(title,body,time); list.append(item);
    }
    const ticket=tickets.find(row=>row.ticket_id===selectedId);
    $('supportConversation').hidden=!ticket;
    $('supportReplyForm').hidden=!ticket || ticket.status==='closed';
    $('supportCloseTicket').hidden=!ticket || ticket.status==='closed';
    $('supportDeleteTicket').hidden=!ticket || ticket.status!=='closed';
    $('supportConversationTitle').textContent=ticket?`${ticket.subject} · ${statusName(ticket.status)}`:t('selectTicket');
  }
  async function loadTickets({keepSelection=true}={}) {
    if (!client || !session) return;
    busy=true; setStatus('supportListStatus','loading',false,'list');
    try {
      const {data,error}=await client.rpc('lc_support_ticket_list_mine');
      if (error || !Array.isArray(data)) throw error||new Error('invalid_response');
      tickets=data;
      if (!keepSelection || !tickets.some(row=>row.ticket_id===selectedId)) selectedId=null;
      renderTickets();
      if (selectedId) await loadMessages(selectedId); else { messages=[]; renderMessages(); }
      if (!tickets.length) setStatus('supportListStatus','empty',false,'list'); else setStatus('supportListStatus','',false,'list');
    } catch { setStatus('supportListStatus','loadError',true,'list'); }
    finally { busy=false; renderTickets(); }
  }
  async function loadMessages(id) {
    const {data,error}=await client.rpc('lc_support_ticket_messages_mine',{p_ticket_id:id});
    if (error || !Array.isArray(data)) throw error||new Error('invalid_response');
    messages=data; renderMessages();
  }
  async function openTicket(id) {
    selectedId=id; messages=[]; renderMessages(); renderTickets();
    try { await loadMessages(id); setStatus('supportListStatus','',false,'list'); }
    catch { selectedId=null; renderMessages(); setStatus('supportListStatus','noTicket',true,'list'); }
  }
  function normalizeDigits(value) { return String(value||'').replace(/\D/g,'').length; }
  function unlockWorkspace() {
    const signedIn=Boolean(session?.user?.id);
    $('supportAuth').hidden=signedIn;
    $('supportWorkspace').hidden=!signedIn;
    if (signedIn) void loadTickets({keepSelection:false}); else { tickets=[]; messages=[]; selectedId=null; renderTickets(); renderMessages(); setStatus('supportGlobalStatus','authRequired',false,'global'); }
  }
  async function handleCreate(event) {
    event.preventDefault();
    if (busy) return;
    const subject=$('supportSubject').value.trim();
    const body=$('supportBody').value.trim();
    if (!$('supportConsent').checked) { setStatus('supportFormStatus','invalidFields',true,'form'); return; }
    if (normalizeDigits(subject+' '+body)>=12) { setStatus('supportFormStatus','invalidIin',true,'form'); return; }
    busy=true; $('supportSubmit').disabled=true; setStatus('supportFormStatus','loading',false,'form');
    try {
      const {data,error}=await client.rpc('lc_support_ticket_create',{p_locale:locale,p_category:$('supportCategory').value,p_subject:subject,p_body:body});
      if (error) {
        if (/limit/i.test(`${error.message} ${error.details||''}`)) throw new Error('limit');
        throw new Error('request');
      }
      const row=Array.isArray(data)?data[0]:data;
      if (!row?.ticket_id) throw new Error('request');
      $('supportTicketForm').reset();
      setStatus('supportFormStatus','created',false,'form');
      selectedId=row.ticket_id;
      await loadTickets({keepSelection:true});
    } catch (error) { setStatus('supportFormStatus',error.message==='limit'?'rateLimit':'sendError',true,'form'); }
    finally { busy=false; $('supportSubmit').disabled=false; }
  }
  async function handleReply(event) {
    event.preventDefault();
    if (busy || !selectedId) return;
    const body=$('supportReply').value.trim();
    if (normalizeDigits(body)>=12) { setStatus('supportListStatus','invalidIin',true,'list'); return; }
    busy=true;
    try {
      const {error}=await client.rpc('lc_support_ticket_reply_mine',{p_ticket_id:selectedId,p_locale:locale,p_body:body});
      if (error) throw error;
      $('supportReplyForm').reset(); setStatus('supportListStatus','sent',false,'list'); await loadTickets({keepSelection:true});
    } catch { setStatus('supportListStatus','sendError',true,'list'); }
    finally { busy=false; }
  }
  async function closeTicket() {
    if (!selectedId || busy || !window.confirm(t('confirmClose'))) return;
    busy=true;
    try { const {error}=await client.rpc('lc_support_ticket_close_mine',{p_ticket_id:selectedId,p_locale:locale}); if(error)throw error; setStatus('supportListStatus','closed',false,'list'); await loadTickets({keepSelection:true}); }
    catch { setStatus('supportListStatus','loadError',true,'list'); }
    finally { busy=false; }
  }
  async function deleteTicket() {
    if (!selectedId || busy || !window.confirm(t('confirmDelete'))) return;
    const id=selectedId; busy=true;
    try { const {error}=await client.rpc('lc_support_ticket_delete_mine',{p_ticket_id:id,p_locale:locale}); if(error)throw error; selectedId=null; messages=[]; setStatus('supportListStatus','deleted',false,'list'); await loadTickets({keepSelection:false}); }
    catch { setStatus('supportListStatus','loadError',true,'list'); }
    finally { busy=false; }
  }
  async function init() {
    renderLocale();
    document.querySelectorAll('[data-locale]').forEach(button=>button.addEventListener('click',()=>{
      locale=button.dataset.locale;
      try { localStorage.setItem('lc_lang',locale); } catch {}
      const url=new URL(location.href); url.searchParams.set('lang',locale); history.replaceState(history.state,'',url);
      renderLocale();
    }));
    $('supportTicketForm').addEventListener('submit',handleCreate);
    $('supportReplyForm').addEventListener('submit',handleReply);
    $('supportRefresh').addEventListener('click',()=>void loadTickets());
    $('supportCloseTicket').addEventListener('click',()=>void closeTicket());
    $('supportDeleteTicket').addEventListener('click',()=>void deleteTicket());
    try {
      const config=window.LEGAL_CASE_CLOUD_CONFIG;
      if (!config || !window.supabase?.createClient) throw new Error('config_unavailable');
      client=window.supabase.createClient(config.projectUrl,config.publishableKey,{auth:{storageKey:config.storageKey,flowType:'pkce',detectSessionInUrl:false}});
      const {data,error}=await client.auth.getSession();
      if (error) throw error;
      session=data.session;
      client.auth.onAuthStateChange((_event,nextSession)=>{ if(session?.user?.id!==nextSession?.user?.id){selectedId=null;tickets=[];messages=[];} session=nextSession; unlockWorkspace(); });
      unlockWorkspace();
    } catch { setStatus('supportGlobalStatus','loadError',true,'global'); $('supportAuth').hidden=false; }
  }
  document.addEventListener('DOMContentLoaded',init);
})();
