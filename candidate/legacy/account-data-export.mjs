import { sanitizeDesignPreferences } from './design-preferences.mjs';

const CASE_COLUMNS = 'case_id,selected_option,updated_at';
const POSITION_COLUMNS = 'module,item,position,updated_at';
const EXAM_RESULT_COLUMNS = 'attempt_id,category,score,completed_at';
const PAGE_SIZE = 250;
const MAX_ROWS = 10000;
const safeKey = /^[A-Za-z0-9_-]{1,80}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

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
  const [caseProgress, academyPositions, academyExamResults] = await Promise.all([
    readPages(client, 'v1_case_progress', CASE_COLUMNS, userId, { orderBy: 'case_id', pageSize }),
    readPages(client, 'v1_learning_position', POSITION_COLUMNS, userId, { module: 'academy', orderBy: 'item', pageSize }),
    readPages(client, 'v1_academy_exam_result', EXAM_RESULT_COLUMNS, userId, { orderBy: 'completed_at', pageSize })
  ]);
  return { caseProgress, academyPositions, academyExamResults };
}

function validTimestamp(value) {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

export function buildCloudAccountExport({ user, caseProgress, academyPositions, academyExamResults = [], appearancePreferences, exportedAt = new Date().toISOString() }) {
  if (!user || !user.id || !user.email_confirmed_at || user.is_anonymous === true) {
    throw new Error('A confirmed, non-anonymous account is required');
  }
  if (!validTimestamp(exportedAt)) throw new Error('Invalid export timestamp');
  if (!Array.isArray(caseProgress) || !Array.isArray(academyPositions) || !Array.isArray(academyExamResults)) throw new Error('Invalid export data');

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

  const examResults = academyExamResults.map((row) => {
    if (!UUID.test(row?.attempt_id || '') || !safeKey.test(row?.category || '')
      || !Number.isInteger(row?.score) || row.score < 0 || row.score > 100
      || !validTimestamp(row.completed_at)) {
      throw new Error('Invalid Academy exam result row');
    }
    return { attemptId: row.attempt_id, category: row.category, score: row.score, completedAt: row.completed_at };
  });

  return {
    format: 'LEGAL CASE account data export',
    schemaVersion: 1,
    exportedAt,
    scope: {
      included: ['confirmed account email', 'cloud case answers', 'cloud Academy course positions', 'cloud Academy practice exam results', 'allowlisted cloud appearance preferences'],
      excluded: ['IIN and name fields', 'browser-only answers, bookmarks, notes and drafts', 'admin records and other users data']
    },
    account: {
      email: typeof user.email === 'string' ? user.email : null,
      createdAt: validTimestamp(user.created_at) ? user.created_at : null
    },
    learning: { caseProgress: answers, academyPositions: positions, academyExamResults: examResults },
    appearancePreferences: sanitizeDesignPreferences(appearancePreferences)
  };
}
