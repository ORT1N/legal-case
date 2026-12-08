export const HOME_LAYOUT_KEY = 'lc_home_layout_v1';
export const HOME_MODULE_IDS = Object.freeze(['legal-case', 'legal-ai', 'academy', 'legal-code', 'legal-shield', 'legal-help', 'campus', 'case-pro', 'legal-index', 'arena', 'university', 'responsibility']);
export const HOME_DASHBOARD_IDS = Object.freeze(['case-day', 'question-day', 'news', 'progress', 'certificates', 'quick-actions', 'favorites', 'recommendations', 'about', 'stats', 'feedback', 'updates']);
export const HOME_PUBLIC_DASHBOARD_IDS = Object.freeze(HOME_DASHBOARD_IDS.filter((id) => id !== 'updates'));
export const HOME_BLOCK_IDS = Object.freeze(['progress', 'stats', ...HOME_MODULE_IDS, 'quick-actions', 'favorites', 'recommendations', 'case-day', 'question-day', 'news', 'certificates', 'feedback', 'about', 'updates']);
export const HOME_PUBLIC_BLOCK_IDS = Object.freeze(HOME_BLOCK_IDS.filter((id) => id !== 'updates'));
export const HOME_BLOCK_LABELS = Object.freeze({
  'legal-case': { kk: 'Кейстер каталогы', ru: 'Каталог кейсов', en: 'Case library' },
  'legal-ai': { kk: 'LEGAL AI', ru: 'LEGAL AI', en: 'LEGAL AI' },
  academy: { kk: 'LEGAL ACADEMY', ru: 'LEGAL ACADEMY', en: 'LEGAL ACADEMY' },
  'legal-code': { kk: 'LEGAL CODE', ru: 'LEGAL CODE', en: 'LEGAL CODE' },
  'legal-shield': { kk: 'LEGAL SHIELD', ru: 'LEGAL SHIELD', en: 'LEGAL SHIELD' },
  'legal-help': { kk: 'LEGAL HELP', ru: 'LEGAL HELP', en: 'LEGAL HELP' },
  campus: { kk: 'LEGAL CAMPUS', ru: 'LEGAL CAMPUS', en: 'LEGAL CAMPUS' },
  'case-pro': { kk: 'CASE PRO', ru: 'CASE PRO', en: 'CASE PRO' },
  'legal-index': { kk: 'LEGAL INDEX', ru: 'LEGAL INDEX', en: 'LEGAL INDEX' },
  arena: { kk: 'LEGAL ARENA', ru: 'LEGAL ARENA', en: 'LEGAL ARENA' },
  university: { kk: 'LEGAL UNIVERSITY', ru: 'LEGAL UNIVERSITY', en: 'LEGAL UNIVERSITY' },
  responsibility: { kk: 'LEGAL RESPONSIBILITY', ru: 'LEGAL RESPONSIBILITY', en: 'LEGAL RESPONSIBILITY' },
  'case-day': { kk: 'Күн кейсі', ru: 'Кейс дня', en: 'Case of the day' },
  'question-day': { kk: 'Күн сұрағы', ru: 'Вопрос дня', en: 'Question of the day' },
  news: { kk: 'Құқық жаңалықтары', ru: 'Правовые новости', en: 'Legal news' },
  progress: { kk: 'Үлгерім', ru: 'Прогресс', en: 'Progress' },
  certificates: { kk: 'Сертификаттар', ru: 'Сертификаты', en: 'Certificates' },
  'quick-actions': { kk: 'Жылдам әрекеттер', ru: 'Быстрые действия', en: 'Quick actions' },
  favorites: { kk: 'Таңдаулы кейстер', ru: 'Избранные кейсы', en: 'Saved cases' },
  recommendations: { kk: 'Ұсынымдар', ru: 'Рекомендации', en: 'Recommendations' },
  about: { kk: 'Жоба туралы', ru: 'О проекте', en: 'About the project' },
  stats: { kk: 'Платформа статистикасы', ru: 'Статистика платформы', en: 'Platform statistics' },
  feedback: { kk: 'Кері байланыс', ru: 'Обратная связь', en: 'Feedback' },
  updates: { kk: 'Сайт жаңартулары', ru: 'Обновления сайта', en: 'Site updates' }
});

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

export function moveHomeBlock(value, blockId, delta) {
  const layout = normalizeHomeLayout({ version: 2, order: value, hidden: [] });
  const group = HOME_PUBLIC_DASHBOARD_IDS.includes(blockId)
    ? HOME_DASHBOARD_IDS
    : HOME_MODULE_IDS.includes(blockId) ? HOME_MODULE_IDS : null;
  if (!group || ![-1, 1].includes(delta)) return layout.order;
  const positions = layout.order.map((id, index) => group.includes(id) ? index : -1).filter(index => index >= 0);
  const groupOrder = positions.map(index => layout.order[index]);
  const index = groupOrder.indexOf(blockId);
  const next = index + delta;
  if (index < 0 || next < 0 || next >= groupOrder.length) return layout.order;
  [groupOrder[index], groupOrder[next]] = [groupOrder[next], groupOrder[index]];
  positions.forEach((position, groupIndex) => { layout.order[position] = groupOrder[groupIndex]; });
  return layout.order;
}

export function mergeHomeLayouts(published, personal) {
  const base = normalizeHomeLayout(published);
  if (!personal) return base;
  const saved = normalizeHomeLayout(personal);
  const allowed = new Set(base.order);
  const order = [
    ...saved.order.filter((id) => allowed.has(id)),
    ...base.order.filter((id) => !saved.order.includes(id))
  ];
  const hidden = new Set([...base.hidden, ...saved.hidden]);
  return { version: 2, order, hidden: HOME_BLOCK_IDS.filter((id) => hidden.has(id)) };
}
