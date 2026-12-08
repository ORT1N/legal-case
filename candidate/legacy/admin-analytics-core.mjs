const count = value => Number.isSafeInteger(value) && value >= 0 ? value : null;
const cohortCount = value => {
  const result = count(value);
  return result !== null && result >= 5 ? result : null;
};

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
    registrations: Object.freeze({
      confirmedTotal: cohortCount(registrations.confirmedTotal),
      new7Days: cohortCount(registrations.new7Days),
      previous7Days: cohortCount(registrations.previous7Days),
      new30Days: cohortCount(registrations.new30Days),
      previous30Days: cohortCount(registrations.previous30Days)
    }),
    learning: Object.freeze({
      accounts7Days: cohortCount(learning.accounts7Days),
      previousAccounts7Days: cohortCount(learning.previousAccounts7Days),
      accounts30Days: cohortCount(learning.accounts30Days),
      previousAccounts30Days: cohortCount(learning.previousAccounts30Days),
      caseAnswerRecords: cohortCount(learning.caseAnswerRecords),
      examAttempts: cohortCount(learning.examAttempts),
      averageExamScore: Number.isFinite(average) && average >= 0 && average <= 100 ? average : null
    }),
    ai: Object.freeze({ requestsToday: cohortCount(ai.requestsToday) }),
    popularCases: popularCases && Object.freeze(popularCases),
    notCollected: Object.freeze(notCollected)
  });
}
