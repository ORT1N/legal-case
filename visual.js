(()=>{'use strict';const b=document.body;const key='lc_clean_theme';const h=document.querySelector('.header-actions');let button;function apply(light){b.classList.toggle('site-light',light);b.classList.toggle('clean-light',light);if(button){button.replaceChildren(window.LEGAL_CASE_ICONS.createIcon(light?'moon':'sun',{size:20}));const lang=document.documentElement.lang;button.setAttribute('aria-label',lang==='en'?'Toggle theme':lang==='kk'?'Тақырыпты ауыстыру':'Переключить тему');button.setAttribute('aria-pressed',String(light));}}if(h){button=document.createElement('button');button.type='button';button.className='site-theme-toggle';h.prepend(button);button.onclick=()=>{const light=!b.classList.contains('site-light');apply(light);try{localStorage.setItem(key,light?'light':'dark')}catch(e){}};}try{apply(localStorage.getItem(key)==='light')}catch(e){apply(false)}const old=document.getElementById('cleanTheme');if(old)old.hidden=true;const bar=document.getElementById('categoryFilters');function decorate(){if(!bar)return;for(const c of bar.querySelectorAll('.filter-chip')){if(c.querySelector('.law-icon'))continue;const label=c.textContent;const match=label.match(/^(.*)\s\((\d+)\)$/);const icon=document.createElement('span');icon.className='law-icon';icon.setAttribute('aria-hidden','true');icon.textContent='';const name=document.createElement('span');name.className='law-name';name.textContent=match?match[1]:label;const count=document.createElement('span');count.className='law-count';count.textContent=match?match[2]:'';c.replaceChildren(icon,name,count);}}if(bar){new MutationObserver(decorate).observe(bar,{childList:true,subtree:true});decorate();}new MutationObserver(()=>apply(b.classList.contains('site-light'))).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});})();
(()=>{const nav=document.getElementById('mainNav'),burger=document.getElementById('burgerBtn'),area=document.getElementById('userStatusArea');if(!nav||!burger||!area)return;const mq=matchMedia('(max-width:1000px)'),anchor=document.createComment('account controls original position');area.before(anchor);burger.setAttribute('aria-controls','mainNav');function sync(){burger.setAttribute('aria-expanded',String(nav.classList.contains('open')))}function close(){nav.classList.remove('open');sync()}function layout(){if(mq.matches)nav.append(area);else{anchor.after(area);close()}sync()}new MutationObserver(sync).observe(nav,{attributes:true,attributeFilter:['class']});nav.addEventListener('click',e=>{if(e.target.closest('a,button'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();burger.focus()}});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!burger.contains(e.target))close()});if(mq.addEventListener)mq.addEventListener('change',layout);else mq.addListener(layout);layout()})();
(()=>{'use strict';
const b=document.body,root=document.documentElement;
function svg(key,cls){return window.LEGAL_CASE_ICONS.createIcon(key,{className:cls||'',size:24})}
const bar=document.getElementById('categoryFilters');function decorate(){if(bar)for(const chip of bar.querySelectorAll('.filter-chip')){const i=chip.querySelector('.law-icon');if(i&&!i.querySelector('svg'))i.replaceChildren(svg(chip.dataset.cat))}}
if(bar){new MutationObserver(decorate).observe(bar,{childList:true,subtree:true});decorate()}
for(const card of document.querySelectorAll('.ed-module[data-icon]')){if(card.querySelector('.ed-module-icon'))continue;const icon=document.createElement('span');icon.className='ed-module-icon';icon.append(svg(card.dataset.icon));card.prepend(icon)}
const tools=document.createElement('div');tools.className='container lc-design-tools';const label=document.createElement('label'),select=document.createElement('select');select.className='lc-palette';select.id='lcAccent';label.htmlFor=select.id;tools.append(label,select);const header=document.querySelector('.header'),headerActions=document.querySelector('.header-actions');const settings=document.createElement('details');settings.className='lc-settings';const settingsButton=document.createElement('summary');settingsButton.setAttribute('aria-label','Settings');settingsButton.setAttribute('title','Settings');settingsButton.append(window.LEGAL_CASE_ICONS.createIcon('settings',{size:20}));const panel=document.createElement('div');panel.className='lc-settings-panel';const title=document.createElement('h2');title.className='lc-settings-title';panel.append(title);const themeToggle=document.querySelector('.site-theme-toggle');if(themeToggle)panel.append(themeToggle);panel.append(tools);settings.append(settingsButton,panel);if(headerActions)headerActions.append(settings);
const siteNotice=document.createElement('section');siteNotice.className='lc-site-notice';siteNotice.setAttribute('aria-labelledby','lcSiteNoticeTitle');const noticeTitle=document.createElement('h3');noticeTitle.id='lcSiteNoticeTitle';const noticeText=document.createElement('p');noticeText.className='lc-site-notice-copy';const noticeLink=document.createElement('a');noticeLink.href='updates.html';siteNotice.append(noticeTitle,noticeText,noticeLink);panel.append(siteNotice);const adminEntry=document.createElement('div');adminEntry.className='lc-settings-admin-entry';const adminLink=document.createElement('a');adminLink.className='lc-settings-admin-link';adminLink.href='admin.html';const adminDescription=document.createElement('p');adminDescription.className='lc-settings-admin-description';adminEntry.append(adminLink,adminDescription);panel.append(adminEntry);const noticeDot=document.createElement('span');noticeDot.className='lc-site-notice-dot';noticeDot.setAttribute('aria-hidden','true');settingsButton.append(noticeDot);let latestRevision='';let hasNewSiteRelease=false;const seenRevisionKey='lc_site_update_seen_v1';
let accent='gold';try{accent=localStorage.getItem('lc_design_accent')||'gold'}catch(e){}if(!['gold','emerald','blue'].includes(accent))accent='gold';
function translate(){const language=root.lang;label.textContent=language==='kk'?'Акцент түсі':language==='en'?'Accent color':'Цвет акцента';title.textContent=language==='kk'?'Баптаулар':language==='en'?'Settings':'Настройки';adminLink.textContent=language==='kk'?'Әкімші ретінде кіру':language==='en'?'Administrator sign-in':'Вход для администратора';adminDescription.textContent=language==='kk'?'Тек әкімші өкілеттігі берілген аккаунттарға арналған. Аутентификатор қажет.':language==='en'?'Only for accounts with administrator permissions. An authenticator app is required.':'Только для аккаунтов с правами администратора. Потребуется приложение-аутентификатор.';const siteUpdates=language==='en'?'Site updates':language==='kk'?'Сайт жаңартулары':'Обновления сайта';const siteUpdatesDescription=language==='en'?'A new LEGAL CASE website release is available. These are site changes, not legal updates.':language==='kk'?'LEGAL CASE сайты жаңартылды. Бұл сайт өзгерістері, заңнама жаңалықтары емес.':'Вышло обновление сайта LEGAL CASE. Это изменения сайта, а не новости законодательства.';noticeTitle.textContent=siteUpdates;noticeText.textContent=siteUpdatesDescription;noticeLink.textContent=language==='en'?'View update history':language==='kk'?'Жаңартулар тарихын ашу':'Открыть историю обновлений';noticeLink.href=`updates.html?lang=${['kk','ru','en'].includes(language)?language:'kk'}`;noticeLink.setAttribute('aria-label',language==='en'?'View verified LEGAL CASE website updates':language==='kk'?'LEGAL CASE сайтының расталған жаңартуларын ашу':'Открыть подтверждённые обновления сайта LEGAL CASE');settingsButton.setAttribute('aria-label',title.textContent+(hasNewSiteRelease?(language==='en'?' — 1 new site update':language==='kk'?' — 1 жаңа сайт жаңартуы':' — 1 новое обновление сайта'):''));settingsButton.setAttribute('title',settingsButton.getAttribute('aria-label'));noticeDot.hidden=!hasNewSiteRelease;select.replaceChildren();for(const [v,k,r,e] of [['gold','Алтын','Золотой','Gold'],['emerald','Изумруд','Изумрудный','Emerald'],['blue','Көк','Синий','Blue']]){const o=document.createElement('option');o.value=v;o.textContent=language==='kk'?k:language==='en'?e:r;select.append(o)}select.value=accent}
function apply(){b.dataset.lcAccent=accent;select.value=accent}select.onchange=()=>{accent=select.value;apply();try{localStorage.setItem('lc_design_accent',accent)}catch(e){}};translate();apply();new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:['lang']});
noticeLink.addEventListener('click',()=>{if(!latestRevision)return;try{localStorage.setItem(seenRevisionKey,latestRevision)}catch(e){}hasNewSiteRelease=false;translate()});fetch('./build-info.json',{cache:'no-store',credentials:'omit'}).then(response=>{if(!response.ok)throw new Error('Build information unavailable');return response.json()}).then(data=>{if(typeof data.revision!=='string'||!/^[a-f0-9]{40}$/.test(data.revision))return;latestRevision=data.revision;let seen='';try{seen=localStorage.getItem(seenRevisionKey)||''}catch(e){}hasNewSiteRelease=seen!==latestRevision;translate()}).catch(()=>{});
const nav=document.getElementById('mainNav');function navIcons(){if(!nav)return;const keys={'index.html':'home','goals.html':'constitutional','methodology.html':'roman','cases.html':'civil','faq.html':'help','team.html':'team'};for(const a of nav.querySelectorAll('a'))if(!a.querySelector('svg'))a.prepend(svg(keys[a.getAttribute('href')],'lc-nav-icon'))}if(nav){new MutationObserver(navIcons).observe(nav,{childList:true,subtree:true});navIcons()}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){try{if(!sessionStorage.getItem('lc_design_intro_seen')){sessionStorage.setItem('lc_design_intro_seen','1');const intro=document.createElement('div');intro.className='lc-intro';intro.setAttribute('aria-hidden','true');intro.textContent='LEGAL CASE';b.append(intro);setTimeout(()=>intro.remove(),750)}}catch(e){}}
})();

