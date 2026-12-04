const count = value => Number.isSafeInteger(value) && value >= 0 ? value : null;

export function normalizeAnalyticsSnapshot(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError('Invalid analytics payload');
  const asOf = typeof value.asOf === 'string' && Number.isFinite(Date.parse(value.asOf)) ? new Date(value.asOf).toISOString() : null;
  if (value.privacyThreshold !== 5 || !asOf) throw new TypeError('Invalid analytics metadata');
  const registrations = value.registrations || {};
  const learning = value.learning || {};
  const ai = value.ai || {};
  const average = typeof learning.averageExamScore === 'number' ? learning.averageExamScore : Number.NaN;
  const popularCases = value.popularCases === null ? null : Array.isArray(value.popularCases)
    ? value.popularCases.filter(item => item && typeof item.caseId === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(item.caseId) && Number.isSafeInteger(item.learners) && item.learners >= 5)
      .slice(0, 5).map(item => ({ caseId: item.caseId, learners: item.learners }))
    : null;
  const notCollected = Array.isArray(value.notCollected)
    ? value.notCollected.filter(item => typeof item === 'string').slice(0, 12).map(item => item.slice(0, 240))
    : [];
  return Object.freeze({
    asOf,
    privacyThreshold: 5,
    registrations: Object.freeze({ confirmedTotal: count(registrations.confirmedTotal), new7Days: count(registrations.new7Days), new30Days: count(registrations.new30Days) }),
    learning: Object.freeze({
      accounts7Days: count(learning.accounts7Days),
      accounts30Days: count(learning.accounts30Days),
      caseAnswerRecords: count(learning.caseAnswerRecords),
      examAttempts: count(learning.examAttempts),
      averageExamScore: Number.isFinite(average) && average >= 0 && average <= 100 ? average : null
    }),
    ai: Object.freeze({ requestsToday: count(ai.requestsToday) }),
    popularCases: popularCases && Object.freeze(popularCases),
    notCollected: Object.freeze(notCollected)
  });
}
