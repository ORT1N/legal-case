'use client';

import type {Session, SupabaseClient} from '@supabase/supabase-js';
import {useEffect, useState} from 'react';
import {isAccountPath} from '../../lib/site-path';
import {completeAccountCallback} from '../../lib/account-callback.mjs';
import {getSupabaseBrowserClient} from '../../lib/supabase-browser';

type Connection = {
  client: SupabaseClient;
  callbackError: string | null;
  recoveredUser: string | null;
};

let connection: Promise<Connection | null> | undefined;

function connect() {
  connection ??= (async () => {
    const client = getSupabaseBrowserClient();
    if (!client) return null;

    const callbackUrl = new URL(window.location.href);
    const isAccount = isAccountPath(callbackUrl.pathname);
    const {callbackError, recoveredUser} = await completeAccountCallback({
      auth: client.auth,
      href: callbackUrl.href,
      isAccount,
      replaceState: (url: URL) => window.history.replaceState(null, '', url),
    });
    return {client, callbackError, recoveredUser};
  })().catch(error => {
    connection = undefined;
    throw error;
  });
  return connection;
}

export const hasConfirmedEmail = (session: Session | null) =>
  !!session?.user.email && !!session.user.email_confirmed_at && session.user.is_anonymous === false;

type AccountState =
  | {status: 'loading' | 'disabled' | 'unavailable'}
  | {status: 'ready'; client: SupabaseClient; session: Session | null; callbackError: string | null; recoveredUser: string | null};

export function useAccount() {
  const [state, setState] = useState<AccountState>({status: 'loading'});
  const [attempt, retry] = useState(0);

  useEffect(() => {
    let disposed = false;
    let unsubscribe: (() => void) | undefined;
    connect().then(result => {
      if (disposed) return;
      if (!result) {
        setState({status: 'disabled'});
        return;
      }
      const {client, callbackError, recoveredUser} = result;
      const {data} = client.auth.onAuthStateChange((_event, session) => {
        if (!disposed) setState({status: 'ready', client, session, callbackError, recoveredUser});
      });
      unsubscribe = () => data.subscription.unsubscribe();
    }).catch(() => {
      if (!disposed) setState({status: 'unavailable'});
    });
    return () => {
      disposed = true;
      unsubscribe?.();
    };
  }, [attempt]);

  return {state, reload: () => {
    setState({status: 'loading'});
    retry(value => value + 1);
  }};
}
