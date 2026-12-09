const ACCOUNT_ID_PATTERN = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
const TRAINING_ACCOUNT_ID_PATTERN = /^TRAINING-ACCOUNT-\d{4}$/i;
const ACCOUNT_FIELDS = Object.freeze(['id', 'created_at', 'email_confirmed', 'restricted']);
const MAX_ACCOUNT_PAGE_SIZE = 25;
const ACCOUNT_FILTERS = new Set(['all', 'confirmed', 'unconfirmed', 'restricted', 'unrestricted']);
export const TRAINING_ACCOUNT_COUNT = 100;

export function createTrainingAccountPage(page, now = Date.UTC(2026, 11, 1)) {
  if (!Number.isSafeInteger(page) || page < 1 || page > TRAINING_ACCOUNT_COUNT / MAX_ACCOUNT_PAGE_SIZE
    || !Number.isFinite(now)) throw new TypeError('Invalid training account page');
  const first = (page - 1) * MAX_ACCOUNT_PAGE_SIZE;
  const end = Math.min(first + MAX_ACCOUNT_PAGE_SIZE, TRAINING_ACCOUNT_COUNT);
  const accounts = [];
  for (let index = first; index < end; index += 1) {
    accounts.push({
      id: `TRAINING-ACCOUNT-${String(index + 1).padStart(4, '0')}`,
      created_at: new Date(now - index * 86_400_000).toISOString(),
      email_confirmed: index % 2 === 0,
      restricted: index % 10 === 0
    });
  }
  return { accounts, has_next: end < TRAINING_ACCOUNT_COUNT };
}

export function normalizeAccountId(value) {
  const id = typeof value === 'string' ? value.trim() : '';
  return ACCOUNT_ID_PATTERN.test(id) ? id.toLowerCase() : null;
}

export function normalizeTrainingAccountId(value) {
  const id = typeof value === 'string' ? value.trim() : '';
  return TRAINING_ACCOUNT_ID_PATTERN.test(id) ? id.toUpperCase() : null;
}

export async function classifyUserManagementFailure(error, data) {
  let details = data;
  if (!details && typeof error?.context?.clone === 'function') {
    try { details = await error.context.clone().json(); } catch { /* retain the status fallback */ }
  }
  if (details?.code === 'second_factor_required') return 'second-factor';
  if (details?.code === 'user_management_access_required') return 'module-access';
  if (details?.code === 'owner_access_required') return 'owner-access';
  if (error?.context?.status === 503 || details?.error === 'access_check_unavailable') return 'unavailable';
  if (details?.error === 'forbidden' || error?.context?.status === 403) return 'forbidden';
  if (error?.context?.status === 401) return 'session';
  return 'unavailable';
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

export function normalizeAdminAccountPage(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)
    || Object.keys(record).some(key => !['accounts', 'has_next'].includes(key))
    || !Array.isArray(record.accounts) || record.accounts.length > MAX_ACCOUNT_PAGE_SIZE
    || typeof record.has_next !== 'boolean') throw new TypeError('Invalid account page');
  const accounts = record.accounts.map(normalizeAdminAccount);
  if (new Set(accounts.map(account => account.id)).size !== accounts.length) throw new TypeError('Duplicate account');
  return { accounts, hasNext: record.has_next };
}

export function normalizeTrainingAdminAccount(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)
    || Object.keys(record).some(key => !ACCOUNT_FIELDS.includes(key))) {
    throw new TypeError('Invalid training account');
  }
  const id = normalizeTrainingAccountId(record.id);
  const createdAt = typeof record.created_at === 'string' ? Date.parse(record.created_at) : Number.NaN;
  if (!id || !Number.isFinite(createdAt) || typeof record.email_confirmed !== 'boolean' || typeof record.restricted !== 'boolean') {
    throw new TypeError('Invalid training account fields');
  }
  return { id, createdAt: new Date(createdAt).toISOString(), emailConfirmed: record.email_confirmed, restricted: record.restricted };
}

export function normalizeTrainingAdminAccountPage(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)
    || Object.keys(record).some(key => !['accounts', 'has_next'].includes(key))
    || !Array.isArray(record.accounts) || record.accounts.length > MAX_ACCOUNT_PAGE_SIZE
    || typeof record.has_next !== 'boolean') throw new TypeError('Invalid training account page');
  const accounts = record.accounts.map(normalizeTrainingAdminAccount);
  if (new Set(accounts.map(account => account.id)).size !== accounts.length) throw new TypeError('Duplicate training account');
  return { accounts, hasNext: record.has_next };
}

export function filterAdminAccounts(accounts, filter = 'all', query = '') {
  if (!Array.isArray(accounts) || !ACCOUNT_FILTERS.has(filter) || typeof query !== 'string' || query.length > 36) {
    throw new TypeError('Invalid account filter');
  }
  const normalizedQuery = query.trim().toLowerCase();
  return accounts.filter(account => {
    if (normalizedQuery && !account.id.includes(normalizedQuery)) return false;
    if (filter === 'confirmed' && !account.emailConfirmed) return false;
    if (filter === 'unconfirmed' && account.emailConfirmed) return false;
    if (filter === 'restricted' && !account.restricted) return false;
    if (filter === 'unrestricted' && account.restricted) return false;
    return true;
  });
}
