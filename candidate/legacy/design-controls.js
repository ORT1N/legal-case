(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const panel = document.querySelector('.lc-settings-panel');
  if (!panel) return;

  const read = (key, fallback) => {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  };
  const write = (key, value) => {
    try {
      localStorage.setItem(key, value);
      localStorage.setItem('lc_design_preferences_updated_at', String(Date.now()));
    } catch { /* Settings remain usable for this page. */ }
  };
  const language = () => root.lang === 'en' ? 'en' : root.lang === 'kk' ? 'kk' : 'ru';
  const labels = {
    kk: { text: 'Мәтін өлшемі', normal: 'Қалыпты', larger: 'Үлкен', largest: 'Өте үлкен', contrast: 'Жоғары контраст', motion: 'Қозғалыс', motionSystem: 'Жүйелік баптау', motionOff: 'Анимацияны өшіру' },
    ru: { text: 'Размер текста', normal: 'Обычный', larger: 'Увеличенный', largest: 'Крупный', contrast: 'Высокая контрастность', motion: 'Анимация', motionSystem: 'Как в системе', motionOff: 'Отключить анимацию' },
    en: { text: 'Text size', normal: 'Default', larger: 'Large', largest: 'Largest', contrast: 'High contrast', motion: 'Motion', motionSystem: 'System setting', motionOff: 'Turn off animation' }
  };

  function createSelect(id, key) {
    const label = document.createElement('label');
    label.className = 'lc-setting-field';
    const caption = document.createElement('span');
    caption.dataset.settingLabel = key;
    const select = document.createElement('select');
    select.id = id;
    label.htmlFor = id;
    label.append(caption, select);
    panel.append(label);
    return { select };
  }

  const textControl = createSelect('lcTextScale', 'text');
  const motionControl = createSelect('lcMotionMode', 'motion');
  const contrastLabel = document.createElement('label');
  contrastLabel.className = 'lc-setting-check';
  const contrastInput = document.createElement('input');
  contrastInput.type = 'checkbox';
  contrastInput.id = 'lcHighContrast';
  const contrastText = document.createElement('span');
  contrastText.dataset.settingLabel = 'contrast';
  contrastLabel.append(contrastInput, contrastText);
  panel.append(contrastLabel);

  let textScale = read('lc_design_text_scale', '100');
  if (!['100', '112', '125'].includes(textScale)) textScale = '100';
  let motion = read('lc_design_motion', 'system');
  if (!['system', 'off'].includes(motion)) motion = 'system';
  let highContrast = read('lc_design_contrast', 'off') === 'on';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function applyTextScale() {
    root.dataset.lcTextScale = textScale;
    textControl.select.value = textScale;
  }

  function applyMotion() {
    body.dataset.lcMotion = motion === 'off' || (motion === 'system' && reducedMotion.matches) ? 'off' : 'on';
    motionControl.select.value = motion;
  }

  function applyContrast() {
    highContrast ? body.setAttribute('data-lc-contrast', 'more') : body.removeAttribute('data-lc-contrast');
    contrastInput.checked = highContrast;
    contrastInput.setAttribute('aria-checked', String(highContrast));
  }

  function translateControls() {
    const text = labels[language()];
    panel.querySelectorAll('[data-setting-label]').forEach((node) => {
      node.textContent = text[node.dataset.settingLabel];
    });
    for (const [select, options] of [
      [textControl.select, [['100', text.normal], ['112', text.larger], ['125', text.largest]]],
      [motionControl.select, [['system', text.motionSystem], ['off', text.motionOff]]]
    ]) {
      select.replaceChildren(...options.map(([value, label]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = label;
        return option;
      }));
    }
    body.classList.remove('site-light', 'clean-light');
    root.dataset.lcTheme = 'dark';
    body.dataset.lcAccent = 'gold';
    applyTextScale();
    applyMotion();
  }

  textControl.select.onchange = () => {
    textScale = textControl.select.value;
    write('lc_design_text_scale', textScale);
    applyTextScale();
  };
  motionControl.select.onchange = () => {
    motion = motionControl.select.value;
    write('lc_design_motion', motion);
    applyMotion();
  };
  contrastInput.onchange = () => {
    highContrast = contrastInput.checked;
    write('lc_design_contrast', highContrast ? 'on' : 'off');
    applyContrast();
  };

  window.addEventListener('lc-design-preferences-updated', () => {
    const savedScale = read('lc_design_text_scale', '100');
    textScale = ['100', '112', '125'].includes(savedScale) ? savedScale : '100';
    const savedMotion = read('lc_design_motion', 'system');
    motion = ['system', 'off'].includes(savedMotion) ? savedMotion : 'system';
    highContrast = read('lc_design_contrast', 'off') === 'on';
    applyContrast();
    translateControls();
  });
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', () => { if (motion === 'system') applyMotion(); });
  else reducedMotion.addListener(() => { if (motion === 'system') applyMotion(); });
  new MutationObserver(translateControls).observe(root, { attributes: true, attributeFilter: ['lang'] });
  applyContrast();
  translateControls();
})();
