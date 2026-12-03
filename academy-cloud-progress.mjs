import {
  isConfirmedLearner,
  isPositionInCourse,
  itemForCategory,
  examResultFromCloud,
  examResultPayload,
  nextRevision,
  progressPayload,
} from './academy-cloud-progress-core.mjs';

const byId = id => document.getElementById(id);
const panel = byId('academyCloudProgress');
const actions = byId('academyCloudActions');
const signIn = byId('academyCloudSignIn');
const saveButton = byId('academyCloudSave');
const restoreButton = byId('academyCloudRestore');
const status = byId('academyCloudStatus');
const examSaveButton = byId('academyExamSyncSave');
const examRestoreButton = byId('academyExamSyncRestore');
const examDeleteButton = byId('academyExamSyncDelete');
let client = null;
let authSubscription = null;
let signedIn = false;
let busy = false;
let refreshScheduled = false;
let statusKey = 'cloudChecking';

function message(key) {
  return window.LEGAL_CASE_ACADEMY_PROGRESS?.text(key) || key;
}

function setStatus(key) {
  statusKey = key;
  status.textContent = message(key);
}

function renderAccess() {
  actions.hidden = !signedIn;
  signIn.hidden = signedIn;
  saveButton.disabled = busy;
  restoreButton.disabled = busy;
  examSaveButton.disabled = busy;
  examRestoreButton.disabled = busy;
  examDeleteButton.disabled = busy;
  panel.dataset.busy = String(busy);
  status.textContent = message(statusKey);
}

function scheduleAccountRefresh() {
  if (refreshScheduled) return;
  refreshScheduled = true;
  window.setTimeout(() => {
    refreshScheduled = false;
    void refreshAccount();
  }, 0);
}

async function verifiedAccount() {
  const { data: { session }, error: sessionError } = await client.auth.getSession();
  if (sessionError) throw sessionError;
  if (!session) return { user: null, reason: 'signedOut' };
  const { data, error } = await client.auth.getUser();
  if (error) throw error;
  if (!isConfirmedLearner(data?.user)) return { user: null, reason: 'unconfirmed' };
  return { user: data.user, reason: '' };
}

async function refreshAccount() {
  try {
    const account = await verifiedAccount();
    signedIn = Boolean(account.user);
    statusKey = account.user ? 'cloudReady' : 'cloudSignInNeeded';
  } catch {
    signedIn = false;
    statusKey = 'cloudFailed';
  }
  renderAccess();
}

async function currentAccount() {
  const account = await verifiedAccount();
  if (!account.user) {
    signedIn = false;
    renderAccess();
    setStatus('cloudSignInNeeded');
    return null;
  }
  signedIn = true;
  renderAccess();
  return account.user;
}

function selection() {
  const current = window.LEGAL_CASE_ACADEMY_PROGRESS?.getCurrent();
  if (!current || !isPositionInCourse(current.position, current.courseLength)) return null;
  return current;
}

async function readCloudPosition(userId, item) {
  const { data, error } = await client.from('v1_learning_position')
    .select('position,updated_at')
    .eq('user_id', userId)
    .eq('module', 'academy')
    .eq('item', item)
    .maybeSingle();
  if (error) throw error;
  return data || null;
}

function setBusy(value) {
  busy = value;
  renderAccess();
}

async function savePosition() {
  if (busy) return;
  setBusy(true);
  try {
    const user = await currentAccount();
    if (!user) return;
    const current = selection();
    if (!current) { setStatus('cloudInvalid'); return; }
    const item = itemForCategory(current.category);
    const existing = await readCloudPosition(user.id, item);
    if (existing && !isPositionInCourse(existing.position, current.courseLength)) {
      setStatus('cloudInvalid');
      return;
    }
    if (existing?.position === current.position) {
      setStatus('cloudAlreadySaved');
      return;
    }
    if (existing && !window.confirm(message('cloudConfirmOverwrite'))) {
      setStatus('cloudCancelled');
      return;
    }

    if (existing) {
      const payload = progressPayload(user.id, current.category, current.position,
        nextRevision(existing.updated_at));
      const { data, error } = await client.from('v1_learning_position')
        .update({ position: payload.position, updated_at: payload.updated_at })
        .eq('user_id', user.id)
        .eq('module', payload.module)
        .eq('item', payload.item)
        .eq('updated_at', existing.updated_at)
        .select('position')
        .maybeSingle();
      if (error) {
        if (error.code === '23505') { setStatus('cloudConflict'); return; }
        throw error;
      }
      if (!data) { setStatus('cloudConflict'); return; }
    } else {
      const payload = progressPayload(user.id, current.category, current.position);
      const { error } = await client.from('v1_learning_position').insert(payload);
      if (error) {
        if (error.code === '23505') { setStatus('cloudConflict'); return; }
        throw error;
      }
    }
    setStatus('cloudSaved');
  } catch {
    setStatus('cloudFailed');
  } finally {
    setBusy(false);
  }
}

