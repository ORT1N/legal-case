export const HOME_LAYOUT_KEY = 'lc_home_layout_v1';
export const HOME_MODULE_IDS = Object.freeze(['legal-case', 'legal-ai', 'academy', 'legal-code', 'legal-shield', 'legal-help', 'campus', 'case-pro', 'legal-index', 'arena', 'university', 'responsibility']);
export const HOME_DASHBOARD_IDS = Object.freeze(['case-day', 'question-day', 'news', 'progress', 'certificates', 'quick-actions', 'favorites', 'recommendations', 'about', 'stats', 'feedback', 'updates']);
export const HOME_BLOCK_IDS = Object.freeze(['progress', 'stats', ...HOME_MODULE_IDS, 'quick-actions', 'favorites', 'recommendations', 'case-day', 'question-day', 'news', 'certificates', 'feedback', 'about', 'updates']);

const LEGACY_MAP = Object.freeze({
  stats: ['stats'], learning: [...HOME_MODULE_IDS], continue: ['quick-actions'],
  favorites: ['favorites'], recommendations: ['recommendations'], daily: ['case-day'],
  question: ['question-day'], recent: ['quick-actions'], about: ['about'], updates: ['updates']
});

export function normalizeHomeLayout(value) {
  let parsed = value;
  if (typeof value === 'string') {
    try { parsed = JSON.parse(value); } catch { parsed = null; }
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || ![1, 2].includes(parsed.version)) {
    return { version: 2, order: [...HOME_BLOCK_IDS], hidden: [] };
  }

  const legacy = parsed.version === 1;
  const expand = (id) => legacy ? (LEGACY_MAP[id] || []) : (HOME_BLOCK_IDS.includes(id) ? [id] : []);
  const order = [];
  const seen = new Set();
  for (const oldId of Array.isArray(parsed.order) ? parsed.order : []) {
    for (const id of expand(oldId)) if (!seen.has(id)) { seen.add(id); order.push(id); }
  }
  for (const id of HOME_BLOCK_IDS) if (!seen.has(id)) order.push(id);
  const hidden = new Set();
  for (const oldId of Array.isArray(parsed.hidden) ? parsed.hidden : []) {
    for (const id of expand(oldId)) hidden.add(id);
  }
  return { version: 2, order, hidden: HOME_BLOCK_IDS.filter((id) => hidden.has(id)) };
}

export function serializeHomeLayout(value) {
  return JSON.stringify(normalizeHomeLayout(value));
}
