export const NAV_PREFERENCES_KEY = 'lc_navigation_preferences_v1';

export const PUBLIC_NAV_ORDER = Object.freeze([
  'home', 'cases', 'academy', 'university', 'arena', 'legal', 'shield', 'index', 'goals', 'methodology', 'help', 'team', 'updates'
]);

const REQUIRED_NAV_ITEMS = new Set(['home', 'cases']);

export function normalizeNavigationPreferences(value) {
  let parsed = value;
  if (typeof parsed === 'string') {
    try { parsed = JSON.parse(parsed); } catch { parsed = null; }
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || parsed.version !== 1) {
    return { version: 1, order: [...PUBLIC_NAV_ORDER], hidden: [] };
  }

  const seen = new Set();
  const order = [];
  if (Array.isArray(parsed.order)) {
    for (const id of parsed.order) {
      if (PUBLIC_NAV_ORDER.includes(id) && !seen.has(id)) {
        seen.add(id);
        order.push(id);
      }
    }
  }
  for (const id of PUBLIC_NAV_ORDER) if (!seen.has(id)) order.push(id);

  const hidden = Array.isArray(parsed.hidden)
    ? [...new Set(parsed.hidden.filter((id) => PUBLIC_NAV_ORDER.includes(id) && !REQUIRED_NAV_ITEMS.has(id)))]
    : [];
  return { version: 1, order, hidden };
}

export function serializeNavigationPreferences(value) {
  return JSON.stringify(normalizeNavigationPreferences(value));
}