async function restorePosition() {
  if (busy) return;
  setBusy(true);
  try {
    const user = await currentAccount();
    if (!user) return;
    const current = selection();
    if (!current) { setStatus('cloudInvalid'); return; }
    const item = itemForCategory(current.category);
    const saved = await readCloudPosition(user.id, item);
    if (!saved) { setStatus('cloudMissing'); return; }
    if (!isPositionInCourse(saved.position, current.courseLength)) {
      setStatus('cloudInvalid');
      return;
    }
    const restored = window.LEGAL_CASE_ACADEMY_PROGRESS.restorePosition(current.category, saved.position);
    if (!restored) { setStatus('cloudInvalid'); return; }
    setStatus('cloudRestored');
  } catch {
    setStatus('cloudFailed');
  } finally {
    setBusy(false);
  }
}

async function saveExamResults() {
  if (busy) return;
  setBusy(true);
  try {
    const user = await currentAccount();
    if (!user) return;
    const progress = window.LEGAL_CASE_ACADEMY_PROGRESS;
    const exams = progress?.getExamResults?.() || [];
    if (!exams.length) { setStatus('examSyncEmpty'); return; }
    const rows = exams.map((exam) => examResultPayload(user.id, exam));
    const { error } = await client.from('v1_academy_exam_result')
      .upsert(rows, { onConflict: 'user_id,attempt_id', ignoreDuplicates: true });
    if (error) throw error;
    setStatus('examSyncSaved');
  } catch {
    setStatus('examSyncFailed');
  } finally {
    setBusy(false);
  }
}

async function restoreExamResults() {
  if (busy) return;
  setBusy(true);
  try {
    const user = await currentAccount();
    if (!user) return;
    const { data, error } = await client.from('v1_academy_exam_result')
      .select('attempt_id,category,score,completed_at')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false })
      .limit(50);
    if (error) throw error;
    const exams = (Array.isArray(data) ? data : []).map(examResultFromCloud).filter(Boolean);
    if (!exams.length) { setStatus('examSyncCloudEmpty'); return; }
    window.LEGAL_CASE_ACADEMY_PROGRESS?.mergeExamResults?.(exams);
    setStatus('examSyncRestored');
  } catch {
    setStatus('examSyncFailed');
  } finally {
    setBusy(false);
  }
}

async function deleteExamResults() {
  if (busy || !window.confirm(message('examSyncDeleteConfirm'))) return;
  setBusy(true);
  try {
    const user = await currentAccount();
    if (!user) return;
    const { error } = await client.from('v1_academy_exam_result')
      .delete()
      .eq('user_id', user.id);
    if (error) throw error;
    setStatus('examSyncDeleted');
  } catch {
    setStatus('examSyncFailed');
  } finally {
    setBusy(false);
  }
}

saveButton.addEventListener('click', savePosition);
restoreButton.addEventListener('click', restorePosition);
examSaveButton.addEventListener('click', saveExamResults);
examRestoreButton.addEventListener('click', restoreExamResults);
examDeleteButton.addEventListener('click', deleteExamResults);
window.addEventListener('academy-language-changed', renderAccess);
window.addEventListener('academy-position-changed', () => setStatus(signedIn ? 'cloudReady' : 'cloudSignInNeeded'));
window.addEventListener('academy-exam-history-changed', () => setStatus(signedIn ? 'cloudReady' : 'cloudSignInNeeded'));

try {
  const config = window.LEGAL_CASE_CLOUD_CONFIG;
  if (!config || !window.supabase?.createClient) throw new Error('Cloud client unavailable');
  client = window.supabase.createClient(config.projectUrl, config.publishableKey, {
    auth: { storageKey: config.storageKey, flowType: 'pkce', detectSessionInUrl: false },
  });
  const authChange = client.auth.onAuthStateChange(scheduleAccountRefresh);
  authSubscription = authChange.data.subscription;
  window.addEventListener('pagehide', () => authSubscription?.unsubscribe(), { once: true });
  scheduleAccountRefresh();
} catch {
  signedIn = false;
  statusKey = 'cloudFailed';
  renderAccess();
}
