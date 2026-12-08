import assert from 'node:assert/strict';
import test from 'node:test';
import {completeAccountCallback} from '../lib/account-callback.mjs';

function authDouble({event = null, error = null} = {}) {
  let listener;
  const calls = {exchanges: [], unsubscribed: 0};
  return {
    calls,
    auth: {
      onAuthStateChange(callback) {
        listener = callback;
        return {data: {subscription: {unsubscribe() { calls.unsubscribed += 1; }}}};
      },
      async exchangeCodeForSession(...args) {
        calls.exchanges.push(args);
        if (event) listener(event, {user: {id: 'account-uid'}});
        return {error};
      },
    },
  };
}

test('PKCE password recovery captures only the account ID and removes callback secrets from the URL', async () => {
  const {auth, calls} = authDouble({event: 'PASSWORD_RECOVERY'});
  let cleanedUrl;
  const result = await completeAccountCallback({
    auth,
    href: 'https://ort1n.github.io/legal-case/account/?code=one-time-code&sb_flow_id=flow-123#access_token=secret&error=old',
    isAccount: true,
    replaceState: url => { cleanedUrl = url.href; },
  });

  assert.deepEqual(result, {callbackError: null, recoveredUser: 'account-uid'});
  assert.deepEqual(calls.exchanges, [['one-time-code', {flowId: 'flow-123'}]]);
  assert.equal(calls.unsubscribed, 1);
  assert.equal(cleanedUrl, 'https://ort1n.github.io/legal-case/account/');
  assert.doesNotMatch(cleanedUrl, /code|flow|token|error/i);
});

test('invalid callback links are scrubbed and return a safe generic error without exchange', async () => {
  const {auth, calls} = authDouble();
  let cleanedUrl;
  const result = await completeAccountCallback({
    auth,
    href: 'https://ort1n.github.io/legal-case/account/?error=access_denied&error_code=otp_expired&error_description=private%20detail#state=secret',
    isAccount: true,
    replaceState: url => { cleanedUrl = url.href; },
  });

  assert.deepEqual(result, {callbackError: 'otp_expired', recoveredUser: null});
  assert.deepEqual(calls.exchanges, []);
  assert.equal(cleanedUrl, 'https://ort1n.github.io/legal-case/account/');
});

test('non-account routes do not consume callback parameters or exchange their code', async () => {
  const {auth, calls} = authDouble();
  let replaceCount = 0;
  const result = await completeAccountCallback({
    auth,
    href: 'https://ort1n.github.io/legal-case/cases/?code=unrelated',
    isAccount: false,
    replaceState: () => { replaceCount += 1; },
  });

  assert.deepEqual(result, {callbackError: null, recoveredUser: null});
  assert.equal(replaceCount, 0);
  assert.deepEqual(calls.exchanges, []);
});

test('failed PKCE exchange always unsubscribes and exposes only the safe error code', async () => {
  const {auth, calls} = authDouble({error: {code: 'otp_expired', message: 'private diagnostic'}});
  const result = await completeAccountCallback({
    auth,
    href: 'https://ort1n.github.io/legal-case/account/?code=expired-code',
    isAccount: true,
    replaceState: () => {},
  });

  assert.deepEqual(result, {callbackError: 'otp_expired', recoveredUser: null});
  assert.equal(calls.unsubscribed, 1);
});
