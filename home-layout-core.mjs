export const HOME_LAYOUT_KEY = 'lc_home_layout_v1';
export const HOME_BLOCK_IDS = Object.freeze(['stats', 'learning', 'continue', 'favorites', 'recommendations', 'daily', 'question', 'recent', 'about', 'updates']);

export function normalizeHomeLayout(value) {
  let parsed = value;
  if (typeof value === 'string') {
    try { parsed = JSON.parse(value); } catch { parsed = null; }
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || parsed.version !== 1) {
    return { version: 1, order: [...HOME_BLOCK_IDS], hidden: [] };
  }

  const seen = new Set();
  const order = [];
  if (Array.isArray(parsed.order)) {
    for (const id of parsed.order) {
      if (HOME_BLOCK_IDS.includes(id) && !seen.has(id)) {
        seen.add(id);
        order.push(id);
      }
    }
  }
  for (const id of HOME_BLOCK_IDS) if (!seen.has(id)) order.push(id);

  const hidden = Array.isArray(parsed.hidden)
    ? [...new Set(parsed.hidden.filter((id) => HOME_BLOCK_IDS.includes(id)))]
    : [];
  return { version: 1, order, hidden };
}

export function serializeHomeLayout(value) {
  const normalized = normalizeHomeLayout(value);
  return JSON.stringify(normalized);
}
