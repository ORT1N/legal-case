import { sanitizeDesignPreferences } from './design-preferences.mjs';

const CASE_COLUMNS = 'case_id,selected_option,updated_at';
const POSITION_COLUMNS = 'module,item,position,updated_at';
const PAGE_SIZE = 250;
const MAX_ROWS = 10000;
const safeKey = /^[A-Za-z0-9_-]{1,80}$/;

async function readPages(client, table, columns, userId, { module, orderBy, pageSize } = {}) {
  if (!client || typeof client.from !== 'function' || !userId) throw new Error('Verified account required');
  const rows = [];
  for (let from = 0; from <= MAX_ROWS; from += pageSize) {
    let query = client.from(table).select(columns).eq('user_id', userId);
    if (module) query = query.eq('module', module);
    const { data, error } = await query.order(orderBy, { ascending: true }).range(from, from + pageSize - 1);
    if (error) throw error;
    if (!Array.isArray(data)) throw new Error('Invalid export response');
    rows.push(...data);
    if (rows.length > MAX_ROWS) throw new Error('Export exceeds the supported size');
    if (data.length < pageSize) return rows;
  }
  throw new Error('Export exceeds the supported size');
}

export async function readCloudLearningData(client, userId, { pageSize = PAGE_SIZE } = {}) {
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > PAGE_SIZE) throw new Error('Invalid page size');
  const [caseProgress, academyPositions] = await Promise.all([
    readPages(client, 'v1_case_progress', CASE_COLUMNS, userId, { orderBy: 'case_id', pageSize }),
    readPages(client, 'v1_learning_position', POSITION_COLUMNS, userId, { module: 'academy', orderBy: 'item', pageSize })
  ]);
  return { caseProgress, academyPositions };
}

function validTimestamp(value) {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

export function buildCloudAccountExport({ user, caseProgress, academyPositions, appearancePreferences, exportedAt = new Date().toISOString() }) {
  if (!user || !user.id || !user.email_confirmed_at || user.is_anonymous === true) {
    throw new Error('A confirmed, non-anonymous account is required');
  }
  if (!validTimestamp(exportedAt)) throw new Error('Invalid export timestamp');
  if (!Array.isArray(caseProgress) || !Array.isArray(academyPositions)) throw new Error('Invalid export data');

  const answers = caseProgress.map((row) => {
    if (!safeKey.test(row?.case_id || '') || !Number.isInteger(row?.selected_option)
      || row.selected_option < 0 || row.selected_option > 19 || !validTimestamp(row.updated_at)) {
      throw new Error('Invalid case progress row');
    }
    return { caseId: row.case_id, selectedOption: row.selected_option, updatedAt: row.updated_at };
  });

  const positions = academyPositions.map((row) => {
    if (row?.module !== 'academy' || !safeKey.test(row?.item || '')
      || !Number.isInteger(row?.position) || row.position < 0 || row.position > 100000
      || !validTimestamp(row.updated_at)) {
      throw new Error('Invalid Academy position row');
    }
    return { course: row.item, position: row.position, updatedAt: row.updated_at };
  });

  return {
    format: 'LEGAL CASE account data export',
    schemaVersion: 1,
    exportedAt,
    scope: {
      included: ['confirmed account email', 'cloud case answers', 'cloud Academy course positions', 'allowlisted cloud appearance preferences'],
      excluded: ['IIN and name fields', 'browser-only answers, bookmarks, notes and drafts', 'admin records and other users data']
    },
    account: {
      email: typeof user.email === 'string' ? user.email : null,
      createdAt: validTimestamp(user.created_at) ? user.created_at : null
    },
    learning: { caseProgress: answers, academyPositions: positions },
    appearancePreferences: sanitizeDesignPreferences(appearancePreferences)
  };
}
