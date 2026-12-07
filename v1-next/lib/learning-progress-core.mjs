const MODULES = new Set(['academy', 'cases', 'simulator', 'exam', 'study']);
const ACCOUNT_ID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export function isVerifiedLearner(user, expectedUserId) {
  return Boolean(user && typeof user === 'object'
    && ACCOUNT_ID.test(expectedUserId ?? '')
    && user.id === expectedUserId
    && typeof user.email === 'string'
    && user.email.length > 0
    && Boolean(user.email_confirmed_at)
    && user.is_anonymous === false);
}

export function validLearningPosition({module, item, position, maximum}) {
  return MODULES.has(module)
    && typeof item === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(item)
    && Number.isInteger(maximum) && maximum >= 0 && maximum <= 100000
    && Number.isInteger(position) && position >= 0 && position <= maximum;
}