(() => {
  const updateThemeLabel = () => {
    const toggle = document.querySelector('.site-theme-toggle');
    if (!toggle) return;
    const language = document.documentElement.lang;
    toggle.setAttribute('aria-label', language === 'en' ? 'Toggle theme' : language === 'kk' ? 'Тақырыпты ауыстыру' : 'Переключить тему');
  };
  updateThemeLabel();
  new MutationObserver(updateThemeLabel).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

(() => {
  'use strict';
  const root = document.documentElement;
  const panel = document.querySelector('.lc-settings-panel');
  if (!panel || !window.fetch) return;
  const section = document.createElement('section');
  section.className = 'lc-public-notifications';
  section.setAttribute('aria-live', 'polite');
  section.hidden = true;
  const heading = document.createElement('h3');
  const list = document.createElement('ul');
  list.className = 'lc-public-notification-list';
  section.append(heading, list);
  const adminEntry = panel.querySelector('.lc-settings-admin-entry');
  if (adminEntry) panel.insertBefore(section, adminEntry);
  else panel.append(section);
  let rows = [];
  const locale = () => ['kk','ru','en'].includes(root.lang) ? root.lang : 'ru';
  const translations = {
    kk: { title: 'Хабарландырулар' }, ru: { title: 'Уведомления' }, en: { title: 'Notifications' }
  };
  function resolveNotificationHref(path) {
    if (typeof path !== 'string' || !/^\/(?!\/)[A-Za-z0-9._/-]*$/.test(path)) return null;
    if (path.split('/').some(segment => segment === '.' || segment === '..')) return null;
    const destination = new URL(path.slice(1) || './', window.location.href);
    return destination.origin === window.location.origin ? destination.href : null;
  }
  function render() {
    const language = locale();
    heading.textContent = translations[language].title;
    list.replaceChildren();
    for (const row of rows.slice(0, 5)) {
      const item = document.createElement('li');
      item.dataset.severity = ['info','warning','critical'].includes(row.severity) ? row.severity : 'info';
      const title = document.createElement('strong');
      title.textContent = String(row[`title_${language}`] || row.title_ru || '');
      const message = document.createElement('p');
      message.textContent = String(row[`body_${language}`] || row.body_ru || '');
      item.append(title, message);
      const href = resolveNotificationHref(row.link_path);
      if (href) {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = language === 'en' ? 'Open' : language === 'kk' ? 'Ашу' : 'Открыть';
        item.append(link);
      }
      list.append(item);
    }
    section.hidden = rows.length === 0;
  }
  new MutationObserver(render).observe(root, { attributes: true, attributeFilter: ['lang'] });
  function configReady() {
    if (window.LEGAL_CASE_CLOUD_CONFIG?.projectUrl && window.LEGAL_CASE_CLOUD_CONFIG?.publishableKey) return Promise.resolve(window.LEGAL_CASE_CLOUD_CONFIG);
    return new Promise(resolve => {
      const script = document.createElement('script');
      script.src = './cloud-config.js?v=production-1';
      script.onload = () => resolve(window.LEGAL_CASE_CLOUD_CONFIG || null);
      script.onerror = () => resolve(null);
      document.head.append(script);
    });
  }
  configReady().then(async config => {
    if (!config) return;
    try {
      const response = await fetch(`${config.projectUrl}/rest/v1/site_notifications?select=id,title_kk,title_ru,title_en,body_kk,body_ru,body_en,severity,link_path,starts_at,ends_at&order=starts_at.desc&limit=5`, {
        headers: { apikey: config.publishableKey, Accept: 'application/json' }, credentials: 'omit', cache: 'no-store'
      });
      if (!response.ok) return;
      const data = await response.json();
      rows = Array.isArray(data) ? data : [];
      render();
    } catch { /* Public notices are optional while the site remains available. */ }
  });
})();

(() => {
  const root = document.documentElement;
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  const academyLink = document.createElement('a');
  academyLink.href = 'academy-preview.html';
  academyLink.className = 'lc-academy-link';
  const arenaLink = document.createElement('a');
  arenaLink.className = 'lc-arena-link';
  const codeLink = document.createElement('a');
  codeLink.href = 'legal-code.html';
  codeLink.className = 'lc-code-link';

  const hasNavPath = (target) => [...nav.querySelectorAll('a[href]')].some((link) => {
    try { return new URL(link.href, location.href).pathname.endsWith('/' + target); }
    catch { return false; }
  });
  const updateLinks = () => {
    const language = root.lang;
    arenaLink.href = `arena.html?lang=${language}`;
    arenaLink.textContent = 'LEGAL ARENA';
    if (!hasNavPath('arena.html') && !arenaLink.isConnected) nav.append(arenaLink);
    academyLink.textContent = language === 'en' ? 'Legal Academy' : language === 'kk' ? 'Академия · сынақ' : 'Академия · бета';
    codeLink.textContent = language === 'en' ? 'Legal concepts' : language === 'kk' ? 'Құқықтық ұғымдар' : 'Правовые понятия';
    if (language === 'en') {
      academyLink.remove();
      codeLink.remove();
      return;
    }
    if (!hasNavPath('academy-preview.html') && !academyLink.isConnected) nav.append(academyLink);
    if (!hasNavPath('legal-code.html') && !codeLink.isConnected) nav.append(codeLink);
  };

  updateLinks();
  new MutationObserver(updateLinks).observe(root, { attributes: true, attributeFilter: ['lang'] });

  const footer = document.querySelector('.footer-inner');
  if (footer && root.lang !== 'en' && !footer.querySelector('a[href="academy-preview.html"]')) {
    const academyFooterLink = document.createElement('a');
    academyFooterLink.href = 'academy-preview.html';
    academyFooterLink.textContent = 'Legal Academy / Exam Beta';
    footer.append(academyFooterLink);
  }
})();


(async function displayBuildRevision() {
  const footer = document.querySelector('.footer-inner');
  if (!footer || !/^https?:$/.test(location.protocol)) return;
  try {
    const response = await fetch('build-info.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const { revision } = await response.json();
    if (!/^[a-f0-9]{40}$/.test(revision)) return;
    const link = document.createElement('a');
    link.href = 'https://github.com/ORT1N/legal-case/commit/' + revision;
    link.textContent = 'LEGAL CASE · ' + revision.slice(0, 7);
    footer.append(link);
  } catch {
    // Local and offline previews may have no deployment metadata.
  }
})();

(function linkLegalSources() {
  const footer = document.querySelector('.footer-inner');
  if (!footer) return;
  const link = document.createElement('a');
  link.textContent = 'LEGAL AI';
  function updateLink() {
    const language = document.documentElement.lang;
    link.href = 'legal-ai-' + (['ru', 'kk', 'en'].includes(language) ? language : 'kk') + '.html';
  }
  updateLink();
  footer.append(link);
  new MutationObserver(updateLink).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

(() => {
  const panel = document.querySelector('.lc-settings-panel');
  const root = document.documentElement;
  const fullscreenSupported = Boolean(
    document.fullscreenEnabled !== false &&
    typeof document.documentElement.requestFullscreen === 'function' &&
    typeof document.exitFullscreen === 'function'
  );
  if (!panel || !fullscreenSupported) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'lc-fullscreen-toggle';
  const status = document.createElement('p');
  status.className = 'lc-fullscreen-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const designTools = panel.querySelector('.lc-design-tools');
  if (designTools) panel.insertBefore(button, designTools);
  else panel.append(button);
  panel.insertBefore(status, button.nextSibling);

  function getCopy(language) {
    const copy = {
      kk: {
        enter: 'Толық экран режимін қосу',
        exit: 'Толық экран режимінен шығу',
        error: 'Толық экран режимін қосу мүмкін болмады. Браузер параметрлерін тексеріңіз.'
      },
      ru: {
        enter: 'Включить полноэкранный режим',
        exit: 'Выйти из полноэкранного режима',
        error: 'Не удалось включить полноэкранный режим. Проверьте настройки браузера.'
      },
      en: {
        enter: 'Enter full screen',
        exit: 'Exit full screen',
        error: 'Full screen is unavailable. Check your browser settings.'
      }
    };
    return copy[language] || copy.ru;
  }

  function update() {
    const copy = getCopy(root.lang);
    const isFullscreen = Boolean(document.fullscreenElement);
    button.textContent = isFullscreen ? copy.exit : copy.enter;
    button.setAttribute('aria-label', button.textContent);
    button.setAttribute('aria-pressed', String(isFullscreen));
  }

  function showError() {
    status.textContent = getCopy(root.lang).error;
    status.hidden = false;
  }

  button.addEventListener('click', async () => {
    status.hidden = true;
    status.textContent = '';
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      showError();
    }
  });
  document.addEventListener('fullscreenchange', update);
  document.addEventListener('fullscreenerror', showError);
  new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ['lang'] });
  update();
})();
