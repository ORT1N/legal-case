import { selectDailyQuestion } from './home-question-core.mjs';

const root = document.documentElement;
const section = document.getElementById('homeQuestionOfDay');
if (!section) throw new Error('Daily question section is missing');

const copy = {
  kk: { title: 'Күн сұрағы', prompt: '«{term}» нені білдіреді?', note: 'Оқу сұрағы · анықтамалар LEGAL CODE сөздігінен алынған.', correct: 'Дұрыс.', incorrect: 'Әзірге дұрыс емес. Дұрыс анықтама:', link: 'Құқықтық ұғымдарды ашу', unavailable: 'Бүгінгі сұрақты жүктеу мүмкін болмады.' },
  ru: { title: 'Вопрос дня', prompt: 'Что означает «{term}»?', note: 'Учебный вопрос · определения взяты из словаря LEGAL CODE.', correct: 'Верно.', incorrect: 'Пока неверно. Правильное определение:', link: 'Открыть правовые понятия', unavailable: 'Не удалось загрузить вопрос дня.' },
  en: { title: 'Question of the day', prompt: 'What does “{term}” mean?', note: 'Learning question · definitions come from the LEGAL CODE glossary.', correct: 'Correct.', incorrect: 'Not quite. The correct definition is:', link: 'Explore legal concepts', unavailable: 'The question of the day could not be loaded.' }
};
let selectedAnswer = null;
let activeLocale = locale();

function locale() {
  const language = root.lang.toLowerCase().slice(0, 2);
  return ['kk', 'ru', 'en'].includes(language) ? language : 'kk';
}

function render() {
  const lang = locale();
  const text = copy[lang];
  const glossary = window.LEGAL_CASE_GLOSSARY;
  const day = Math.floor(Date.now() / 86400000);
  const question = selectDailyQuestion(glossary, day, lang);
  section.querySelector('[data-question-title]').textContent = text.title;
  const prompt = section.querySelector('[data-question-prompt]');
  const choices = section.querySelector('[data-question-choices]');
  const feedback = section.querySelector('[data-question-feedback]');
  const link = section.querySelector('[data-question-link]');
  const note = section.querySelector('[data-question-note]');
  link.textContent = text.link;
  note.textContent = text.note;
  choices.replaceChildren();

  if (!question) {
    prompt.textContent = text.unavailable;
    feedback.textContent = '';
    link.hidden = true;
    return;
  }

  link.hidden = false;
  prompt.textContent = text.prompt.replace('{term}', question.term);
  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option;
    button.disabled = selectedAnswer !== null;
    if (selectedAnswer !== null) {
      button.setAttribute('aria-pressed', String(selectedAnswer === index));
      if (index === question.correctIndex) button.dataset.result = 'correct';
      else if (selectedAnswer === index) button.dataset.result = 'wrong';
    }
    button.addEventListener('click', () => {
      if (selectedAnswer !== null) return;
      selectedAnswer = index;
      render();
      section.querySelector('[data-question-feedback]').focus();
    });
    choices.append(button);
  });

  feedback.tabIndex = -1;
  feedback.textContent = selectedAnswer === null ? '' :
    `${selectedAnswer === question.correctIndex ? text.correct : text.incorrect} ${question.definition}`;
}

new MutationObserver(() => {
  const nextLocale = locale();
  if (nextLocale !== activeLocale) {
    activeLocale = nextLocale;
    selectedAnswer = null;
  }
  render();
}).observe(root, { attributes: true, attributeFilter: ['lang'] });
render();
