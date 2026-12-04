const LOCALES = Object.freeze(['kk', 'ru', 'en']);
const REQUIRED_CHECKS = Object.freeze(['page', 'locales', 'choices', 'feedback', 'privacyBoundary', 'accessibleControls', 'responsiveStyles']);

function localeBlock(script, locale) {
  const start = script.indexOf(`${locale}: Object.freeze({`);
  if (start < 0) return '';
  const next = LOCALES.map(code => script.indexOf(`${code}: Object.freeze({`, start + locale.length + 18)).filter(index => index >= 0);
  const end = next.length ? Math.min(...next) : script.lastIndexOf('});');
  return script.slice(start, end < 0 ? script.length : end);
}

export function summarizeCampus({ page = '', content = '', script = '', stylesheet = '' } = {}) {
  const requiredKeys = [...new Set([
    ...[...page.matchAll(/data-campus-copy="([a-zA-Z0-9]+)"/g)].map(match => match[1]),
    ...[...page.matchAll(/data-campus-choice="([a-zA-Z0-9]+)"/g)].map(match => match[1]),
    ...[...page.matchAll(/data-campus-aria="(?!choiceGroup)([a-zA-Z0-9]+)"/g)].map(match => match[1])
  ])];
  const localeCoverage = Object.fromEntries(LOCALES.map(locale => {
    const block = localeBlock(content, locale);
    return [locale, requiredKeys.length > 0 && requiredKeys.every(key => new RegExp(`\\b${key}\\s*:`).test(block))];
  }));
  const choices = [...page.matchAll(/class="campus-choice"[^>]*data-choice="([a-z-]+)"/g)].map(match => match[1]);
  const expectedChoices = ['forward-again', 'publish-details', 'privacy-first'];
  const hasFeedback = ['feedbackSafe', 'feedbackForward', 'feedbackPublic'].every(key => LOCALES.every(locale => new RegExp(`\\b${key}\\s*:`).test(localeBlock(content, locale))));
  const freeTextOrIntake = /<form\b|<textarea\b|<input\b|type=["']file["']|type=["']email["']|type=["']tel["']/i.test(page);
  const networkOrStorage = /\bfetch\s*\(|sendBeacon|localStorage|sessionStorage|indexedDB|supabase|\.rpc\s*\(/i.test(`${script}\n${content}`);
  const privacyNotice = /data-campus-copy="privacyNote"/.test(page)
    && /нет формы обращения|өтініш формасы|no report form/i.test(content);
  const accessibleControls = /role="group"[^>]*data-campus-aria="choiceGroup"/.test(page)
    && choices.every(choice => new RegExp(`data-choice="${choice}"[^>]*aria-pressed="(?:true|false)"`).test(page))
    && /aria-live="polite"/.test(page)
    && /<button\b[^>]*type="button"/i.test(page);
  const responsiveStyles = /@media\s*\(/.test(stylesheet) && /:focus-visible|focus-visible/.test(stylesheet);
  const checks = [
    { id: 'page', passed: /<main\b[^>]*id="mainContent"/.test(page) && /<h1\b/.test(page), value: 'ready' },
    { id: 'locales', passed: requiredKeys.length > 0 && Object.values(localeCoverage).every(Boolean), value: `${Object.values(localeCoverage).filter(Boolean).length}/${LOCALES.length}` },
    { id: 'choices', passed: expectedChoices.every(choice => choices.includes(choice)) && choices.length === expectedChoices.length, value: `${choices.length}/${expectedChoices.length}` },
    { id: 'feedback', passed: hasFeedback, value: hasFeedback ? 'ready' : 'incomplete' },
    { id: 'privacyBoundary', passed: !freeTextOrIntake && !networkOrStorage && privacyNotice, value: freeTextOrIntake || networkOrStorage || !privacyNotice ? 'review' : 'ready' },
    { id: 'accessibleControls', passed: accessibleControls, value: accessibleControls ? 'ready' : 'incomplete' },
    { id: 'responsiveStyles', passed: responsiveStyles, value: responsiveStyles ? 'ready' : 'incomplete' }
  ];
  return {
    localeCoverage,
    requiredTranslationCount: requiredKeys.length,
    choiceCount: choices.length,
    hasFeedback,
    noRealIntake: !freeTextOrIntake,
    noNetworkOrStorage: !networkOrStorage,
    privacyNotice,
    accessibleControls,
    responsiveStyles,
    checks,
    passedCount: checks.filter(check => check.passed).length,
    totalCount: checks.length,
    ready: checks.length === REQUIRED_CHECKS.length && checks.every(check => check.passed)
  };
}
