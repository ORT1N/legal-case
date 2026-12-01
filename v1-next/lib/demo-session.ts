import {randomBytes,createHash} from 'node:crypto';
import type {Principal} from './access.ts';
const digest=(token:string)=>createHash('sha256').update(token).digest('hex');
export class DemoSessions {
 private sessions=new Map<string,{principal:Principal;expires:number}>();
 constructor(){if(process.env.NODE_ENV==='production')throw new Error('Demo sessions forbidden in production');}
 issue(now=Date.now()){const token=randomBytes(32).toString('hex');const principal:Principal=Object.freeze({id:randomBytes(16).toString('hex'),role:'learner',mfa:false});this.sessions.set(digest(token),{principal,expires:now+900000});return token;}
 read(token:string,now=Date.now()):Principal|null{const key=digest(token),s=this.sessions.get(key);if(!s)return null;if(s.expires<=now){this.sessions.delete(key);return null;}return s.principal;}
 revoke(token:string){this.sessions.delete(digest(token));}
}
// Test-only in-memory adapter. No login endpoint, credentials or external services.
