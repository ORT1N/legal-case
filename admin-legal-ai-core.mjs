const LOCALES = Object.freeze(['kk', 'ru', 'en']);
const NOTICE_MARKERS = Object.freeze({
  kk:['data-ai="notice"','ЖСН','құпиясөз','ресми дереккөз'],
  ru:['data-ai="notice"','ИИН','конфиденциаль','официальным источникам'],
  en:['data-ai="notice"','IIN','confidential','official sources']
});

export function summarizeLegalAiControl({ pages = {}, client = '', server = '', core = '' } = {}) {
  const noticeLocales = Object.fromEntries(LOCALES.map(locale => [locale, NOTICE_MARKERS[locale].every(marker => (pages[locale] || '').includes(marker))]));
  const consentLocales = Object.fromEntries(LOCALES.map(locale => {
    const page = pages[locale] || '';
    return [locale, /id="legalAiConsent" type="checkbox" required/.test(page)
      && page.includes('data-ai="consent"')
      && /id="legalAiSearchConsentWrap" class="legal-ai-consent" hidden/.test(page)
      && /id="legalAiSearchConsent" type="checkbox"/.test(page)
      && page.includes('data-ai="searchConsent"')
      && /id="legalAiSearchPricingWrap"[^>]*hidden/.test(page)
      && page.includes('developers.openai.com/api/docs/pricing')];
  }));
  const clientIin = /12\s*[- ]?digit|12\s*таңбалы|12\s*значн/iu.test(client)
    && client.indexOf('setStatus(\'iin\', \'error\')') > client.indexOf('async function submitQuestion')
    && client.indexOf('setStatus(\'iin\', \'error\')') < client.indexOf("client.functions.invoke('legal-ai'", client.indexOf('async function submitQuestion'));
  const submitStart = client.indexOf('async function submitQuestion');
  const userCheck = client.indexOf('client.auth.getUser()', submitStart);
  const submitInvoke = client.indexOf("client.functions.invoke('legal-ai'", submitStart);
  const clientAuth = submitStart >= 0 && userCheck > submitStart && userCheck < submitInvoke;
  const noBrowserKeyOrStorage = !/OPENAI_API_KEY|SUPABASE_SERVICE_ROLE_KEY|service_role|sk-[A-Za-z0-9]{16,}/i.test(client)
    && !/localStorage|sessionStorage|indexedDB/i.test(client);
  const userAuth = /withSupabase\(\{ auth: "user" \}/.test(server)
    && /context\.userClaims\?\.sub/.test(server);
  const boundedAndGuarded = /raw\.length > 5000/.test(server)
    && server.indexOf('validateLegalAiQuestion(body.question)') > Math.max(server.indexOf('body.action !== "ask"'), server.indexOf("body.action !== 'ask'"))
    && server.indexOf('validateLegalAiQuestion(body.question)') < server.indexOf('https://api.openai.com/v1/responses')
    && /LEGAL_AI_WEB_SEARCH_ENABLED/.test(server)
    && /isOfficialSourceSearchEnabled\(/.test(server)
    && /body\.searchOfficialSources === true && !useOfficialSearch/.test(server)
    && /allowed_domains:\['adilet\.zan\.kz'\]/.test(core);
  const serverConfigured = /LEGAL_AI_ENABLED/.test(server)
    && /OPENAI_API_KEY/.test(server)
    && /OPENAI_MODEL/.test(server)
    && /isLegalAiConfigured\(/.test(server);
  const noAnswerStorage = /store:\s*false/.test(core)
    && /lc_consume_legal_ai_quota/.test(server)
    && !/console\.(?:log|error)\s*\(/.test(server)
    && !/\.from\s*\(|\.insert\s*\(/.test(server);
  const boundedOutput = /max_output_tokens:\s*400/.test(core)
    && /upstreamTimeout = setTimeout\(\(\) => upstreamController\.abort\(\), 25_000\)/.test(server);
  const abortPropagation = /signal:controller\.signal/.test(client)
    && /request\.signal\.addEventListener\(["']abort["'], abortUpstream/.test(server)
    && /signal: upstreamController\.signal/.test(server)
    && /request\.signal\.removeEventListener\(["']abort["'], abortUpstream\)/.test(server);
  const checks = [
    { id:'notices', passed:Object.values(noticeLocales).every(Boolean), value:`${Object.values(noticeLocales).filter(Boolean).length}/${LOCALES.length}` },
    { id:'consent', passed:Object.values(consentLocales).every(Boolean), value:`${Object.values(consentLocales).filter(Boolean).length}/${LOCALES.length}` },
    { id:'clientIin', passed:clientIin, value:clientIin ? 'ready' : 'review' },
    { id:'clientAuth', passed:clientAuth, value:clientAuth ? 'ready' : 'review' },
    { id:'noBrowserKeyOrStorage', passed:noBrowserKeyOrStorage, value:noBrowserKeyOrStorage ? 'ready' : 'review' },
    { id:'userAuth', passed:userAuth, value:userAuth ? 'ready' : 'review' },
    { id:'boundedAndGuarded', passed:boundedAndGuarded, value:boundedAndGuarded ? 'ready' : 'review' },
    { id:'serverConfigured', passed:serverConfigured, value:serverConfigured ? 'ready' : 'review' },
    { id:'noAnswerStorage', passed:noAnswerStorage, value:noAnswerStorage ? 'ready' : 'review' },
    { id:'boundedOutput', passed:boundedOutput, value:boundedOutput ? 'ready' : 'review' },
    { id:'abortPropagation', passed:abortPropagation, value:abortPropagation ? 'ready' : 'review' }
  ];
  return { noticeLocales, consentLocales, clientIin, clientAuth, noBrowserKeyOrStorage, userAuth, boundedAndGuarded, serverConfigured, noAnswerStorage, boundedOutput, abortPropagation, checks, passedCount:checks.filter(check=>check.passed).length, totalCount:checks.length, ready:checks.every(check=>check.passed) };
}
