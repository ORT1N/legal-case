const MAX_SOURCE_SIZE = 1_000_000;

function indicator(id, passed, value = '') {
  return Object.freeze({ id, passed: Boolean(passed), value: String(value) });
}

export function summarizeArenaSources({ page = '', stylesheet = '', script = '', core = '', worker = '' } = {}) {
  const all = `${page}\n${stylesheet}\n${script}\n${core}\n${worker}`;
  const storageKeys = [...script.matchAll(/localStorage\.(?:getItem|setItem)\(['"]([^'"]+)/g)].map(match => match[1]);
  const questions = [...core.matchAll(/prompt:\s*['"]/g)].length;
  const checks = [
    indicator('pageStructure', /id="mainContent"/.test(page) && /id="arenaRoundStart"/.test(page) && /id="arenaRoundChoices"/.test(page) && /aria-live="polite"/.test(page)),
    indicator('locales', ['kk:', 'ru:', 'en:'].every(locale => script.includes(locale) && core.includes(locale))),
    indicator('practiceRound', /getArenaQuestions/.test(script) && /evaluateArenaAnswers/.test(script) && questions === 9, String(questions)),
    indicator('safeRendering', /textContent\s*=/.test(script) && !/innerHTML\s*=/.test(script)),
    indicator('noNetworkOrAccounts', !/\b(?:fetch|XMLHttpRequest|indexedDB|sessionStorage|supabase)\b/i.test(`${page}\n${stylesheet}\n${script}\n${core}`)),
    indicator('noAnswerPersistence', storageKeys.every(key => key === 'lc_lang') && storageKeys.length > 0 && !/\.submit\s*\(/.test(script)),
    indicator('honestDisclosure', ['Реальные участники', 'Real participants', 'нақты қатысушылар'].every(phrase => script.includes(phrase)) && /не отправляется и не сохраняется|not submitted or saved|жіберілмейді және сақталмайды/.test(script)),
    indicator('responsiveOffline', /@media\s*\(max-width:\s*700px\)/.test(stylesheet) && worker.includes('arena-core.mjs') && worker.includes('arena.html')),
    indicator('boundedSources', [page, stylesheet, script, core, worker].every(source => source.length <= MAX_SOURCE_SIZE))
  ];
  return Object.freeze({ checks: Object.freeze(checks), ready: checks.every(check => check.passed), passedCount: checks.filter(check => check.passed).length });
}
