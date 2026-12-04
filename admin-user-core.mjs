const ACCOUNT_ID_PATTERN = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
const ACCOUNT_FIELDS = Object.freeze(['id', 'created_at', 'email_confirmed', 'restricted']);

export function normalizeAccountId(value) {
  const id = typeof value === 'string' ? value.trim() : '';
  return ACCOUNT_ID_PATTERN.test(id) ? id.toLowerCase() : null;
}

export function normalizeAdminAccount(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    throw new TypeError('Invalid account response');
  }
  if (Object.keys(record).some(key => !ACCOUNT_FIELDS.includes(key))) {
    throw new TypeError('Unexpected account fields');
  }
  const id = normalizeAccountId(record.id);
  const createdAt = typeof record.created_at === 'string' ? Date.parse(record.created_at) : Number.NaN;
  if (!id || !Number.isFinite(createdAt) || typeof record.email_confirmed !== 'boolean' || typeof record.restricted !== 'boolean') {
    throw new TypeError('Invalid account fields');
  }
  return { id, createdAt: new Date(createdAt).toISOString(), emailConfirmed: record.email_confirmed, restricted: record.restricted };
}
