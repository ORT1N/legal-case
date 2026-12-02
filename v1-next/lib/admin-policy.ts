export const roles = ['owner', 'super-admin', 'system-admin', 'security-admin', 'content-admin', 'education-admin', 'legal-expert', 'ai-admin', 'moderator', 'support-admin', 'analyst', 'auditor'] as const;
export type AdminRole = typeof roles[number];

export const matrix: Readonly<Record<AdminRole, readonly string[]>> = {
  'owner': ['roles.manage', 'audit.read', 'system.manage'],
  'super-admin': ['users.manage', 'users.read'],
  'system-admin': ['system.manage'],
  'security-admin': ['audit.read', 'sessions.review'],
  'content-admin': ['content.edit', 'translation.edit'],
  'education-admin': ['courses.edit'],
  'legal-expert': ['content.review'],
  'ai-admin': ['ai.configure'],
  'moderator': ['community.moderate'],
  'support-admin': ['support.respond'],
  'analyst': ['analytics.read'],
  'auditor': ['audit.read'],
};

export function permits(role: unknown, mfa: boolean, permission: string): boolean {
  return mfa === true && typeof role === 'string' && Object.hasOwn(matrix, role)
    && matrix[role as AdminRole].includes(permission);
}
