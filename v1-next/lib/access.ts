import {permits,type AdminRole} from './admin-policy.ts';
export type Role='guest'|'learner'|AdminRole;
export type Principal=Readonly<{id:string;role:Role;mfa:boolean}>;
export function authorize(p:Principal|null,permission:string,owner?:string):boolean {
 if(permission==='read-public')return true;
 if(!p?.id||p.role==='guest')return false;
 if(permission==='read-own')return !!owner&&p.id===owner;
 return permits(p.role,p.mfa,permission==='moderate'?'community.moderate':permission==='administer'?'users.manage':permission);
}
