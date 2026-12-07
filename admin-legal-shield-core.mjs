const LOCALES = Object.freeze(['kk', 'ru', 'en']);

const REQUIRED_SCENARIOS = Object.freeze([
  'suspicious-message',
  'shared-data',
  'account-access'
]);

const REQUIRED_DRILLS = Object.freeze([
  'phone-fraud', 'sms-phishing', 'pyramid', 'social-network',
  'fake-store', 'bank-data', 'qr-code', 'personal-data'
]);

const REQUIRED_CHECKS = Object.freeze([
  'page',
  'locales',
  'checklist',
  'scenarios',
  'drills',
  'assessment',
  'sources',
  'privacyBoundary',
  'accessibility'
]);

function localeBlock(script, locale) {
  const start = script.indexOf(`${locale}: {`);
  if (start < 0) return '';
  const laterLocales = LOCALES
    .map(code => script.indexOf(`${code}: {`, start + locale.length + 3))
    .filter(index => index >= 0);
  const end = laterLocales.length ? Math.min(...laterLocales) : script.indexOf('\n  };', start);
  return script.slice(start, end < 0 ? script.length : end);
}

function hasCopyKeys(block, keys) {
  return keys.length > 0 && keys.every(key => new RegExp(`\\b${key}\\s*:`).test(block));
}

export function summarizeLegalShield({ page = '', script = '', stylesheet = '', drills = '' } = {}) {
  const copyKeys = [...page.matchAll(/data-shield-(?:copy|aria)="([a-zA-Z0-9]+)"/g)].map(match => match[1]);
  const uniqueCopyKeys = [...new Set(copyKeys)];
  const localeCoverage = Object.fromEntries(LOCALES.map(locale => [locale, hasCopyKeys(localeBlock(script, locale), uniqueCopyKeys)]));
  const checklistCount = (page.match(/class="shield-check-input"/g) || []).length;
  const scenarioIds = [...script.matchAll(/^\s*'([^']+)': \[/gm)].map(match => match[1]);
  const scenarioComplete = REQUIRED_SCENARIOS.every(id => scenarioIds.includes(id));
  const drillBlocks = REQUIRED_DRILLS.map((id, index) => {
    const start = drills.indexOf(`id: '${id}'`);
    const nextStart = REQUIRED_DRILLS.slice(index + 1).map(nextId => drills.indexOf(`id: '${nextId}'`)).find(position => position > start);
    return start >= 0 ? drills.slice(start, nextStart || drills.length) : '';
  });
  const drillComplete = drillBlocks.every(block => block && ['title', 'question', 'feedback', 'options'].every(field => {
    const match = block.match(new RegExp(`${field}: Object\\.freeze\\(\\{([\\s\\S]*?)\\}\\)`));
    return match && LOCALES.every(locale => new RegExp(`\\b${locale}:\\s*`).test(match[1]));
  }));
  const assessmentRequiredKeys = ['title', 'intro', 'submit', 'incomplete', 'score', 'perfect', 'gaps', 'adviceLabel', 'none'];
  const assessmentBlock = script.match(/const assessmentUi = \{([\s\S]*?)\n  \};/)?.[1] || '';
  const assessmentLocaleCoverage = Object.fromEntries(LOCALES.map(locale => {
    const localeLine = assessmentBlock.split('\n').find(line => line.trimStart().startsWith(`${locale}: {`)) || '';
    return [locale, hasCopyKeys(localeLine, assessmentRequiredKeys)];
  }));
  const assessmentMarkup = ['shieldAssessmentTitle', 'shieldAssessmentIntro', 'shieldAssessmentForm', 'shieldAssessmentQuestions', 'shieldAssessmentSubmit', 'shieldAssessmentResult', 'shieldAssessmentAdvice']
    .every(id => page.includes(`id="${id}"`))
    && /id="shieldAssessmentResult" role="status" aria-live="polite"/.test(page);
  const assessmentComplete = assessmentMarkup
    && Object.values(assessmentLocaleCoverage).every(Boolean)
    && /evaluateLegalShieldAssessment/.test(script)
    && /export function evaluateLegalShieldAssessment/.test(drills)
    && /showAssessmentResult\(language\)/.test(script)
    && /const assessmentAnswers = Object\.create\(null\)/.test(script);
  const links = [...page.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)].filter(match => /^https:\/\//i.test(match[1]));
  const safeExternalLinks = links.length > 0 && links.every(match => /target="_blank"/.test(match[0]) && /rel="noopener noreferrer"/.test(match[0]));
  const freeTextInputs = /<textarea\b|<input\b[^>]*type=["'](?:text|email|tel|number|password)["']/i.test(page);
  const networkOrStorage = /\bfetch\s*\(|sendBeacon|localStorage|sessionStorage|indexedDB|supabase|\.rpc\s*\(/i.test(`${script}\n${drills}`);
  const privacyNotice = /data-shield-copy="privacy"/.test(page)
    && /не отправляет|жібермейді|does not send/i.test(script)
    && /не сохраня|сақтамай|does not save/i.test(script);
  const accessibleControls = /<fieldset\b/.test(page)
    && /<legend\b/.test(page)
    && /aria-live="polite"/.test(page)
    && /<progress\b/.test(page);
  const layout = /@media\s*\(/.test(stylesheet)
    && /focus-visible|:focus-visible/.test(stylesheet);

  const checks = [
    { id: 'page', passed: /<main\b[^>]*id="mainContent"/.test(page) && /<h1\b/.test(page), value: 'ready' },
    { id: 'locales', passed: uniqueCopyKeys.length > 0 && Object.values(localeCoverage).every(Boolean), value: `${Object.values(localeCoverage).filter(Boolean).length}/${LOCALES.length}` },
    { id: 'checklist', passed: checklistCount === 4, value: String(checklistCount) },
    { id: 'scenarios', passed: scenarioComplete && REQUIRED_SCENARIOS.length === 3, value: `${REQUIRED_SCENARIOS.filter(id => scenarioIds.includes(id)).length}/${REQUIRED_SCENARIOS.length}` },
    { id: 'drills', passed: drillComplete, value: `${drillBlocks.filter(Boolean).length}/${REQUIRED_DRILLS.length}` },
    { id: 'assessment', passed: assessmentComplete, value: `${Object.values(assessmentLocaleCoverage).filter(Boolean).length}/${LOCALES.length}` },
    { id: 'sources', passed: safeExternalLinks && links.length === 3, value: String(links.length) },
    { id: 'privacyBoundary', passed: !freeTextInputs && !networkOrStorage && privacyNotice, value: freeTextInputs || networkOrStorage || !privacyNotice ? 'review' : 'ready' },
    { id: 'accessibility', passed: accessibleControls && layout, value: accessibleControls && layout ? 'ready' : 'incomplete' }
  ];

  return {
    localeCoverage,
    checklistCount,
    scenarioCount: REQUIRED_SCENARIOS.filter(id => scenarioIds.includes(id)).length,
    drillCount: drillBlocks.filter(Boolean).length,
    assessmentLocaleCoverage,
    assessmentComplete,
    sourceCount: links.length,
    noFreeText: !freeTextInputs,
    noNetworkOrStorage: !networkOrStorage,
    privacyNotice,
    accessibleControls,
    responsiveStyles: layout,
    checks,
    passedCount: checks.filter(check => check.passed).length,
    totalCount: checks.length,
    ready: checks.length === REQUIRED_CHECKS.length && checks.every(check => check.passed)
  };
}
