import { summarizePrivacyNotice } from './admin-privacy-core.mjs';

const LOCALES = Object.freeze(['kk', 'ru', 'en']);

const AI_NOTICE_MARKERS = Object.freeze({
  kk: ['data-ai="notice"', 'ЖСН', 'құпиясөз', 'ресми дереккөз'],
  ru: ['data-ai="notice"', 'ИИН', 'конфиденциаль', 'официальным источникам'],
  en: ['data-ai="notice"', 'IIN', 'confidential', 'official sources']
});

const AI_GUARD_MESSAGES = Object.freeze([
  '12 таңбалы нөмір', '12-значный номер', '12-digit sequence'
]);

const SHIELD_MESSAGES = Object.freeze([
  'жеке оқиғаңызды бұл бетке енгізбеңіз', 'личного случая', 'personal incident'
]);

const includesAll = (source, markers) => markers.every(marker => source.includes(marker));

export function summarizeResponsibleUse({ aiPages = {}, aiClient = '', shieldPage = '', shieldClient = '', privacyPages = {}, privacyApp = '' } = {}) {
  const aiNotices = Object.fromEntries(LOCALES.map(locale => [locale, includesAll(aiPages[locale] || '', AI_NOTICE_MARKERS[locale])]));
  const aiConsent = Object.fromEntries(LOCALES.map(locale => {
    const page = aiPages[locale] || '';
    return [locale, /id="legalAiConsent"[^>]*required/.test(page) && page.includes('data-ai="consent"')];
  }));

  const submitStart = aiClient.indexOf('async function submitQuestion');
  const guardIndex = aiClient.indexOf("setStatus('iin', 'error')", submitStart);
  const invokeIndex = aiClient.indexOf("client.functions.invoke('legal-ai'", submitStart);
  const guardCode = guardIndex < 0 || invokeIndex < 0 ? '' : aiClient.slice(guardIndex, invokeIndex);
  const digitPattern = String.raw`/(?:^|[^\p{Nd}])\p{Nd}(?:[\s\p{P}\p{Cf}]{0,2}\p{Nd}){11}(?!\p{Nd})/u`;
  const aiIinGuard = aiClient.includes(digitPattern)
    && guardIndex > submitStart
    && invokeIndex > guardIndex
    && guardCode.includes('return;');
  const aiGuardLocales = AI_GUARD_MESSAGES.every(message => aiClient.includes(message));
  const aiGuardReady = aiIinGuard && aiGuardLocales;
  const shieldNoFreeText = !/<textarea\b|<input\b[^>]*type=["'](?:text|email|tel|number)["']|<form\b/i.test(shieldPage)
    && includesAll(shieldClient, SHIELD_MESSAGES);
  const shieldLocalOnly = /data-shield-copy="privacy"/.test(shieldPage)
    && /Сақтамайды|сақталмайды|сақталмайтын|сақталмайды/i.test(shieldClient)
    && !/\bfetch\s*\(|sendBeacon|localStorage|sessionStorage|indexedDB/i.test(shieldClient);
  const privacy = summarizePrivacyNotice({ pages:privacyPages, app:privacyApp });
  const clientKeySafe = !/OPENAI_API_KEY|SUPABASE_SERVICE_ROLE_KEY|service_role|sk-[A-Za-z0-9]{16,}/i.test(aiClient);
  const checks = [
    { id:'aiNotices', passed:Object.values(aiNotices).every(Boolean), value:`${Object.values(aiNotices).filter(Boolean).length}/${LOCALES.length}` },
    { id:'aiConsent', passed:Object.values(aiConsent).every(Boolean), value:`${Object.values(aiConsent).filter(Boolean).length}/${LOCALES.length}` },
    { id:'aiIinGuard', passed:aiGuardReady, value:aiGuardReady ? 'ready' : 'incomplete' },
    { id:'shieldNoFreeText', passed:shieldNoFreeText, value:shieldNoFreeText ? 'ready' : 'incomplete' },
    { id:'shieldLocalOnly', passed:shieldLocalOnly, value:shieldLocalOnly ? 'ready' : 'incomplete' },
    { id:'privacyNotice', passed:privacy.ready, value:`${Object.values(privacy.localeNotices).filter(Boolean).length}/${LOCALES.length}` },
    { id:'clientKeySafe', passed:clientKeySafe, value:clientKeySafe ? 'ready' : 'review' }
  ];
  return {
    aiNotices,
    aiConsent,
    aiIinGuard,
    aiGuardLocales,
    shieldNoFreeText,
    shieldLocalOnly,
    privacy,
    clientKeySafe,
    checks,
    passedCount:checks.filter(check => check.passed).length,
    totalCount:checks.length,
    ready:checks.every(check => check.passed)
  };
}
