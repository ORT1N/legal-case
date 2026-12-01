'use client';

import {createClient, type Session, type SupabaseClient} from '@supabase/supabase-js';
import {useEffect, useState} from 'react';

type Connection = {
  client: SupabaseClient;
  callbackError: string | null;
  recoveredUser: string | null;
};

let connection: Promise<Connection | null> | undefined;

function connect() {
  connection ??= (async () => {
    const response = await fetch('/api/account/config', {cache: 'no-store'});
    if (response.status === 503) return null;
    if (!response.ok) throw new Error('Account config unavailable');
    const {url, key} = await response.json();

    const current = new URL(window.location.href);
    const fragment = new URLSearchParams(current.hash.slice(1));
    const isAccount = current.pathname === '/account';
    let callbackError = isAccount
      ? current.searchParams.get('error_code') ?? fragment.get('error_code')
      : null;
    const code = isAccount ? current.searchParams.get('code') : null;
    const flowId = current.searchParams.get('sb_flow_id');
    let recoveredUser: string | null = null;
    if (isAccount && (code || callbackError || current.searchParams.has('error') || fragment.has('error'))) {
      if (!code) callbackError ??= 'link_error';
      for (const param of ['code', 'error', 'error_code', 'error_description', 'sb_flow_id']) current.searchParams.delete(param);
      current.hash = '';
      window.history.replaceState(null, '', current);
    }

    const client = createClient(url, key, {
      auth: {flowType: 'pkce', detectSessionInUrl: false},
    });
    if (code) {
      const {data: {subscription}} = client.auth.onAuthStateChange((event, session) => {
        if (event === 'PASSWORD_RECOVERY') recoveredUser = session?.user.id ?? null;
      });
      try {
        const {error} = await client.auth.exchangeCodeForSession(code, flowId === null ? undefined : {flowId});
        if (error) callbackError = error.code ?? 'link_error';
      } finally {
        subscription.unsubscribe();
      }
    }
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
