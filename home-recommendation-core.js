(function (root) {
  'use strict';

  function selectHomeRecommendation(cases, progress) {
    const source = Array.isArray(cases) ? cases : [];
    const answers = progress && typeof progress === 'object' && !Array.isArray(progress) ? progress : {};
    const seen = new Set();
    const published = source.filter((item) => {
      if (!item || item.status !== 'published' || typeof item.id !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(item.id) || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
    if (!published.length) return { kind: 'empty', item: null };

    const wrong = published.filter((item) => Number.isInteger(answers[item.id]) && answers[item.id] !== item.correct);
    const answered = new Set(published.filter((item) => Number.isInteger(answers[item.id])).map((item) => item.id));
    const unanswered = published.filter((item) => !answered.has(item.id));

    if (wrong.length) {
      const byCategory = new Map();
      for (const item of wrong) {
        if (typeof item.category !== 'string' || !item.category) continue;
        byCategory.set(item.category, (byCategory.get(item.category) || 0) + 1);
      }
      const focusCategory = [...byCategory.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
      const focused = focusCategory && unanswered.find((item) => item.category === focusCategory);
      if (focused) return { kind: 'focus', item: focused, category: focusCategory };
    }

    if (unanswered.length) return { kind: 'next', item: unanswered[0], category: unanswered[0].category || '' };
    if (wrong.length) return { kind: 'review', item: wrong[0], category: wrong[0].category || '' };
    return { kind: 'complete', item: null };
  }

  root.LEGAL_CASE_HOME_RECOMMENDATION = Object.freeze({ select: selectHomeRecommendation });
})(globalThis);
