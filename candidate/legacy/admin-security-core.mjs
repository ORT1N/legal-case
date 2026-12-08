const LOCALES = Object.freeze(['kk', 'ru', 'en']);
const SECRET_PATTERN = /(?:SUPABASE_SERVICE_ROLE_KEY|OPENAI_API_KEY|service_role|sb_secret_[A-Za-z0-9_-]{8,}|sk-[A-Za-z0-9]{16,})/i;

const requiredConsent = page => /id="legalAiConsent"[^>]*required/.test(page) && page.includes('data-ai="consent"');

export function summarizeSecuritySources({ cloudConfig = '', adminPage = '', serviceWorker = '', aiPages = {}, aiClient = '' } = {}) {
  const publicConfig = /projectUrl:\s*'https:\/\/[a-z0-9-]+\.supabase\.co'/.test(cloudConfig)
    && /publishableKey:\s*'sb_publishable_[A-Za-z0-9_-]+'/.test(cloudConfig);
  const publicSources = [cloudConfig, adminPage, serviceWorker, ...Object.values(aiPages), aiClient].join('\n');
  const noPrivilegedKeys = !SECRET_PATTERN.test(publicSources);
  const consent = Object.fromEntries(LOCALES.map(locale => [locale, requiredConsent(aiPages[locale] || '')]));
  const submitStart = aiClient.indexOf('async function submitQuestion');
  const guard = aiClient.indexOf("setStatus('iin', 'error')", submitStart);
  const getUser = aiClient.indexOf('client.auth.getUser()', submitStart);
  const invoke = aiClient.indexOf("client.functions.invoke('legal-ai'", submitStart);
  const guardBlock = guard >= 0 && getUser > guard ? aiClient.slice(guard, getUser) : '';
  const iinPattern = String.raw`/(?:^|[^\p{Nd}])\p{Nd}(?:[\s\p{P}\p{Cf}]{0,2}\p{Nd}){11}(?!\p{Nd})/u`;
  const iinGuardBeforeSend = aiClient.includes(iinPattern)
    && submitStart >= 0 && guard > submitStart && getUser > guard && invoke > getUser
    && guardBlock.includes('return;');
  const shellMatch = serviceWorker.match(/const SHELL\s*=\s*\[([\s\S]*?)\];/);
  const adminNetworkOnly = /const NETWORK_ONLY\s*=\s*\/[^\n]*admin[^\n]*cloud-auth/.test(serviceWorker)
    && /if \(NETWORK_ONLY\.test\(relativePath\)\) return;/.test(serviceWorker)
    && Boolean(shellMatch)
    && !/['"`]\.\/(?:admin|cloud-auth)(?:\.html)?['"`]/i.test(shellMatch?.[1] || '')
    && /<meta name="robots" content="noindex, nofollow">/.test(adminPage);
  const checks = [
    { id:'publicConfig', passed:publicConfig, value:publicConfig ? 'ready' : 'review' },
    { id:'noPrivilegedKeys', passed:noPrivilegedKeys, value:noPrivilegedKeys ? 'ready' : 'review' },
    { id:'aiConsent', passed:Object.values(consent).every(Boolean), value:`${Object.values(consent).filter(Boolean).length}/${LOCALES.length}` },
    { id:'iinGuard', passed:iinGuardBeforeSend, value:iinGuardBeforeSend ? 'ready' : 'review' },
    { id:'adminOfflineBoundary', passed:adminNetworkOnly, value:adminNetworkOnly ? 'ready' : 'review' }
  ];
  return {
    publicConfig,
    noPrivilegedKeys,
    consent,
    iinGuardBeforeSend,
    adminNetworkOnly,
    checks,
    passedCount:checks.filter(check => check.passed).length,
    totalCount:checks.length,
    ready:checks.every(check => check.passed)
  };
}
