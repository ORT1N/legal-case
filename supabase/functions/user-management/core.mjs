export const ACCOUNT_PAGE_SIZE = 25;
const UUID = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;

export function projectAdminAccountPage(users, now = Date.now()) {
  if (!Array.isArray(users) || !Number.isFinite(now)) throw new TypeError('Invalid account page');
  const accounts = users.flatMap(user => {
    if (!user || typeof user !== 'object' || typeof user.id !== 'string' || !UUID.test(user.id)
      || typeof user.created_at !== 'string' || !Number.isFinite(Date.parse(user.created_at))) return [];
    const bannedUntil = typeof user.banned_until === 'string' ? Date.parse(user.banned_until) : Number.NaN;
    return [{
      id: user.id.toLowerCase(),
      created_at: new Date(user.created_at).toISOString(),
      email_confirmed: Boolean(user.email_confirmed_at),
      restricted: Number.isFinite(bannedUntil) && bannedUntil > now
    }];
  });
  return { accounts, has_next: users.length === ACCOUNT_PAGE_SIZE };
}
