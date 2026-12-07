import { filterLegalSources, isOfficialLegalSource, listLegalSources } from './legal-index-core.mjs';
import { buildAssessment, buildAssessmentByIds, clearAssessmentHistory, findComparableAssessmentResults, readAssessmentHistory, saveAssessmentHistory, scoreAssessment } from './legal-index-assessment.mjs';

(() => {
  'use strict';
  const root = document.documentElement;
  const text = {
    kk: {
      pageTitle: 'LEGAL INDEX · Ресми құқықтық ресурстар', description: 'Қазақстандағы ресми құқықтық ақпарат пен мемлекеттік қызметтерге арналған сілтемелер.', navLabel: 'Негізгі навигация', langLabel: 'Тіл', searchRegion: 'Ресми ресурстарды іздеу', resultsRegion: 'Ресми ресурстар тізімі', skip: 'Негізгі мазмұнға өту', navIndex: 'Ресми құқықтық ресурстар', navShield: 'Цифрлық қауіпсіздік', kicker: 'LEGAL INDEX · ҚАЗАҚСТАН', title: 'Ресми құқықтық ресурстар', intro: 'Заңнама мен мемлекеттік құқықтық қызметтерді бастапқы ресми дереккөздерден іздеңіз.', notice: 'Сілтемелер LEGAL CASE-тен тыс ресми сайттарға апарады. Сол сайттарда жіберілетін мәліметтерді сол қызмет иесі өңдейді. LEGAL CASE өтініш қабылдамайды.', searchLabel: 'Ресурстардан іздеу', searchPlaceholder: 'Мысалы: заң, өтініш, киберқауіпсіздік', categoryLabel: 'Санат', categoryAll: 'Барлық санаттар', categoryLaw: 'Заңнама', categoryServices: 'Мемлекеттік қызметтер', categoryRights: 'Құқықтар мен қорғау', categorySafety: 'Цифрлық қауіпсіздік', resultCount: '{count} ресми ресурс', open: 'Ресурсты ресми сайтта ашу', empty: 'Сәйкес ресурс табылмады. Іздеу сөзін немесе санатты өзгертіңіз.', hostLabel: 'Ресми сайт', sourceNote: 'Бұл каталог — бағыттау құралы. Ақпараттың қолжетімділігі мен өзектілігін ресурс иесінен тексеріңіз.', categories: { law: 'Заңнама', 'public-services': 'Мемлекеттік қызметтер', rights: 'Құқықтар мен қорғау', 'digital-safety': 'Цифрлық қауіпсіздік' }
    },
    ru: {
      pageTitle: 'LEGAL INDEX · Официальные правовые ресурсы', description: 'Ссылки на официальные правовые источники и государственные услуги Казахстана.', navLabel: 'Основная навигация', langLabel: 'Язык', searchRegion: 'Поиск официальных ресурсов', resultsRegion: 'Список официальных ресурсов', skip: 'Перейти к содержимому', navIndex: 'Правовые ресурсы', navShield: 'Цифровая безопасность', kicker: 'LEGAL INDEX · КАЗАХСТАН', title: 'Официальные правовые ресурсы', intro: 'Ищите законодательство и государственные правовые сервисы в первоисточниках.', notice: 'Ссылки ведут на официальные сайты за пределами LEGAL CASE. Данные, которые вы отправите этим сервисам, обрабатываются их операторами. LEGAL CASE обращения не принимает.', searchLabel: 'Поиск по ресурсам', searchPlaceholder: 'Например: закон, обращение, кибербезопасность', categoryLabel: 'Категория', categoryAll: 'Все категории', categoryLaw: 'Законодательство', categoryServices: 'Государственные сервисы', categoryRights: 'Права и защита', categorySafety: 'Цифровая безопасность', resultCount: 'Официальных ресурсов: {count}', open: 'Открыть официальный ресурс', empty: 'Ничего не найдено. Измените запрос или категорию.', hostLabel: 'Официальный сайт', sourceNote: 'Это каталог ссылок, а не правовая консультация. Доступность и актуальность сведений проверяйте у владельца ресурса.', categories: { law: 'Законодательство', 'public-services': 'Государственные сервисы', rights: 'Права и защита', 'digital-safety': 'Цифровая безопасность' }
    },
    en: {
      pageTitle: 'LEGAL INDEX · Official legal resources', description: 'Links to official legal information and public services in Kazakhstan.', navLabel: 'Primary navigation', langLabel: 'Language', searchRegion: 'Search official resources', resultsRegion: 'Official resources list', skip: 'Skip to main content', navIndex: 'Legal resources', navShield: 'Digital safety', kicker: 'LEGAL INDEX · KAZAKHSTAN', title: 'Official legal resources', intro: 'Find legislation and public legal services at their official source.', notice: 'Links take you to official websites outside LEGAL CASE. Information you submit there is handled by those service operators. LEGAL CASE does not receive petitions.', searchLabel: 'Search resources', searchPlaceholder: 'For example: legislation, petition, cyber safety', categoryLabel: 'Category', categoryAll: 'All categories', categoryLaw: 'Legislation', categoryServices: 'Public services', categoryRights: 'Rights and protection', categorySafety: 'Digital safety', resultCount: '{count} official resources', open: 'Open official resource', empty: 'No matching resource. Change the search or category.', hostLabel: 'Official website', sourceNote: 'This is a link directory, not legal advice. Check availability and current information with the resource owner.', categories: { law: 'Legislation', 'public-services': 'Public services', rights: 'Rights and protection', 'digital-safety': 'Digital safety' }
    }
  };
  const assessmentPrivacyText = {
    kk: { consent: 'Нәтижелер мен сол жарияланған кейстердің ID нөмірлерін тек осы браузерде сақтау; жауаптар сақталмайды.', startFirst: 'Алдымен бастапқы тексеруден өтіңіз. Салыстыру бірдей сұрақтар жиынын пайдаланады.' },
    ru: { consent: 'Сохранять результаты и ID использованных опубликованных кейсов только в этом браузере; ответы не сохраняются.', startFirst: 'Сначала пройдите начальную проверку. Для сравнения используется тот же набор вопросов.' },
    en: { consent: 'Save results and IDs of the published cases used in this browser only; answers are not saved.', startFirst: 'Take the starting check first. The comparison uses the same question set.' }
  };
  const assessmentText = {
    kk: { assessmentKicker: 'Оқу үшін өзін-өзі тексеру', assessmentTitle: 'Практикалық кейстер арқылы біліміңізді тексеріңіз', assessmentIntro: 'Жарияланған оқу кейстерінен 10 сұрақ. Нәтиже оқу бағытын таңдауға арналған, заңгерлік біліктіліктің бағасы немесе ресми емтихан емес.', assessmentEntry: 'Бастапқы тексеру', assessmentFinal: 'Қорытынды тексеру', assessmentHistoryConsent: 'Нәтижелер мен салыстыру тарихын тек осы браузерде сақтау', quizSubmit: 'Нәтижені көру', quizCancel: 'Тоқтату', quizQuestion: 'Сұрақ {number} / {total}', quizNeedAnswers: 'Жалғастыру үшін әр сұраққа жауап беріңіз.', resultTitle: 'Өзін-өзі тексеру нәтижесі', resultScore: 'Оқу бағдары: {score} / 100 · {correct} / {total} дұрыс', resultDisclaimer: 'Бұл қысқа оқу жаттығуы заңгерлік сауаттылықты толық өлшемейді және ресми қорытынды болып саналмайды.', resultWeak: 'Қайталауға ұсынылатын бағыттар', resultGood: 'Жақсы нәтиже. Келесіде басқа сұрақтар жиынтығын байқап көріңіз.', resultSaved: 'Нәтиже осы браузерде сақталды.', resultNotSaved: 'Нәтиже сақталмады. Браузерде сақтау қолжетімсіз болуы мүмкін.', historyTitle: 'Осы браузердегі нәтижелер', historyEmpty: 'Сақталған нәтижелер әзірге жоқ.', historyEntry: 'Бастапқы', historyFinal: 'Қорытынды', historyCompare: 'Өзгеріс: {change} ұпай', historyClear: 'Тарихты өшіру', historyCleared: 'Осы браузердегі тарих өшірілді.', historyConsentRequired: 'Тарихты сақтау үшін құсбелгіні қосыңыз.', category: { labor: 'Еңбек құқығы', civil: 'Азаматтық құқық', consumer: 'Тұтынушылар құқығы', digital: 'Цифрлық құқық', admin: 'Әкімшілік құқық', criminal: 'Қылмыстық құқық', constitutional: 'Конституциялық құқық', roman: 'Рим құқығы', business: 'Бизнес құқығы', environment: 'Экологиялық құқық', family: 'Отбасы құқығы', international: 'Халықаралық құқық', ip: 'Зияткерлік меншік құқығы', land: 'Жер құқығы', procedure: 'Процестік құқық', tax: 'Салық құқығы' } },
    ru: { assessmentKicker: 'Самопроверка для обучения', assessmentTitle: 'Проверьте знания на практических кейсах', assessmentIntro: '10 вопросов из опубликованных учебных кейсов. Результат помогает выбрать направление занятий и не является оценкой юридической квалификации или официальным экзаменом.', assessmentEntry: 'Начальная проверка', assessmentFinal: 'Итоговая проверка', assessmentHistoryConsent: 'Сохранять результаты и историю сравнений только в этом браузере', quizSubmit: 'Показать результат', quizCancel: 'Остановить', quizQuestion: 'Вопрос {number} из {total}', quizNeedAnswers: 'Ответьте на каждый вопрос, чтобы продолжить.', resultTitle: 'Результат самопроверки', resultScore: 'Учебный ориентир: {score} из 100 · правильных ответов: {correct} из {total}', resultDisclaimer: 'Короткая учебная проверка не измеряет юридическую грамотность полностью и не является официальным заключением.', resultWeak: 'Темы для повторения', resultGood: 'Хороший результат. Попробуйте другой набор вопросов в следующий раз.', resultSaved: 'Результат сохранён в этом браузере.', resultNotSaved: 'Не удалось сохранить результат. Возможно, браузер запретил локальное хранение.', historyTitle: 'Результаты в этом браузере', historyEmpty: 'Сохранённых результатов пока нет.', historyEntry: 'Начальная', historyFinal: 'Итоговая', historyCompare: 'Изменение: {change} балл.', historyClear: 'Очистить историю', historyCleared: 'История в этом браузере очищена.', historyConsentRequired: 'Чтобы хранить историю, включите флажок согласия.', category: { labor: 'Трудовое право', civil: 'Гражданское право', consumer: 'Права потребителей', digital: 'Цифровое право', admin: 'Административное право', criminal: 'Уголовное право', constitutional: 'Конституционное право', roman: 'Римское право', business: 'Предпринимательское право', environment: 'Экологическое право', family: 'Семейное право', international: 'Международное право', ip: 'Интеллектуальная собственность', land: 'Земельное право', procedure: 'Процессуальное право', tax: 'Налоговое право' } },
    en: { assessmentKicker: 'Learning self-check', assessmentTitle: 'Check your knowledge with practice cases', assessmentIntro: '10 questions from published learning cases. The result can guide further study; it is not a legal qualification score or an official exam.', assessmentEntry: 'Starting check', assessmentFinal: 'Final check', assessmentHistoryConsent: 'Save results and comparison history in this browser only', quizSubmit: 'Show result', quizCancel: 'Stop', quizQuestion: 'Question {number} of {total}', quizNeedAnswers: 'Answer every question before continuing.', resultTitle: 'Self-check result', resultScore: 'Learning snapshot: {score} / 100 · {correct} / {total} correct', resultDisclaimer: 'This short learning exercise does not fully measure legal literacy and is not an official assessment.', resultWeak: 'Topics to review', resultGood: 'Good result. Try a different question set next time.', resultSaved: 'Result saved in this browser.', resultNotSaved: 'The result could not be saved. Local browser storage may be unavailable.', historyTitle: 'Results in this browser', historyEmpty: 'No saved results yet.', historyEntry: 'Starting', historyFinal: 'Final', historyCompare: 'Change: {change} points', historyClear: 'Clear history', historyCleared: 'Browser history cleared.', historyConsentRequired: 'Enable the consent checkbox to save history.', category: { labor: 'Employment law', civil: 'Civil law', consumer: 'Consumer rights', digital: 'Digital law', admin: 'Administrative law', criminal: 'Criminal law', constitutional: 'Constitutional law', roman: 'Roman law', business: 'Business law', environment: 'Environmental law', family: 'Family law', international: 'International law', ip: 'Intellectual property', land: 'Land law', procedure: 'Procedural law', tax: 'Tax law' } }
  };
  const assessment = document.getElementById('assessmentQuiz');
  const assessmentResult = document.getElementById('assessmentResult');
  const assessmentConsent = document.getElementById('assessmentHistoryConsent');
  const assessmentHistoryStatus = document.getElementById('assessmentHistoryStatus');
  let activeQuestions = [];
  let activeKind = 'entry';
  let activeAnswers = [];
  let entryQuestionIds = [];

  function browserStorage() {
    try { return window.localStorage; } catch { return null; }
  }

  function renderAssessmentCopy(words) {
    document.querySelectorAll('[data-assessment-copy]').forEach(element => {
      const value = words[element.dataset.assessmentCopy];
      if (typeof value === 'string') element.textContent = value;
    });
  }

  function renderAssessmentHistory(words, locale) {
    assessmentHistoryStatus.replaceChildren();
    if (!assessmentConsent.checked) return;
    const storage = browserStorage();
    if (!storage) { assessmentHistoryStatus.textContent = words.resultNotSaved; return; }
    const history = readAssessmentHistory(storage);
    const title = document.createElement('strong');
    title.textContent = words.historyTitle;
    const list = document.createElement('ul');
    for (const record of history) {
      const row = document.createElement('li');
      const date = new Date(record.at);
      const label = record.kind === 'entry' ? words.historyEntry : words.historyFinal;
      row.textContent = `${label} · ${date.toLocaleDateString(locale === 'kk' ? 'kk-KZ' : locale === 'en' ? 'en' : 'ru')} · ${record.score}/100`;
      list.append(row);
    }
    if (!history.length) {
      const row = document.createElement('li');
      row.textContent = words.historyEmpty;
      list.append(row);
    }
    const comparison = findComparableAssessmentResults(history);
    if (comparison) {
      const compare = document.createElement('li');
      compare.textContent = words.historyCompare.replace('{change}', String(comparison.change));
      list.append(compare);
    }
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'legal-index-button legal-index-button-secondary';
    clear.textContent = words.historyClear;
    clear.addEventListener('click', () => {
      clearAssessmentHistory(storage);
      assessmentHistoryStatus.textContent = words.historyCleared;
    });
    assessmentHistoryStatus.append(title, list, clear);
  }

  function startAssessment(kind, locale) {
    const cases = Array.isArray(window.INITIAL_CASES) ? window.INITIAL_CASES : [];
    const words = assessmentText[locale] || assessmentText.ru;
    activeKind = kind;
    const history = assessmentConsent.checked ? readAssessmentHistory(browserStorage()) : [];
    const savedEntry = [...history].reverse().find(item => item.kind === 'entry' && Array.isArray(item.questionIds) && item.questionIds.length === 10);
    const questionIds = kind === 'final' ? (entryQuestionIds.length === 10 ? entryQuestionIds : savedEntry?.questionIds) : null;
    if (kind === 'final' && !questionIds) {
      assessmentHistoryStatus.textContent = assessmentPrivacyText[locale].startFirst;
      return;
    }
    activeQuestions = questionIds
      ? buildAssessmentByIds(cases, window.LEGAL_CASE_EN_TRANSLATIONS, locale, questionIds)
      : buildAssessment(cases, window.LEGAL_CASE_EN_TRANSLATIONS, locale, Math.random, 10);
    if (kind === 'entry') entryQuestionIds = [];
    if (activeQuestions.length !== 10) {
      assessmentHistoryStatus.textContent = words.resultNotSaved;
      return;
    }
    activeAnswers = Array(activeQuestions.length).fill(null);
    assessmentResult.hidden = true;
    assessment.hidden = false;
    if (!activeQuestions.length) {
      assessment.textContent = (assessmentText[locale] || assessmentText.ru).assessmentIntro;
      return;
    }
    drawAssessment(locale);
    assessment.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function drawAssessment(locale) {
    const words = assessmentText[locale] || assessmentText.ru;
    assessment.replaceChildren();
    const form = document.createElement('form');
    const heading = document.createElement('h3');
    heading.textContent = activeKind === 'entry' ? words.assessmentEntry : words.assessmentFinal;
    form.append(heading);
    activeQuestions.forEach((question, index) => {
      const fieldset = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = words.quizQuestion.replace('{number}', String(index + 1)).replace('{total}', String(activeQuestions.length));
      const title = document.createElement('p');
      title.textContent = question.title;
      const prompt = document.createElement('p');
      prompt.textContent = question.prompt;
      fieldset.append(legend, title, prompt);
      question.options.forEach((option, optionIndex) => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `assessment-${index}`;
        input.value = String(optionIndex);
        input.checked = activeAnswers[index] === optionIndex;
        input.addEventListener('change', () => { activeAnswers[index] = optionIndex; });
        label.append(input, document.createTextNode(option));
        fieldset.append(label);
      });
      form.append(fieldset);
    });
    const actions = document.createElement('div');
    actions.className = 'legal-index-assessment-actions';
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'legal-index-button';
    submit.textContent = words.quizSubmit;
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'legal-index-button legal-index-button-secondary';
    cancel.textContent = words.quizCancel;
    cancel.addEventListener('click', () => { assessment.hidden = true; activeQuestions = []; activeAnswers = []; });
    actions.append(submit, cancel);
    const message = document.createElement('p');
    message.className = 'legal-index-meta';
    message.setAttribute('role', 'status');
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (activeAnswers.some(answer => answer === null)) { message.textContent = words.quizNeedAnswers; return; }
      showAssessmentResult(locale);
    });
    form.append(actions, message);
    assessment.append(form);
  }

  function showAssessmentResult(locale) {
    const words = assessmentText[locale] || assessmentText.ru;
    const outcome = scoreAssessment(activeQuestions, activeAnswers);
    if (activeKind === 'entry') entryQuestionIds = activeQuestions.map(question => question.id);
    assessment.hidden = true;
    assessmentResult.replaceChildren();
    assessmentResult.hidden = false;
    const heading = document.createElement('h3');
    heading.textContent = words.resultTitle;
    const score = document.createElement('p');
    score.className = 'legal-index-assessment-score';
    score.textContent = words.resultScore.replace('{score}', String(outcome.score)).replace('{correct}', String(outcome.correct)).replace('{total}', String(outcome.total));
    const disclaimer = document.createElement('p');
    disclaimer.textContent = words.resultDisclaimer;
    assessmentResult.append(heading, score, disclaimer);
    if (outcome.weakCategories.length) {
      const weakTitle = document.createElement('h4');
      weakTitle.textContent = words.resultWeak;
      const list = document.createElement('ul');
      for (const category of outcome.weakCategories) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `cases.html?category=${encodeURIComponent(category)}`;
        link.textContent = words.category[category] || category;
        item.append(link);
        list.append(item);
      }
      assessmentResult.append(weakTitle, list);
    } else {
      const good = document.createElement('p');
      good.textContent = words.resultGood;
      assessmentResult.append(good);
    }
    if (assessmentConsent.checked) {
      const saved = saveAssessmentHistory(browserStorage(), { kind: activeKind, score: outcome.score, language: locale, questionIds: activeQuestions.map(question => question.id) });
      const notice = document.createElement('p');
      notice.className = 'legal-index-meta';
      notice.textContent = saved ? words.resultSaved : words.resultNotSaved;
      assessmentResult.append(notice);
      renderAssessmentHistory(words, locale);
    }
    assessmentResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    activeQuestions = [];
    activeAnswers = [];
  }

  document.getElementById('assessmentEntry')?.addEventListener('click', () => startAssessment('entry', Object.hasOwn(assessmentText, root.lang) ? root.lang : 'ru'));
  document.getElementById('assessmentFinal')?.addEventListener('click', () => startAssessment('final', Object.hasOwn(assessmentText, root.lang) ? root.lang : 'ru'));
  assessmentConsent?.addEventListener('change', () => {
    const locale = Object.hasOwn(assessmentText, root.lang) ? root.lang : 'ru';
    if (assessmentConsent.checked && !browserStorage()) { assessmentHistoryStatus.textContent = assessmentText[locale].resultNotSaved; return; }
    renderAssessmentHistory(assessmentText[locale], locale);
  });

  const search = document.getElementById('legalIndexSearch');
  const category = document.getElementById('legalIndexCategory');
  const results = document.getElementById('legalIndexResults');
  const status = document.getElementById('legalIndexStatus');
  const empty = document.getElementById('legalIndexEmpty');

  function t(key) {
    return (text[root.lang] || text.ru)[key];
  }

  function draw() {
    const locale = Object.hasOwn(text, root.lang) ? root.lang : 'ru';
    const words = text[locale];
    renderAssessmentCopy(assessmentText[locale] || assessmentText.ru);
    document.querySelector('[data-assessment-copy="assessmentHistoryConsent"]')?.replaceChildren(document.createTextNode(assessmentPrivacyText[locale].consent));
    if (assessmentConsent.checked) renderAssessmentHistory(assessmentText[locale] || assessmentText.ru, locale);
    if (activeQuestions.length) { activeQuestions = []; activeAnswers = []; assessment.hidden = true; }
    document.title = words.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', words.description);
    document.querySelectorAll('[data-index-copy]').forEach(element => {
      const value = words[element.dataset.indexCopy];
      if (typeof value === 'string') element.textContent = value;
    });
    document.querySelectorAll('[data-index-aria]').forEach(element => {
      const value = words[element.dataset.indexAria];
      if (typeof value === 'string') element.setAttribute('aria-label', value);
    });
    document.querySelectorAll('[data-index-copy-placeholder]').forEach(element => {
      const value = words[element.dataset.indexCopyPlaceholder];
      if (typeof value === 'string') element.setAttribute('placeholder', value);
    });
    const currentCategory = category.value;
    const categoryLabels = [words.categoryAll, words.categoryLaw, words.categoryServices, words.categoryRights, words.categorySafety];
    [...category.options].forEach((option, index) => { option.textContent = categoryLabels[index]; });
    category.value = currentCategory;

    const entries = filterLegalSources(search.value, category.value, locale);
    results.replaceChildren();
    for (const entry of entries) {
      if (!isOfficialLegalSource(entry.href)) continue;
      const card = document.createElement('article');
      card.className = 'legal-index-card';
      const group = document.createElement('p');
      group.className = 'legal-index-host';
      group.textContent = `${words.categories[entry.category]} · ${words.hostLabel}: ${entry.host}`;
      const heading = document.createElement('h2');
      heading.textContent = entry.title[locale];
      const description = document.createElement('p');
      description.textContent = entry.description[locale];
      const link = document.createElement('a');
      link.href = entry.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = words.open;
      card.append(group, heading, description, link);
      results.append(card);
    }
    status.textContent = words.resultCount.replace('{count}', String(results.childElementCount));
    empty.hidden = results.childElementCount > 0;
    empty.textContent = words.empty;
  }

  search.addEventListener('input', draw);
  category.addEventListener('change', draw);
  document.querySelectorAll('.lang-btn[data-lang]').forEach(button => button.addEventListener('click', () => {
    root.lang = button.dataset.lang;
    draw();
  }));
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['lang'] });
  draw();
})();
