const LOCALES = Object.freeze(['kk', 'ru', 'en']);
const REQUIRED_COPY = Object.freeze(['exam', 'pass', 'start', 'examPassed', 'examFailed', 'results', 'examHistory', 'examHistoryNote']);

function localeBlock(script, locale) {
  const start = script.search(new RegExp(`\\b${locale}:\\s*\\{`));
  if (start < 0) return '';
  const next = LOCALES.filter(code => code !== locale)
    .map(code => script.indexOf(`${code}: {`, start + locale.length + 2))
    .filter(index => index >= 0);
  const end = next.length ? Math.min(...next) : script.indexOf('\n  };', start);
  return script.slice(start, end < 0 ? undefined : end);
}

export function summarizePracticeExam({ page = '', script = '', stylesheet = '', lessonGuide = '' } = {}) {
  const localeCoverage = Object.fromEntries(LOCALES.map(locale => {
    const block = localeBlock(script, locale);
    return [locale, REQUIRED_COPY.every(key => new RegExp(`\\b${key}\\s*:`).test(block))];
  }));
  const pageStructure = /<h2 id="examTitle"/.test(page)
    && /<label id="categoryLabel" for="category"/.test(page)
    && /<label id="passLabel" for="pass"/.test(page)
    && /<select id="category"/.test(page)
    && /<input id="pass" type="number" min="1" max="100"/.test(page)
    && /<button id="start"/.test(page)
    && /<p id="timer"[^>]*role="status"/.test(page)
    && /<ol id="examHistory"[^>]*aria-live="polite"/.test(page);
  const boundedExam = /casesFor\(selected\)\)\.slice\(0,10\)/.test(script)
    && /deadline=examStartedAt\+600000;/.test(script)
    && /pass=Math\.min\(100,Math\.max\(1,Number\(\$\('pass'\)\.value\)\|\|70\)\)/.test(script);
  const publishedOnly = /const allCases=\(Array\.isArray\(INITIAL_CASES\)\?INITIAL_CASES:\[\]\)\.filter\(c=>c\.status==='published'\)/.test(script);
  const minimalResults = /progress\.exams\.unshift\(\{attemptId:crypto\.randomUUID\(\),at:new Date\(\)\.toISOString\(\),category:examCategory,score\}\)/.test(script)
    && !/progress\.exams\.unshift\([^\n]*(?:answers|iin|email)/i.test(script);
  const honestNotice = script.includes('Бұл ресми бағалау немесе сертификат емес')
    && script.includes('Это не официальная оценка или сертификат')
    && script.includes('They are not official grades or certificates.')
    && !script.includes('They are official grades and certificates.');
  const noIinPrompt = script.includes('Do not enter an IIN or confidential information here.')
    && script.includes('Не вводите на этой странице ИИН и конфиденциальные данные.')
    && script.includes('ЖСН немесе құпия деректерді енгізбеңіз.');
  const safeRendering = /textContent/.test(script) && !/innerHTML|insertAdjacentHTML/.test(script);
  const responsiveAndAccessible = /@media\s*\(max-width:\s*620px\)/.test(stylesheet)
    && /<label id="categoryLabel" for="category"/.test(page)
    && /<label id="passLabel" for="pass"/.test(page)
    && /\.academy-exam-controls select,\.academy-exam-controls input\{[^}]*min-height:44px/.test(stylesheet)
    && /\.academy-exam-controls button\{[^}]*min-height:44px/.test(stylesheet);
  const guideDisclaimer = { kk:'заңгерлік қорытынды емес', ru:'не юридическое заключение', en:'not a legal conclusion' };
  const guidePrivacy = { kk:'ЖСН мен құпия деректерді енгізбеңіз', ru:'не вводите ИИН и конфиденциальные данные', en:'do not enter an IIN or confidential information' };
  const guideCoverage = Object.fromEntries(LOCALES.map(locale => {
    const marker = `${locale}: Object.freeze({`;
    const start = lessonGuide.indexOf(marker);
    if (start < 0) return [locale, false];
    const next = LOCALES.filter(code => code !== locale).map(code => lessonGuide.indexOf(`${code}: Object.freeze({`, start + marker.length)).filter(index => index >= 0);
    const block = lessonGuide.slice(start, next.length ? Math.min(...next) : undefined);
    const stepList = block.match(/steps:\s*Object\.freeze\(\[([^\]]*)\]\)/)?.[1] || '';
    const stepCount = (stepList.match(/'(?:[^'\\]|\\.)*'/g) || []).length;
    return [locale, /title:\s*'[^']+'/.test(block) && /sources:\s*'[^']+'/.test(block) && /note:\s*'[^']+'/.test(block)
      && block.includes(guideDisclaimer[locale]) && block.includes(guidePrivacy[locale]) && stepCount === 5];
  }));
  const lessonGuideReady = Object.values(guideCoverage).every(Boolean)
    && /getElementById\('lessonGuideSources'\)/.test(lessonGuide)
    && /sources\.textContent\s*=\s*guide\.sources/.test(lessonGuide)
    && /sources\.href\s*=\s*`legal-index\.html\?lang=\$\{LESSON_GUIDES\[language\]\s*\?\s*language\s*:\s*'kk'\}`/.test(lessonGuide)
    && /textContent/.test(lessonGuide) && !/innerHTML|insertAdjacentHTML|localStorage|sessionStorage|fetch\s*\(/.test(lessonGuide)
    && /<details id="lessonGuide"/.test(page) && /<summary id="lessonGuideTitle"><\/summary>/.test(page);
  const checks = [
    { id: 'pageStructure', passed: pageStructure, value: pageStructure ? 'ready' : 'incomplete' },
    { id: 'locales', passed: Object.values(localeCoverage).every(Boolean), value: `${Object.values(localeCoverage).filter(Boolean).length}/${LOCALES.length}` },
    { id: 'boundedExam', passed: boundedExam, value: boundedExam ? 'ready' : 'review' },
    { id: 'publishedOnly', passed: publishedOnly, value: publishedOnly ? 'ready' : 'review' },
    { id: 'minimalResults', passed: minimalResults, value: minimalResults ? 'ready' : 'review' },
    { id: 'honestNotice', passed: honestNotice, value: honestNotice ? 'ready' : 'review' },
    { id: 'noIinPrompt', passed: noIinPrompt, value: noIinPrompt ? 'ready' : 'review' },
    { id: 'responsiveAndAccessible', passed: responsiveAndAccessible, value: responsiveAndAccessible ? 'ready' : 'incomplete' },
    { id: 'safeRendering', passed: safeRendering, value: safeRendering ? 'ready' : 'review' },
    { id: 'lessonGuide', passed: lessonGuideReady, value: `${Object.values(guideCoverage).filter(Boolean).length}/${LOCALES.length}` }
  ];
  return {
    localeCoverage,
    pageStructure,
    boundedExam,
    publishedOnly,
    minimalResults,
    honestNotice,
    noIinPrompt,
    responsiveAndAccessible,
    safeRendering,
    lessonGuide: lessonGuideReady,
    guideCoverage,
    checks,
    passedCount: checks.filter(check => check.passed).length,
    totalCount: checks.length,
    ready: checks.every(check => check.passed)
  };
}
