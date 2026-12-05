import { evaluateArenaAnswers, getArenaQuestions } from './arena-core.mjs';

(() => {
  'use strict';
  const copy = {
    kk: { skip:'Негізгі мазмұнға өту',language:'Тіл',home:'Басты бет',cases:'Кейстер',academy:'Академия',university:'Оқу бағыттары',account:'Кіру / тіркелу',kicker:'LEGAL CASE · ОҚУ ЖАРЫСЫ',title:'LEGAL ARENA',intro:'Оқу раундтарының форматтарын қарап, құқықтық кейстерді шешуге негізделген жарыстың үлгісін көріңіз.',tagCases:'Құқықтық кейстер',tagFair:'Түсінікті өлшемдер',tagPractice:'Командалық тәжірибе',notice:'Көрсетілім макеті. Мұнда нақты қатысушылар, жарыстар, жарияланымдар немесе рейтингтер қосылмаған. Төмендегі ұпайлар — ойдан алынған мысалдар, бекітілген жарыс ережесі емес.',formatsKicker:'ФОРМАТТАР',formatsTitle:'Оқу раундын таңдаңыз',formatsIntro:'Карточкалар ықтимал сценарийлерді көрсетеді; өтінім қабылдамайды және жауаптарды сақтамайды.',roundKicker:'ЖАТТЫҒУ',roundTitle:'Оқу раундын байқап көріңіз',roundIntro:'Үш сұраққа жауап беріп, түсіндірме алыңыз. Бұл жеке жаттығу, жарыс нәтижесі емес.',roundStart:'Үлгі раундын бастау',roundRestart:'Қайта өту',roundQuestion:'Сұрақ',roundOf:'ішінен',roundCorrect:'Дұрыс. ',roundIncorrect:'Бұл жолы сәйкес келмеді. ',roundNext:'Келесі сұрақ',roundFinish:'Нәтижені көру',roundResult:'Жаттығу аяқталды',roundResultText:'{correct}/{total} дұрыс ({percent}%). Бұл тек жаттығу нәтижесі; ол жіберілмейді және сақталмайды.',scoreKicker:'ЕСЕП МЫСАЛЫ',scoreTitle:'Нәтиже қалай көрсетіледі',scoreIntro:'Ойдан алынған мысалды көру үшін жүгірткіні жылжытыңыз. Мән тек осы бетте қалады және жіберілмейді.',scoreLabel:'Оқу ұпайы',scoreLow:'Үлгі деңгейі: бастапқы',scoreMid:'Үлгі деңгейі: сенімді',scoreHigh:'Үлгі деңгейі: үздік',principlesTitle:'Әділ оқу раундының қағидалары',principle1:'Барлық қатысушыға бірдей бастапқы материал мен уақыт беріледі.',principle2:'Бағалау өлшемдері раунд басталғанға дейін жарияланады.',principle3:'Кері байланыс күшті тұстар мен даму бағыттарын түсіндіреді.',principle4:'Бұл көрсетілім жеке деректерді немесе нақты өтініштерді жинамайды.',about:'Жоба туралы',help:'Көмек',formats:[['01','Кейс-талдау','Берілген жағдайдағы құқықтық мәселені анықтау.'],['02','Командалық кеңес','Рөлдерді бөліп, дәлелді шешім ұсыну.'],['03','Құқықтық навигация','Тиісті норма мен ресми дереккөзді табу.'],['04','Қауіпсіз цифрлық орта','Фишинг пен деректер тәуекелін бағалау.']] },
    ru: { skip:'Перейти к основному содержимому',home:'Главная',cases:'Кейсы',academy:'Академия',university:'Учебные направления',account:'Войти / регистрация',kicker:'LEGAL CASE · УЧЕБНОЕ СОРЕВНОВАНИЕ',title:'LEGAL ARENA',intro:'Изучите форматы учебных раундов и посмотрите, как может выглядеть прозрачная система начисления баллов.',tagCases:'Правовые кейсы',tagFair:'Понятные критерии',tagPractice:'Командная практика',notice:'Демонстрационный макет. Реальные участники, соревнования, публикации и рейтинги здесь не подключены. Баллы ниже — вымышленные примеры, а не утверждённый регламент конкурса.',formatsKicker:'ФОРМАТЫ',formatsTitle:'Выберите учебный раунд',formatsIntro:'Карточки показывают возможные сценарии; они не создают заявки и не сохраняют ответы.',roundKicker:'ПРАКТИКА',roundTitle:'Попробуйте учебный раунд',roundIntro:'Ответьте на три коротких вопроса и получите пояснения. Это личная тренировка, не конкурсный результат.',roundStart:'Начать пример раунда',roundRestart:'Пройти ещё раз',roundQuestion:'Вопрос',roundOf:'из',roundCorrect:'Верно. ',roundIncorrect:'На этот раз ответ не совпал. ',roundNext:'Следующий вопрос',roundFinish:'Посмотреть результат',roundResult:'Тренировка завершена',roundResultText:'Правильных ответов: {correct} из {total} ({percent}%). Это только тренировочный результат; он не отправляется и не сохраняется.',scoreKicker:'ПРИМЕР РАСЧЁТА',scoreTitle:'Как читается результат',scoreIntro:'Используйте ползунок, чтобы посмотреть вымышленный пример. Значение остаётся только на этой странице и не отправляется.',scoreLabel:'Учебный балл',scoreLow:'Примерный уровень: начальный',scoreMid:'Примерный уровень: уверенный',scoreHigh:'Примерный уровень: высокий',principlesTitle:'Принципы честного учебного раунда',principle1:'Одинаковые исходные материалы и время для всех участников.',principle2:'Критерии оценки опубликованы до начала раунда.',principle3:'Обратная связь объясняет сильные стороны и зоны роста.',principle4:'Персональные данные и реальные обращения не собираются этой демонстрацией.',about:'О проекте',help:'Помощь',formats:[['01','Разбор кейса','Определить правовой вопрос в предложенной ситуации.'],['02','Командная консультация','Распределить роли и предложить обоснованное решение.'],['03','Правовая навигация','Найти подходящую норму и официальный источник.'],['04','Цифровая безопасность','Оценить риск фишинга и утечки данных.']] },
    en: { skip:'Skip to main content',home:'Home',cases:'Cases',academy:'Academy',university:'Learning paths',account:'Sign in / register',kicker:'LEGAL CASE · LEARNING COMPETITION',title:'LEGAL ARENA',intro:'Explore learning-round formats and see an example of transparent scoring for legal case practice.',tagCases:'Legal cases',tagFair:'Clear criteria',tagPractice:'Team practice',notice:'Demonstration mockup. Real participants, competitions, submissions, and rankings are not connected. Scores below are fictional examples, not approved competition rules.',formatsKicker:'FORMATS',formatsTitle:'Choose a practice round',formatsIntro:'Cards illustrate possible scenarios; they do not accept entries or save responses.',roundKicker:'PRACTICE',roundTitle:'Try a practice round',roundIntro:'Answer three short questions and read the explanations. This is individual practice, not a competition result.',roundStart:'Start a sample round',roundRestart:'Try again',roundQuestion:'Question',roundOf:'of',roundCorrect:'Correct. ',roundIncorrect:'Not quite. ',roundNext:'Next question',roundFinish:'View result',roundResult:'Practice complete',roundResultText:'Correct answers: {correct} of {total} ({percent}%). This is practice only; it is not submitted or saved.',scoreKicker:'SAMPLE CALCULATION',scoreTitle:'Reading a result',scoreIntro:'Move the slider to view a fictional example. The value stays on this page and is not submitted.',scoreLabel:'Practice score',scoreLow:'Sample level: starting',scoreMid:'Sample level: confident',scoreHigh:'Sample level: strong',principlesTitle:'Fair practice-round principles',principle1:'All participants receive the same source material and time.',principle2:'Scoring criteria are published before the round begins.',principle3:'Feedback explains strengths and areas to improve.',principle4:'This demo collects no personal data or real requests.',about:'About',help:'Help',formats:[['01','Case analysis','Identify the legal issue in a provided scenario.'],['02','Team consultation','Assign roles and propose a reasoned response.'],['03','Legal navigation','Find a relevant rule and an official source.'],['04','Digital safety','Assess phishing and data exposure risks.']] }
  };
  copy.ru.language = 'Язык';
  copy.en.language = 'Language';
  const locale = () => new URLSearchParams(location.search).get('lang') || document.documentElement.lang || 'ru';
  let lang = Object.hasOwn(copy, locale()) ? locale() : 'ru';
  let roundIndex = -1;
  let answers = [];
  const setLocale = value => {
    if (!Object.hasOwn(copy, value)) return;
    lang = value;
    document.documentElement.lang = value;
    const url = new URL(location.href);
    url.searchParams.set('lang', value);
    history.replaceState(history.state, '', url);
    try { localStorage.setItem('lc_lang', value); } catch {}
    const languageGroup = document.getElementById('arenaLanguageSwitch');
    if (languageGroup) languageGroup.setAttribute('aria-label', copy[lang].language);
    for (const node of document.querySelectorAll('[data-arena-copy]')) {
      const key = node.dataset.arenaCopy;
      if (copy[lang][key]) node.textContent = copy[lang][key];
    }
    document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    const home = document.querySelector('.academy-brand');
    if (home) home.href = lang === 'en' ? 'en.html' : `index.html?lang=${lang}`;
    for (const link of document.querySelectorAll('.academy-nav a[href], .academy-footer a[href]')) {
      const href = link.getAttribute('href');
      if (/^(index\.html|cloud-auth\.html)(\?|$)/.test(href)) link.href = `${href.split('?')[0]}?lang=${lang}`;
    }
    renderFormats();
    renderScore();
    renderRound();
  };
  function renderFormats() {
    const grid = document.getElementById('arenaFormats');
    if (!grid) return;
    grid.replaceChildren(...copy[lang].formats.map(([number, title, description]) => {
      const card = document.createElement('article'); card.className = 'arena-format-card';
      const order = document.createElement('span'); order.textContent = number;
      const heading = document.createElement('h3'); heading.textContent = title;
      const body = document.createElement('p'); body.textContent = description;
      card.append(order, heading, body); return card;
    }));
  }
  function renderScore() {
    const input = document.getElementById('arenaScoreInput');
    if (!input) return;
    const value = Number(input.value);
    document.getElementById('arenaScoreOutput').value = String(value);
    document.getElementById('arenaScoreMeter').style.width = `${value}%`;
    document.getElementById('arenaScoreStatus').textContent = value < 40 ? copy[lang].scoreLow : value < 75 ? copy[lang].scoreMid : copy[lang].scoreHigh;
  }
  function startRound() {
    roundIndex = 0;
    answers = [];
    document.getElementById('arenaRoundStart').hidden = true;
    document.getElementById('arenaRoundResult').hidden = true;
    document.getElementById('arenaRoundPlay').hidden = false;
    renderRound();
    document.getElementById('arenaRoundQuestion').focus();
  }
  function renderRound() {
    const play = document.getElementById('arenaRoundPlay');
    if (!play || play.hidden || roundIndex < 0) return;
    const question = getArenaQuestions(lang)[roundIndex];
    if (!question) {
      const result = evaluateArenaAnswers(answers, lang);
      play.hidden = true;
      const resultPanel = document.getElementById('arenaRoundResult');
      resultPanel.hidden = false;
      document.getElementById('arenaRoundResultTitle').textContent = copy[lang].roundResult;
      document.getElementById('arenaRoundResultText').textContent = copy[lang].roundResultText
        .replace('{correct}', String(result.correct)).replace('{total}', String(result.total)).replace('{percent}', String(result.percent));
      return;
    }
    document.getElementById('arenaRoundProgress').textContent = `${copy[lang].roundQuestion} ${roundIndex + 1} ${copy[lang].roundOf} ${getArenaQuestions(lang).length}`;
    document.getElementById('arenaRoundQuestion').textContent = question.prompt;
    const choices = document.getElementById('arenaRoundChoices');
    choices.replaceChildren(...question.choices.map((label, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'arena-round-choice';
      button.textContent = label;
      button.addEventListener('click', () => chooseAnswer(index));
      return button;
    }));
    const feedback = document.getElementById('arenaRoundFeedback');
    feedback.hidden = answers[roundIndex] === undefined;
    feedback.textContent = answers[roundIndex] === undefined ? '' : `${answers[roundIndex] === question.correct ? copy[lang].roundCorrect : copy[lang].roundIncorrect}${question.explanation}`;
    choices.querySelectorAll('button').forEach((button, index) => {
      button.disabled = answers[roundIndex] !== undefined;
      button.setAttribute('aria-pressed', String(answers[roundIndex] === index));
    });
    const next = document.getElementById('arenaRoundNext');
    next.hidden = answers[roundIndex] === undefined;
    next.textContent = roundIndex === getArenaQuestions(lang).length - 1 ? copy[lang].roundFinish : copy[lang].roundNext;
  }
  function chooseAnswer(index) {
    if (answers[roundIndex] !== undefined) return;
    answers[roundIndex] = index;
    renderRound();
    document.getElementById('arenaRoundNext').focus();
  }
  function advanceRound() {
    roundIndex += 1;
    renderRound();
    if (!document.getElementById('arenaRoundPlay').hidden) document.getElementById('arenaRoundQuestion').focus();
    else document.getElementById('arenaRoundResultTitle').focus();
  }
  function restartRound() {
    document.getElementById('arenaRoundResult').hidden = true;
    document.getElementById('arenaRoundStart').hidden = false;
    document.getElementById('arenaRoundStart').focus();
    roundIndex = -1;
    answers = [];
  }
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLocale(button.dataset.lang)));
  document.getElementById('arenaScoreInput')?.addEventListener('input', renderScore);
  document.getElementById('arenaRoundStart')?.addEventListener('click', startRound);
  document.getElementById('arenaRoundNext')?.addEventListener('click', advanceRound);
  document.getElementById('arenaRoundRestart')?.addEventListener('click', restartRound);
  setLocale(lang);
})();
