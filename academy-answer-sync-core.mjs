const CASE_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/;

function validAnswer(value) {
  return Number.isInteger(value) && value >= 0 && value <= 19;
}

function validRow(row) {
  return row && typeof row.case_id === 'string' && CASE_ID.test(row.case_id)
    && validAnswer(row.selected_option);
}

export function academyAnswerPayload(userId, answers) {
  if (typeof userId !== 'string' || !userId || !Array.isArray(answers)) {
    throw new TypeError('Invalid Academy answer payload');
  }
  const unique = new Map();
  for (const row of answers) {
    if (!validRow(row)) throw new TypeError('Invalid Academy answer');
    unique.set(row.case_id, row.selected_option);
  }
  return [...unique].map(([case_id, selected_option]) => ({ user_id: userId, case_id, selected_option }));
}

export function planAcademyAnswerSync(localRows, cloudRows) {
  const local = academyAnswerPayload('local', Array.isArray(localRows) ? localRows : [])
    .map(({ case_id, selected_option }) => [case_id, selected_option]);
  const cloud = new Map((Array.isArray(cloudRows) ? cloudRows : []).filter(validRow)
    .map((row) => [row.case_id, row]));
  const matching = [], localOnly = [], conflicts = [];
  for (const [caseId, answer] of local) {
    const existing = cloud.get(caseId);
    if (!existing) localOnly.push({ case_id: caseId, selected_option: answer });
    else if (existing.selected_option === answer) matching.push(caseId);
    else {
      if (typeof existing.updated_at !== 'string' || !Number.isFinite(Date.parse(existing.updated_at))) {
        throw new TypeError('Cloud answer revision is required before replacement');
      }
      conflicts.push({ case_id: caseId, selected_option: answer, updated_at: existing.updated_at });
    }
  }
  return { matching, localOnly, conflicts };
}

export function mergeAcademyAnswers(localAnswers, cloudRows) {
  const merged = Object.assign(Object.create(null), localAnswers && typeof localAnswers === 'object' ? localAnswers : {});
  let restored = 0;
  const conflicts = [];
  for (const row of Array.isArray(cloudRows) ? cloudRows : []) {
    if (!validRow(row)) continue;
    if (Object.prototype.hasOwnProperty.call(merged, row.case_id)) {
      if (merged[row.case_id] !== row.selected_option) conflicts.push(row.case_id);
      continue;
    }
    merged[row.case_id] = row.selected_option;
    restored++;
  }
  return { answers: merged, restored, conflicts };
}
