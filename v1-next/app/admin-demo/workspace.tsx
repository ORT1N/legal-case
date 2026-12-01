'use client';
import {useState} from 'react';
import {roles,permits,type AdminRole} from '../../lib/admin-policy';
export default function Demo(){
const [role,setRole]=useState<AdminRole>('editor');
const [draft,setDraft]=useState('Учебный материал — демонстрация');
const [saved,setSaved]=useState('');
const [audit,setAudit]=useState<string[]>([]);
const allowed=permits(role,true,'content.edit');
return <main><section><h1>LEGAL ADMIN & CMS</h1><p>Локальная демонстрация. Только вымышленные данные. Роль выбирается для проверки интерфейса, не для получения доступа.</p><label>Тестовая роль <select value={role} onChange={e=>setRole(e.target.value as AdminRole)}>{roles.map(r=><option key={r}>{r}</option>)}</select></label></section><section><h2>Реестр пользователей</h2>{permits(role,true,'users.read')||permits(role,true,'users.manage')?<p>DEMO-001 — учебный аккаунт</p>:<p>Нет разрешения</p>}</section><section><h2>Редактор черновика</h2><label>Название <input value={draft} disabled={!allowed} onChange={e=>setDraft(e.target.value)}/></label><button disabled={!allowed||!draft.trim()} onClick={()=>{if(!allowed)return;setSaved(draft.trim());setAudit(a=>[...a,'DEMO: draft saved'])}}>Сохранить локальный черновик</button><p>{saved}</p></section><section><h2>Журнал демонстрации</h2>{audit.map((a,i)=><p key={i}>{a}</p>)}</section></main>
}
