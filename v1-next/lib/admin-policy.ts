export const roles=['owner','super-admin','senior-admin','admin','junior-admin','moderation-lead','moderator','legal-expert','editor','translator','support','auditor'] as const;
export type AdminRole=typeof roles[number];
export const matrix:Readonly<Record<AdminRole,readonly string[]>>={
owner:['roles.manage','audit.read','system.manage'], 'super-admin':['roles.manage','audit.read','system.manage'], 'senior-admin':['users.manage','content.publish','audit.read'],admin:['users.manage','content.publish'], 'junior-admin':['users.read'], 'moderation-lead':['community.moderate','appeals.review'],moderator:['community.moderate'],'legal-expert':['content.review'],editor:['content.edit'],translator:['translation.edit'],support:['support.respond'],auditor:['audit.read']};
export function permits(role:unknown,mfa:boolean,permission:string):boolean{return mfa===true&&typeof role==='string'&&Object.hasOwn(matrix,role)&&matrix[role as AdminRole].includes(permission)}
// Role grants intentionally not implemented. Server-verified identity and scoped grants required.
