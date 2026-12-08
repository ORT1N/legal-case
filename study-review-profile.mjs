const USER_KEY = 'lc_current_user_v2_competition5';
const USERS_KEY = 'lc_users_v2_competition5';
const PROFILE_SCOPE = /^u_[A-Za-z0-9_-]{12,60}$/;
const SAFE_ID = /^[A-Za-z0-9_-]{1,100}$/;

function object(value) {
  try {
    const result = JSON.parse(value || '{}');
    return result && typeof result === 'object' && !Array.isArray(result) ? result : {};
  } catch { return {}; }
}

function idFromStoredSession(storage, key) {
  if (!storage || typeof key !== 'string' || !key) return '';
  try {
    const id = JSON.parse(storage.getItem(key) || 'null')?.user?.id;
    return typeof id === 'string' && SAFE_ID.test(id) ? id : '';
  } catch { return ''; }
}

export function resolveStudyReviewContext({localStorage, sessionStorage, cloudStorageKey = '', cloudAuthenticated = false, randomUUID = () => globalThis.crypto?.randomUUID?.() || ''} = {}) {
  if (!localStorage || !sessionStorage) return {storage: null, scope: null, error: 'storage-unavailable'};
  try {
    if (sessionStorage.getItem('lc_demo5')) return {storage: sessionStorage, scope: 'demo', error: ''};
    if (cloudAuthenticated === null) return {storage: null, scope: null, error: 'auth-unverified'};
    if (cloudAuthenticated) {
      const cloudId = idFromStoredSession(localStorage, cloudStorageKey);
      return cloudId
        ? {storage: localStorage, scope: `cloud_${cloudId}`, error: ''}
        : {storage: null, scope: null, error: 'cloud-scope-unavailable'};
    }

    const current = object(localStorage.getItem(USER_KEY));
    if (!Object.keys(current).length) return {storage: localStorage, scope: 'guest', error: ''};
    if (typeof current.iin !== 'string' || !/^\d{12}$/.test(current.iin)) return {storage: null, scope: null, error: 'profile-unavailable'};

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (!Array.isArray(users)) return {storage: null, scope: null, error: 'profile-unavailable'};
    const index = users.findIndex(user => user && user.iin === current.iin && !user.blocked);
    if (index < 0) return {storage: null, scope: null, error: 'profile-unavailable'};
    const profile = {...users[index]};
    let scope = typeof profile.caseDraftScope === 'string' && PROFILE_SCOPE.test(profile.caseDraftScope)
      ? profile.caseDraftScope : '';
    if (!scope) {
      const id = randomUUID();
      if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{12,60}$/.test(id)) return {storage: null, scope: null, error: 'scope-unavailable'};
      scope = `u_${id}`;
      profile.caseDraftScope = scope;
      users[index] = profile;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    if (current.caseDraftScope !== scope) localStorage.setItem(USER_KEY, JSON.stringify({...current, caseDraftScope: scope}));
    return {storage: localStorage, scope: `profile_${scope}`, error: ''};
  } catch { return {storage: null, scope: null, error: 'profile-unavailable'}; }
}
