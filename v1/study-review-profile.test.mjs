import assert from 'node:assert/strict';
import test from 'node:test';
import {resolveStudyReviewContext} from '../study-review-profile.mjs';

const USER_KEY = 'lc_current_user_v2_competition5';
const USERS_KEY = 'lc_users_v2_competition5';

function storage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    values,
  };
}

test('review context separates guests, demo sessions, cloud IDs and local profiles', () => {
  const local = storage();
  const session = storage();
  assert.deepEqual(resolveStudyReviewContext({localStorage: local, sessionStorage: session}), {storage: local, scope: 'guest', error: ''});
  session.setItem('lc_demo5', 'active');
  assert.deepEqual(resolveStudyReviewContext({localStorage: local, sessionStorage: session}), {storage: session, scope: 'demo', error: ''});
  session.setItem('lc_demo5', '');
  local.setItem('auth-key', JSON.stringify({user: {id: 'user_1234567890'}}));
  assert.deepEqual(resolveStudyReviewContext({localStorage: local, sessionStorage: session, cloudStorageKey: 'auth-key'}), {storage: local, scope: 'guest', error: ''});
  assert.deepEqual(resolveStudyReviewContext({localStorage: local, sessionStorage: session, cloudStorageKey: 'auth-key', cloudAuthenticated: true}), {storage: local, scope: 'cloud_user_1234567890', error: ''});
  assert.deepEqual(resolveStudyReviewContext({localStorage: local, sessionStorage: session, cloudStorageKey: 'auth-key', cloudAuthenticated: null}), {storage: null, scope: null, error: 'auth-unverified'});
  assert.deepEqual(resolveStudyReviewContext({localStorage: local, sessionStorage: session, cloudStorageKey: 'missing-key', cloudAuthenticated: true}), {storage: null, scope: null, error: 'cloud-scope-unavailable'});
});

test('local profile scope is a persisted random token and never embeds the IIN', () => {
  const iin = '123456789012';
  const record = {iin, name: 'Learner', blocked: false};
  const local = storage({
    [USER_KEY]: JSON.stringify(record),
    [USERS_KEY]: JSON.stringify([record]),
  });
  const session = storage();
  const context = resolveStudyReviewContext({localStorage: local, sessionStorage: session, randomUUID: () => '123e4567-e89b-12d3-a456-426614174000'});
  assert.equal(context.scope, 'profile_u_123e4567-e89b-12d3-a456-426614174000');
  assert.equal(context.storage, local);
  assert.equal(context.error, '');
  assert.equal(local.values.get(USERS_KEY).includes(iin), true);
  assert.equal(context.scope.includes(iin), false);
  assert.equal(local.values.get('lc_study_review_v1:' + context.scope), undefined);
  const userAfter = JSON.parse(local.getItem(USER_KEY));
  assert.equal(userAfter.caseDraftScope, 'u_123e4567-e89b-12d3-a456-426614174000');
  assert.equal(userAfter.name, 'Learner');
});

test('profile identity mismatch fails closed instead of sharing guest progress', () => {
  const current = {iin: '123456789012'};
  const local = storage({[USER_KEY]: JSON.stringify(current), [USERS_KEY]: '[]'});
  const context = resolveStudyReviewContext({localStorage: local, sessionStorage: storage()});
  assert.equal(context.scope, null);
  assert.equal(context.storage, null);
  assert.equal(context.error, 'profile-unavailable');
});
