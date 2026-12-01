export type Role = 'guest' | 'learner' | 'moderator' | 'admin';
export type Principal = Readonly<{id:string;role:Role;mfa:boolean}>;
export type Permission = 'read-public' | 'read-own' | 'moderate' | 'administer';
export function authorize(p:Principal|null, permission:Permission, owner?:string):boolean {
 if(permission==='read-public') return true;
 if(!p || !p.id || p.role==='guest') return false;
 if(permission==='read-own') return !!owner && p.id===owner;
 if(permission==='moderate') return p.mfa && (p.role==='moderator'||p.role==='admin');
 if(permission==='administer') return p.mfa && p.role==='admin';
 return false;
}
// Principal must originate from a verified server session, never request JSON.
