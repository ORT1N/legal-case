'use strict';
(() => {
const key='lc51_admin_sandbox', $=id=>document.getElementById(id);
let lang='ru', errors=[];
const tr=(ru,kk)=>lang==='ru'?ru:kk;
const seed=()=>({users:[{id:'DEMO-01',name:'Student A',group:'A',blocked:false},{id:'DEMO-02',name:'Student B',group:'B',blocked:false}],groups:['A','B'],log:[],cases:[],settings:{duration:10,count:10,certificate:'LEGAL CASE',achievement:10}});
let data;
try {data=JSON.parse(sessionStorage.getItem(key))||seed();if(!Array.isArray(data.users)||!Array.isArray(data.groups)||!Array.isArray(data.log)||!Array.isArray(data.cases)||!data.settings)throw Error();}catch(e){data=seed();errors.push('Invalid sandbox record');}
function save(action){data.log.push({time:new Date().toISOString(),action});try{sessionStorage.setItem(key,JSON.stringify(data));}catch(e){errors.push('Storage unavailable');}}
function el(tag,text,parent){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n;}
function btn(parent,label,fn){const b=el('button',label,parent);b.onclick=fn;return b;}
function input(parent,label,value=''){const l=el('label',label,parent),i=el('input',undefined,l);i.value=value;return i;}
let page=0;
function render(){$('nav').replaceChildren();const p=$('panel');p.replaceChildren();
const labels=[tr('Обзор','Шолу'),tr('Пользователи','Пайдаланушылар'),tr('Группы','Топтар'),tr('Кейсы','Кейстер'),tr('Настройки','Баптаулар'),tr('Журнал','Журнал'),tr('Конструктор экзамена','Емтихан құрастыру'),tr('Отчёты','Есептер')];labels.forEach((v,i)=>btn($('nav'),v,()=>{page=i;render()}));el('h2',labels[page],p);
if(page===0){el('p',tr('Встроенные кейсы: ','Кірістірілген кейстер: ')+INITIAL_CASES.length,p);el('p',tr('Демо-пользователи: ','Демо пайдаланушылар: ')+data.users.length,p);for(const c of LEGAL_CATEGORIES.filter(c=>c.id!=='all')){const count=INITIAL_CASES.filter(q=>q.category===c.id).length;el('p',c[lang]+': '+count,p);const bar=el('progress',undefined,p);bar.max=INITIAL_CASES.length;bar.value=count;bar.setAttribute('aria-label',c[lang]);}}
if(page===1){const search=input(p,tr('Поиск','Іздеу'));const list=el('div',undefined,p);function draw(){list.replaceChildren();data.users.filter(u=>u.name.toLowerCase().includes(search.value.toLowerCase())).sort((a,b)=>a.name.localeCompare(b.name)).forEach(u=>{const row=el('p',u.id+' · '+u.name+' · '+u.group+' · '+(u.blocked?tr('Заблокирован','Бұғатталған'):tr('Активен','Белсенді')),list);btn(row,tr('Изменить статус','Күйін өзгерту'),()=>{if(confirm(tr('Подтвердить?','Растау?'))){u.blocked=!u.blocked;save('status '+u.id);draw()}})});}search.oninput=draw;draw();}
if(page===2){data.groups.forEach(g=>el('p',g,p));const i=input(p,tr('Название группы','Топ атауы'));btn(p,tr('Добавить','Қосу'),()=>{const v=i.value.trim();if(v&&v.length<=40&&!data.groups.includes(v)){data.groups.push(v);save('group added');render()}});}
if(page===3){el('p',tr('Импорт учебных кейсов в изолированную песочницу JSON','Оқшауланған ортаға JSON кейстерін импорттау'),p);const t=el('textarea',undefined,p);t.rows=8;btn(p,tr('Импорт','Импорт'),()=>{try{const a=JSON.parse(t.value);if(!Array.isArray(a)||a.length>500||new Set(a.map(c=>c.id)).size!==a.length||!a.every(c=>c&&typeof c.id==='string'&&Number.isInteger(c.correct)&&c.correct>=0&&c.correct<4&&['ru','kk'].every(l=>typeof c.title?.[l]==='string'&&typeof c.desc?.[l]==='string'&&Array.isArray(c.options?.[l])&&c.options[l].length===4&&c.options[l].every(v=>typeof v==='string'))))throw Error();if(confirm(tr('Заменить демо-импорт?','Демо импортты ауыстыру?'))){data.cases=a;save('import '+a.length);render()}}catch(e){errors.push('Invalid import');alert(tr('Некорректный JSON','JSON жарамсыз'))}});el('p',tr('Импортировано: ','Импортталған: ')+data.cases.length,p);data.cases.forEach(c=>el('p',c.title[lang],p));}
if(page===4){const d=input(p,tr('Минуты экзамена','Емтихан минуттары'),data.settings.duration),n=input(p,tr('Количество вопросов','Сұрақ саны'),data.settings.count),c=input(p,tr('Шаблон сертификата','Сертификат үлгісі'),data.settings.certificate),a=input(p,tr('Порог достижения','Жетістік шегі'),data.settings.achievement);btn(p,tr('Сохранить','Сақтау'),()=>{if([d,n,a].every(i=>Number.isInteger(+i.value)&&+i.value>=1&&+i.value<=150)){data.settings={duration:+d.value,count:+n.value,certificate:c.value.slice(0,100),achievement:+a.value};save('settings');render()}});}
if(page===6){const name=input(p,tr('Название экзамена','Емтихан атауы'));const cat=el('select',undefined,p);for(const c of LEGAL_CATEGORIES){const o=el('option',c[lang],cat);o.value=c.id;}const count=input(p,tr('Количество вопросов','Сұрақ саны'),10);const duration=input(p,tr('Минуты','Минут'),10);btn(p,tr('Создать экзамен','Емтихан құру'),()=>{const pool=INITIAL_CASES.filter(q=>q.status!=='review'&&(cat.value==='all'||q.category===cat.value));const n=Number(count.value),d=Number(duration.value);if(!name.value.trim()||!Number.isInteger(n)||n<1||n>pool.length||!Number.isInteger(d)||d<1||d>180){alert(tr('Проверьте параметры','Параметрлерді тексеріңіз'));return;}data.exams??=[];data.exams.push({name:name.value.trim().slice(0,100),duration:d,ids:pool.slice(0,n).map(q=>q.id)});save('exam created');render();});for(const e of data.exams||[])el('p',e.name+' · '+e.ids.length+' · '+e.duration+' min',p);}
if(page===7){el('p',tr('Экспорт только демонстрационных данных','Тек демо деректерді экспорттау'),p);btn(p,'CSV',()=>{const quote=v=>'"'+String(v).replace(/^[=+@-]/,"'if(page===5){").replace(/"/g,'""')+'"';const csv=[['ID','Name','Group','Blocked'],...data.users.map(u=>[u.id,u.name,u.group,u.blocked])].map(r=>r.map(quote).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));const a=el('a');a.href=url;a.download='legal-case-demo-users.csv';a.click();URL.revokeObjectURL(url);});}
if(page===5){data.log.slice().reverse().forEach(x=>el('p',x.time+' '+x.action,p));errors.forEach(x=>el('p',x,p));btn(p,tr('Экспорт JSON','JSON экспорт'),()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=el('a',undefined);a.href=url;a.download='legal-case-demo.json';a.click();URL.revokeObjectURL(url)});}
}

const guest = { login: 'ortaq', password: 'ortaq2026' };
let signedIn = false;
let invalid = false;

function refreshAccess() {
  document.documentElement.lang = lang;
  $('entry').hidden = signedIn;
  $('workspace').hidden = !signedIn;
  $('heading').textContent = signedIn
    ? tr('Учебная панель администратора', 'Әкімшінің оқу панелі')
    : tr('Вход для жюри и гостей', 'Қазылар мен қонақтарға кіру');
  $('notice').textContent = tr(
    'Открытый учебный аккаунт. В панели только вымышленные пользователи и учебные настройки.',
    'Ашық оқу аккаунты. Панельде тек ойдан шығарылған пайдаланушылар мен оқу баптаулары бар.'
  );
  $('access').textContent = tr(
    `Логин: ${guest.login} · Пароль: ${guest.password}`,
    `Логин: ${guest.login} · Құпиясөз: ${guest.password}`
  );
  $('user-label').textContent = tr('Логин', 'Логин');
  $('password-label').textContent = tr('Пароль', 'Құпиясөз');
  $('enter').textContent = tr('Войти в учебную панель', 'Оқу панеліне кіру');
  $('exit').textContent = tr('Выйти', 'Шығу');
  $('login-status').textContent = invalid
    ? tr('Введите логин и пароль, указанные выше.', 'Жоғарыда көрсетілген логин мен құпиясөзді енгізіңіз.')
    : '';
  if (signedIn) render();
}

$('guest-login').onsubmit = event => {
  event.preventDefault();
  signedIn = $('guest-user').value.trim() === guest.login && $('guest-password').value === guest.password;
  invalid = !signedIn;
  $('guest-password').value = '';
  refreshAccess();
  $(signedIn ? 'exit' : 'guest-password').focus();
};
$('exit').onclick = () => {
  signedIn = false;
  invalid = false;
  page = 0;
  $('guest-login').reset();
  $('panel').replaceChildren();
  $('nav').replaceChildren();
  refreshAccess();
  $('guest-user').focus();
};
$('lang').onclick = () => {
  lang = lang === 'ru' ? 'kk' : 'ru';
  refreshAccess();
};
refreshAccess();
})();