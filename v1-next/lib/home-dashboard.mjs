const SAFE_ID = /^[A-Za-z0-9_-]{1,80}$/;

export function summarizeHomeLearning(data, publishedCaseIds, limit = 3) {
  const knownIds = new Set(Array.isArray(publishedCaseIds)
    ? publishedCaseIds.filter(id => typeof id === 'string' && SAFE_ID.test(id))
    : []);
  const safeLimit = Number.isInteger(limit) ? Math.max(0, Math.min(8, limit)) : 3;
  const progress = data && typeof data === 'object' ? data : {};
  const validAnswerIds = input => Object.entries(input && typeof input === 'object' ? input : {})
    .filter(([id, answer]) => knownIds.has(id) && Number.isInteger(answer) && answer >= 0 && answer < 20)
    .map(([id]) => id);
  const answeredIds = new Set([
    ...validAnswerIds(progress.caseProgress),
    ...validAnswerIds(progress.academyAnswers),
  ]);
  const bookmarks = [...new Set(Array.isArray(progress.bookmarks)
    ? progress.bookmarks.filter(id => typeof id === 'string' && knownIds.has(id))
    : [])];
  const validAttempts = Array.isArray(progress.answerHistory)
    ? progress.answerHistory.filter(attempt => attempt && typeof attempt === 'object'
      && ['academy', 'cases'].includes(attempt.module)
      && typeof attempt.caseId === 'string' && knownIds.has(attempt.caseId)
      && Number.isSafeInteger(attempt.attemptedAt) && attempt.attemptedAt >= 0)
      .map((attempt, index) => ({attempt, index}))
      .sort((a, b) => b.attempt.attemptedAt - a.attempt.attemptedAt || b.index - a.index)
    : [];
  const recent = [];
  const seen = new Set();
  for (const {attempt} of safeLimit > 0 ? validAttempts : []) {
    const key = `${attempt.module}:${attempt.caseId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    recent.push({
      caseId: attempt.caseId,
      module: attempt.module,
      href: attempt.module === 'academy'
        ? `/academy?caseId=${encodeURIComponent(attempt.caseId)}`
        : `/cases/${encodeURIComponent(attempt.caseId)}`,
      attemptedAt: attempt.attemptedAt,
    });
    if (recent.length >= safeLimit) break;
  }
  const latest = recent[0] ?? null;
  return {
    answeredCount: answeredIds.size,
    bookmarkCount: bookmarks.length,
    latest,
    recent,
    bookmarks: bookmarks.slice(0, safeLimit).map(caseId => ({caseId, href: `/cases/${encodeURIComponent(caseId)}`})),
  };
}
