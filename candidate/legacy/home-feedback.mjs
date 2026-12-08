const KEY = 'lc_home_feedback_v1';

function start() {
  const status = document.getElementById('homeFeedbackStatus');
  const buttons = [...document.querySelectorAll('[data-home-feedback]')];
  if (!status || !buttons.length) return;

  const copy = {
    kk: ['Жауабыңыз осы құрылғыда сақталды.', 'Сақтау мүмкін болмады.'],
    ru: ['Ответ сохранён на этом устройстве.', 'Не удалось сохранить ответ.'],
    en: ['Your answer was saved on this device.', 'Could not save your answer.']
  };
  const locale = () => copy[document.documentElement.lang] ? document.documentElement.lang : 'kk';

  let selected = '';
  try { selected = localStorage.getItem(KEY) || ''; } catch {}
  for (const button of buttons) {
    const value = button.dataset.homeFeedback;
    button.setAttribute('aria-pressed', String(value === selected));
    button.addEventListener('click', () => {
      try {
        localStorage.setItem(KEY, value);
        selected = value;
        status.textContent = copy[locale()][0];
        for (const item of buttons) item.setAttribute('aria-pressed', String(item.dataset.homeFeedback === selected));
      } catch { status.textContent = copy[locale()][1]; }
    });
  }
  if (selected) status.textContent = copy[locale()][0];
  new MutationObserver(() => {
    if (selected) status.textContent = copy[locale()][0];
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
else start();
