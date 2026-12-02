'use client';
import {useState} from 'react';
import {roles,permits,type AdminRole} from '../../lib/admin-policy';
export default function Demo(){
const [mfa,setMfa]=useState(false);
const [role,setRole]=useState<AdminRole>('content-admin');
const [draft,setDraft]=useState('Учебный материал — демонстрация');
const [saved,setSaved]=useState('');
const [audit,setAudit]=useState<string[]>([]);
const allowed=permits(role,mfa,'content.edit');
return <main><section><h1>LEGAL ADMIN & CMS</h1><p>Локальная демонстрация. Только вымышленные данные. Роль выбирается для проверки интерфейса, не для получения доступа.</p><label>Тестовая роль <select value={role} onChange={e=>setRole(e.target.value as AdminRole)}>{roles.map(r=><option key={r}>{r}</option>)}</select></label><label><input type="checkbox" checked={mfa} onChange={e=>setMfa(e.target.checked)}/> MFA (демонстрация)</label></section><section><h2>Реестр пользователей</h2>{permits(role,mfa,'users.read')||permits(role,mfa,'users.manage')?<p>DEMO-001 — учебный аккаунт</p>:<p>Нет разрешения</p>}</section><section><h2>Редактор черновика</h2><label>Название <input value={draft} maxLength={160} disabled={!allowed} onChange={e=>setDraft(e.target.value)}/></label><button disabled={!allowed||!draft.trim()} onClick={()=>{if(!allowed)return;setSaved(draft.trim());setAudit(a=>[...a,'DEMO: draft saved'])}}>Сохранить локальный черновик</button><p>{saved}</p></section><section><h2>Журнал демонстрации</h2>{permits(role,mfa,'audit.read')?audit.map((a,i)=><p key={i}>{a}</p>):<p>Нет разрешения</p>}</section></main>
}
