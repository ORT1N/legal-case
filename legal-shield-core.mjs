const SCENARIOS = new Set(['suspicious-message', 'shared-data', 'account-access']);

export function normalizeScenario(value) {
  return SCENARIOS.has(value) ? value : 'suspicious-message';
}

export function getSafetyProgress(values, total = 4) {
  const safeTotal = Number.isSafeInteger(total) && total > 0 ? total : 0;
  const completed = Array.isArray(values) ? values.filter(value => value === true).length : 0;
  const boundedCompleted = Math.min(completed, safeTotal);
  return { completed: boundedCompleted, total: safeTotal, percentage: safeTotal ? Math.round((boundedCompleted / safeTotal) * 100) : 0 };
}
