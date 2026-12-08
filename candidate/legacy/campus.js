import { getCampusContent, getCampusFeedback, campusLanguages } from './campus-core.mjs';

const requestedLanguage = new URLSearchParams(location.search).get('lang');
const language = campusLanguages.includes(requestedLanguage) ? requestedLanguage : 'ru';
const copy = getCampusContent(language);
const root = document.documentElement;
root.lang = language;
document.title = copy.pageTitle;
const description = document.querySelector('meta[name="description"]');
if (description) description.content = copy.pageDescription;

document.querySelectorAll('[data-campus-copy]').forEach((element) => {
  const key = element.dataset.campusCopy;
  if (typeof copy[key] === 'string') element.textContent = copy[key];
});
document.querySelectorAll('[data-campus-choice]').forEach((element) => {
  const key = element.dataset.campusChoice;
  if (typeof copy[key] === 'string') element.textContent = copy[key];
});
document.querySelectorAll('[data-campus-aria]').forEach((element) => {
  const key = element.dataset.campusAria;
  if (typeof copy[key] === 'string') element.setAttribute('aria-label', copy[key]);
});
document.querySelectorAll('.campus-lang').forEach((link) => {
  if (link.lang === language) link.setAttribute('aria-current', 'page');
  else link.removeAttribute('aria-current');
});
document.querySelector('.campus-choices')?.setAttribute('aria-label', copy.question);

const feedbackPanel = document.getElementById('campusFeedback');
const feedbackText = document.getElementById('campusFeedbackText');
const choices = [...document.querySelectorAll('[data-choice]')];
for (const choice of choices) {
  choice.addEventListener('click', () => {
    for (const button of choices) button.setAttribute('aria-pressed', String(button === choice));
    feedbackText.textContent = getCampusFeedback(choice.dataset.choice, language);
    feedbackPanel.hidden = false;
    feedbackPanel.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

document.getElementById('campusReset')?.addEventListener('click', () => {
  for (const button of choices) button.setAttribute('aria-pressed', 'false');
  feedbackPanel.hidden = true;
  feedbackText.textContent = '';
  choices[0]?.focus();
});
