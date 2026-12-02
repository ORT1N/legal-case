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
    kk: {
      theme: 'Тақырып', dark: 'Қараңғы', light: 'Жарық', system: 'Жүйелік',
      text: 'Мәтін өлшемі', normal: 'Қалыпты', larger: 'Үлкен', largest: 'Өте үлкен',
      contrast: 'Жоғары контраст', motion: 'Қозғалыс', motionSystem: 'Жүйелік баптау', motionOff: 'Анимацияны өшіру',
      toggleTheme: 'Тақырыпты ауыстыру'
    },
    ru: {
      theme: 'Тема оформления', dark: 'Тёмная', light: 'Светлая', system: 'Системная',
      text: 'Размер текста', normal: 'Обычный', larger: 'Увеличенный', largest: 'Крупный',
      contrast: 'Высокая контрастность', motion: 'Анимация', motionSystem: 'Как в системе', motionOff: 'Отключить анимацию',
      toggleTheme: 'Переключить тему'
    },
    en: {
      theme: 'Theme', dark: 'Dark', light: 'Light', system: 'System',
      text: 'Text size', normal: 'Default', larger: 'Large', largest: 'Largest',
      contrast: 'High contrast', motion: 'Motion', motionSystem: 'System setting', motionOff: 'Turn off animation',
      toggleTheme: 'Toggle theme'
    }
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
    return { caption, select };
  }

  const themeControl = createSelect('lcThemeMode', 'theme');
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

  let theme = read('lc_clean_theme', 'dark');
  if (!['dark', 'light', 'system'].includes(theme)) theme = 'dark';
  let textScale = read('lc_design_text_scale', '100');
  if (!['100', '112', '125'].includes(textScale)) textScale = '100';
  let motion = read('lc_design_motion', 'system');
  if (!['system', 'off'].includes(motion)) motion = 'system';
  let highContrast = read('lc_design_contrast', 'off') === 'on';
  const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const themeToggle = document.querySelector('.site-theme-toggle');

  function applyTheme() {
    const light = theme === 'light' || (theme === 'system' && !darkScheme.matches);
    body.classList.toggle('site-light', light);
    body.classList.toggle('clean-light', light);
    root.dataset.lcTheme = light ? 'light' : 'dark';
    themeControl.select.value = theme;
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', labels[language()].toggleTheme);
      themeToggle.setAttribute('title', labels[language()].toggleTheme);
      themeToggle.setAttribute('aria-pressed', String(light));
    }
  }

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
    const optionSets = [
      [themeControl.select, [['dark', text.dark], ['light', text.light], ['system', text.system]]],
      [textControl.select, [['100', text.normal], ['112', text.larger], ['125', text.largest]]],
      [motionControl.select, [['system', text.motionSystem], ['off', text.motionOff]]]
    ];
    for (const [select, options] of optionSets) {
      select.replaceChildren(...options.map(([value, label]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = label;
        return option;
      }));
    }
    applyTheme();
    applyTextScale();
    applyMotion();
  }

  themeControl.select.onchange = () => {
    theme = themeControl.select.value;
    write('lc_clean_theme', theme);
    applyTheme();
  };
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
  if (themeToggle) {
    themeToggle.onclick = () => {
      const currentlyLight = root.dataset.lcTheme === 'light';
      theme = currentlyLight ? 'dark' : 'light';
      write('lc_clean_theme', theme);
      applyTheme();
    };
  }

  const accentControl = document.getElementById('lcAccent');
  if (accentControl) {
    const accent = read('lc_design_accent', accentControl.value || 'gold');
    body.dataset.lcAccent = ['gold', 'emerald', 'blue'].includes(accent) ? accent : 'gold';
    accentControl.value = body.dataset.lcAccent;
    accentControl.addEventListener('change', () => {
      body.dataset.lcAccent = accentControl.value;
      write('lc_design_accent', accentControl.value);
    });
  }

  window.addEventListener('lc-design-preferences-updated', () => {
    const savedTheme = read('lc_clean_theme', 'dark');
    theme = ['dark', 'light', 'system'].includes(savedTheme) ? savedTheme : 'dark';
    const savedScale = read('lc_design_text_scale', '100');
    textScale = ['100', '112', '125'].includes(savedScale) ? savedScale : '100';
    const savedMotion = read('lc_design_motion', 'system');
    motion = ['system', 'off'].includes(savedMotion) ? savedMotion : 'system';
    highContrast = read('lc_design_contrast', 'off') === 'on';
    if (accentControl) {
      const savedAccent = read('lc_design_accent', 'gold');
      body.dataset.lcAccent = ['gold', 'emerald', 'blue'].includes(savedAccent) ? savedAccent : 'gold';
      accentControl.value = body.dataset.lcAccent;
    }
    applyContrast();
    translateControls();
  });

  if (darkScheme.addEventListener) darkScheme.addEventListener('change', () => { if (theme === 'system') applyTheme(); });
  else darkScheme.addListener(() => { if (theme === 'system') applyTheme(); });
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', () => { if (motion === 'system') applyMotion(); });
  else reducedMotion.addListener(() => { if (motion === 'system') applyMotion(); });
  new MutationObserver(translateControls).observe(root, { attributes: true, attributeFilter: ['lang'] });
  applyContrast();
  translateControls();
})();
