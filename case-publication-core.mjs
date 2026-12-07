import { summarizeCaseDraftReadiness, validateCaseDraftPayload } from './admin-case-draft-core.mjs';

const CASE_ID = /^[A-Za-z0-9_-]{1,80}$/;

export function isSafeAdiletUrl(value) {
  if (typeof value !== 'string' || value.length > 1000) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'adilet.zan.kz' && !url.username && !url.password
      && /^\/(?:rus|kaz|eng)\/docs\/[A-Za-z0-9_/-]+$/.test(url.pathname)
      && !url.search && !url.hash;
  } catch { return false; }
}

export function validateCaseForPublication(payload) {
  if (validateCaseDraftPayload(payload)) return 'payload';
  if (!isSafeAdiletUrl(payload.lawUrl)) return 'source';
  const readiness = summarizeCaseDraftReadiness(payload);
  return readiness.complete ? '' : 'translations';
}

export function latestPublishedCaseReleases(rows, now = Date.now()) {
  if (!Array.isArray(rows)) return [];
  const latest = new Map();
  for (const row of rows) {
    if (!row || !CASE_ID.test(row.case_id || '') || !Number.isInteger(Number(row.revision)) || Number(row.revision) < 1) continue;
    const timestamp = Date.parse(row.publish_at);
    if (!Number.isFinite(timestamp) || timestamp > now || !['published', 'scheduled', 'archived'].includes(row.status)) continue;
    if (row.status !== 'archived' && validateCaseForPublication(row.payload)) continue;
    const previous = latest.get(row.case_id);
    if (!previous || timestamp > previous.timestamp || (timestamp === previous.timestamp && Number(row.revision) >= Number(previous.row.revision))) {
      latest.set(row.case_id, { row, timestamp });
    }
  }
  return [...latest.values()].map(({ row }) => row.status === 'archived' ? ({ id: row.case_id, status: 'archived' }) : ({
    id: row.case_id,
    category: row.payload.category,
    law: row.payload.law,
    lawUrl: row.payload.lawUrl,
    title: row.payload.title,
    desc: row.payload.desc,
    options: row.payload.options,
    formats: row.payload.formats,
    correct: row.payload.correct,
    explanation: row.payload.explanation,
    status: 'published'
  }));
}

export function mergePublishedCases(localCases, releases) {
  const merged = Array.isArray(localCases) ? localCases.map(item => ({ ...item })) : [];
  const positions = new Map(merged.map((item, index) => [item.id, index]));
  for (const release of releases || []) {
    const index = positions.get(release.id);
    if (release.status === 'archived') {
      if (index !== undefined) merged[index] = { ...merged[index], status: 'archived' };
      continue;
    }
    if (index === undefined) {
      positions.set(release.id, merged.length);
      merged.push(release);
    } else {
      merged[index] = { ...merged[index], ...release };
    }
  }
  return merged;
}
