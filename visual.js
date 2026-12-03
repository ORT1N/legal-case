(()=>{'use strict';const b=document.body;const key='lc_clean_theme';const icons={};const h=document.querySelector('.header-actions');let button;function apply(light){b.classList.toggle('site-light',light);b.classList.toggle('clean-light',light);if(button){button.innerHTML=light?'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>';button.setAttribute('aria-label',document.documentElement.lang==='kk'?'Тақырыпты ауыстыру':'Переключить тему');button.setAttribute('aria-pressed',String(light));}}if(h){button=document.createElement('button');button.type='button';button.className='site-theme-toggle';h.prepend(button);button.onclick=()=>{const light=!b.classList.contains('site-light');apply(light);try{localStorage.setItem(key,light?'light':'dark')}catch(e){}};}try{apply(localStorage.getItem(key)==='light')}catch(e){apply(false)}const old=document.getElementById('cleanTheme');if(old)old.hidden=true;const bar=document.getElementById('categoryFilters');function decorate(){if(!bar)return;for(const c of bar.querySelectorAll('.filter-chip')){if(c.querySelector('.law-icon'))continue;const label=c.textContent;const match=label.match(/^(.*)\s\((\d+)\)$/);const icon=document.createElement('span');icon.className='law-icon';icon.setAttribute('aria-hidden','true');icon.textContent='';const name=document.createElement('span');name.className='law-name';name.textContent=match?match[1]:label;const count=document.createElement('span');count.className='law-count';count.textContent=match?match[2]:'';c.replaceChildren(icon,name,count);}}if(bar){new MutationObserver(decorate).observe(bar,{childList:true,subtree:true});decorate();}new MutationObserver(()=>{if(button)button.setAttribute('aria-label',document.documentElement.lang==='kk'?'Тақырыпты ауыстыру':'Переключить тему')}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});})();
(()=>{const nav=document.getElementById('mainNav'),burger=document.getElementById('burgerBtn'),area=document.getElementById('userStatusArea');if(!nav||!burger||!area)return;const mq=matchMedia('(max-width:1000px)'),anchor=document.createComment('account controls original position');area.before(anchor);burger.setAttribute('aria-controls','mainNav');function sync(){burger.setAttribute('aria-expanded',String(nav.classList.contains('open')))}function close(){nav.classList.remove('open');sync()}function layout(){if(mq.matches)nav.append(area);else{anchor.after(area);close()}sync()}new MutationObserver(sync).observe(nav,{attributes:true,attributeFilter:['class']});nav.addEventListener('click',e=>{if(e.target.closest('a,button'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();burger.focus()}});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!burger.contains(e.target))close()});if(mq.addEventListener)mq.addEventListener('change',layout);else mq.addListener(layout);layout()})();
(()=>{'use strict';
const b=document.body,root=document.documentElement;
function svg(key,cls){return window.LEGAL_CASE_ICONS.createIcon(key,{className:cls||'',size:24})}
const bar=document.getElementById('categoryFilters');function decorate(){if(bar)for(const chip of bar.querySelectorAll('.filter-chip')){const i=chip.querySelector('.law-icon');if(i&&!i.querySelector('svg'))i.replaceChildren(svg(chip.dataset.cat))}}
if(bar){new MutationObserver(decorate).observe(bar,{childList:true,subtree:true});decorate()}
for(const card of document.querySelectorAll('.ed-module[data-icon]')){if(card.querySelector('.ed-module-icon'))continue;const icon=document.createElement('span');icon.className='ed-module-icon';icon.append(svg(card.dataset.icon));card.prepend(icon)}
const tools=document.createElement('div');tools.className='container lc-design-tools';const label=document.createElement('label'),select=document.createElement('select');select.className='lc-palette';select.id='lcAccent';label.htmlFor=select.id;tools.append(label,select);const header=document.querySelector('.header'),headerActions=document.querySelector('.header-actions');const settings=document.createElement('details');settings.className='lc-settings';const settingsButton=document.createElement('summary');settingsButton.setAttribute('aria-label','Settings');settingsButton.setAttribute('title','Settings');settingsButton.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.6 2.77-.08-.03a1.7 1.7 0 0 0-1.83.3l-.07.06h-3.2l-.02-.09a1.7 1.7 0 0 0-1.23-1.4l-.09-.02-1.6-2.77.07-.06a1.7 1.7 0 0 0 .42-1.8l-.03-.08-1.6-2.77.06-.07a1.7 1.7 0 0 0 .3-1.83l-.03-.08 1.6-2.77.09.02a1.7 1.7 0 0 0 1.4-1.23l.02-.09h3.2l.07.07a1.7 1.7 0 0 0 1.8.42l.08-.03 1.6 2.77-.06.07a1.7 1.7 0 0 0-.3 1.83l.03.08 1.6 2.77-.07.07A1.7 1.7 0 0 0 19.4 15Z"/></svg>';const panel=document.createElement('div');panel.className='lc-settings-panel';const title=document.createElement('h2');title.className='lc-settings-title';panel.append(title);const themeToggle=document.querySelector('.site-theme-toggle');if(themeToggle)panel.append(themeToggle);panel.append(tools);settings.append(settingsButton,panel);if(headerActions)headerActions.append(settings);
let accent='gold';try{accent=localStorage.getItem('lc_design_accent')||'gold'}catch(e){}if(!['gold','emerald','blue'].includes(accent))accent='gold';
function translate(){const language=root.lang;label.textContent=language==='kk'?'Акцент түсі':language==='en'?'Accent color':'Цвет акцента';title.textContent=language==='kk'?'Баптаулар':language==='en'?'Settings':'Настройки';settingsButton.setAttribute('aria-label',title.textContent);settingsButton.setAttribute('title',title.textContent);select.replaceChildren();for(const [v,k,r,e] of [['gold','Алтын','Золотой','Gold'],['emerald','Изумруд','Изумрудный','Emerald'],['blue','Көк','Синий','Blue']]){const o=document.createElement('option');o.value=v;o.textContent=language==='kk'?k:language==='en'?e:r;select.append(o)}select.value=accent}
function apply(){b.dataset.lcAccent=accent;select.value=accent}select.onchange=()=>{accent=select.value;apply();try{localStorage.setItem('lc_design_accent',accent)}catch(e){}};translate();apply();new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:['lang']});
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
  const root = document.documentElement;
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  const academyLink = document.createElement('a');
  academyLink.href = 'academy-preview.html';
  academyLink.className = 'lc-academy-link';
  const codeLink = document.createElement('a');
  codeLink.href = 'legal-code.html';
  codeLink.className = 'lc-code-link';

  const hasNavPath = (target) => [...nav.querySelectorAll('a[href]')].some((link) => {
    try { return new URL(link.href, location.href).pathname.endsWith('/' + target); }
    catch { return false; }
  });
  const updateLinks = () => {
    const language = root.lang;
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
