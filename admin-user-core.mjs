const METRIC_KEYS = Object.freeze([
  'total_accounts',
  'confirmed_emails',
  'unconfirmed_emails',
  'active_restrictions',
  'registered_last_30_days'
]);

export function normalizeAdminUserMetrics(rows) {
  if (!Array.isArray(rows) || rows.length !== 1 || !rows[0] || typeof rows[0] !== 'object') {
    throw new TypeError('Invalid account metrics response');
  }
  const row = rows[0];
  const values = {};
  for (const key of METRIC_KEYS) {
    const value = Number(row[key]);
    if (!Number.isSafeInteger(value) || value < 0) throw new TypeError('Invalid account metric');
    values[key] = value;
  }
  if (Object.keys(row).some(key => !METRIC_KEYS.includes(key))) {
    throw new TypeError('Unexpected account data in metrics response');
  }
  if (values.confirmed_emails + values.unconfirmed_emails !== values.total_accounts) {
    throw new TypeError('Inconsistent account metrics');
  }
  return values;
}
