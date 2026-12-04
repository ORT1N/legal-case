export const ADMIN_ROLE_CATALOG = Object.freeze([
  { id:'owner', label:'OWNER', descriptionKey:'roleOwnerScope' },
  { id:'super-admin', label:'SUPER ADMIN', descriptionKey:'roleSuperAdminScope' },
  { id:'system-admin', label:'SYSTEM ADMIN', descriptionKey:'roleSystemAdminScope' },
  { id:'security-admin', label:'SECURITY ADMIN', descriptionKey:'roleSecurityAdminScope' },
  { id:'content-admin', label:'CONTENT ADMIN', descriptionKey:'roleContentAdminScope' },
  { id:'education-admin', label:'EDUCATION ADMIN', descriptionKey:'roleEducationAdminScope' },
  { id:'legal-expert', label:'LEGAL EXPERT', descriptionKey:'roleLegalExpertScope' },
  { id:'ai-admin', label:'AI ADMIN', descriptionKey:'roleAiAdminScope' },
  { id:'moderator', label:'MODERATOR', descriptionKey:'roleModeratorScope' },
  { id:'support-admin', label:'SUPPORT ADMIN', descriptionKey:'roleSupportAdminScope' },
  { id:'analyst', label:'ANALYST', descriptionKey:'roleAnalystScope' },
  { id:'auditor', label:'AUDITOR', descriptionKey:'roleAuditorScope' }
]);

export function getAdminRoleCatalog() {
  return ADMIN_ROLE_CATALOG.map(role => ({ ...role }));
}
