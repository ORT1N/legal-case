(() => {
  'use strict';
  const hasOwn = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
  const validCaseId = (value) => typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(value);
  const validAnswer = (value) => Number.isInteger(value) && value >= 0 && value <= 19;
  function toRows(progress) {
    const rows = [];
    let skipped = 0;
    if (!progress || typeof progress !== 'object' || Array.isArray(progress)) return { rows, skipped: 1 };
    for (const [caseId, selectedOption] of Object.entries(progress)) {
      if (!validCaseId(caseId) || !validAnswer(selectedOption)) { skipped += 1; continue; }
      rows.push({ case_id: caseId, selected_option: selectedOption });
    }
    return { rows, skipped };
  }
  function plan(localRows, cloudRows) {
    const local = new Map(localRows.map((row) => [row.case_id, row.selected_option]));
    const cloud = new Map(cloudRows.map((row) => [row.case_id, row.selected_option]));
    const matching = [], conflicts = [], localOnly = [], cloudOnly = [];
    for (const [caseId, selectedOption] of local) {
      if (!cloud.has(caseId)) localOnly.push({ case_id: caseId, selected_option: selectedOption });
      else if (cloud.get(caseId) === selectedOption) matching.push(caseId);
      else conflicts.push({ case_id: caseId, selected_option: selectedOption });
    }
    for (const [caseId, selectedOption] of cloud) if (!local.has(caseId)) cloudOnly.push({ case_id: caseId, selected_option: selectedOption });
    return { localRows: [...local].map(([case_id, selected_option]) => ({ case_id, selected_option })), matching, conflicts, localOnly, cloudOnly };
  }
  function mergeLocal(existing, cloudRows) {
    const source = existing && typeof existing === 'object' && !Array.isArray(existing) ? existing : {};
    const merged = Object.assign(Object.create(null), source);
    let restored = 0, conflicts = 0;
    for (const row of cloudRows) {
      if (!validCaseId(row.case_id) || !validAnswer(row.selected_option)) continue;
      if (hasOwn(merged, row.case_id)) { if (merged[row.case_id] !== row.selected_option) conflicts += 1; continue; }
      merged[row.case_id] = row.selected_option;
      restored += 1;
    }
    return { progress: merged, restored, conflicts };
  }
  window.LEGAL_CASE_PROGRESS_SYNC = Object.freeze({ toRows, plan, mergeLocal });
})();
