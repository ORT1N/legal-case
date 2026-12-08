'use client';

import Link from 'next/link';
import {useState, type FormEvent} from 'react';
import type {Session, SupabaseClient} from '@supabase/supabase-js';
import {LanguageSelect, useLocale} from '../locale';
import {hasConfirmedEmail, useAccount} from './auth-client';
import {accountCopy, type AccountMessage} from './copy';
import {sitePath} from '../../lib/site-path';

type Mode = 'login' | 'signup' | 'sendRecovery' | 'resend';

function authMessage(error: unknown): AccountMessage {
  if (!error || typeof error !== 'object') return 'failed';
  const {code, status, name} = error as {code?: string; status?: number; name?: string};
  if (status === 429) return 'limited';
  if (name === 'AuthRetryableFetchError' || name === 'TypeError') return 'unavailable';
  switch (code) {
    case 'invalid_credentials': return 'invalid';
    case 'email_not_confirmed': return 'unconfirmed';
    case 'weak_password': return 'weak';
    case 'same_password': return 'same';
    case 'email_address_invalid': return 'invalidEmail';
    case 'email_address_not_authorized': return 'mailDenied';
    default: return 'failed';
  }
}

function AccountForm({client, session, callbackError, recoveredUser}: {
  client: SupabaseClient;
  session: Session | null;
  callbackError: string | null;
  recoveredUser: string | null;
}) {
  const t = accountCopy[useLocale()];
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<AccountMessage | null>(callbackError ? 'expired' : null);
  const [passwordUser, setPasswordUser] = useState(recoveredUser);
  const changePassword = !!session && session.user.id === passwordUser;
  const signedIn = hasConfirmedEmail(session);
  const needsPassword = mode === 'login' || mode === 'signup';

  function switchMode(next: Mode) {
    setMode(next);
    setNotice(null);
  }

  async function perform(action: () => Promise<AccountMessage | null>) {
    if (busy) return;
    setBusy(true);
    setNotice(null);
    try {
      setNotice(await action());
    } catch (error) {
      setNotice(authMessage(error));
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = event.currentTarget.elements.namedItem('password') as HTMLInputElement | null;
    const password = field?.value ?? '';
    void perform(async () => {
      if (changePassword && session) {
        const {error} = await client.auth.updateUser({password});
        if (error) throw error;
        setPasswordUser(null);
        return 'passwordChanged';
      }

      const address = email.trim();
      const redirectTo = new URL(sitePath('/account/'), window.location.origin).href;
      if (mode === 'sendRecovery') {
        const {error} = await client.auth.resetPasswordForEmail(address, {redirectTo});
        if (error) throw error;
        return 'checkRecovery';
      }
      if (mode === 'resend') {
        const {error} = await client.auth.resend({type: 'signup', email: address, options: {emailRedirectTo: redirectTo}});
        if (error) throw error;
        return 'checkMail';
      }
      if (mode === 'signup') {
        const {data, error} = await client.auth.signUp({email: address, password, options: {emailRedirectTo: redirectTo}});
        if (error) throw error;
        if (field) field.value = '';
        return hasConfirmedEmail(data.session) ? null : 'checkMail';
      }
      const {error} = await client.auth.signInWithPassword({email: address, password});
      if (error) throw error;
      return null;
    });
  }

  function logout() {
    void perform(async () => {
      const {error} = await client.auth.signOut({scope: 'local'});
      if (error) throw error;
      setPasswordUser(null);
      switchMode('login');
      setEmail('');
      return 'signedOut';
    });
  }

  return <>
    {session && (
      <div className="account-session">
        <p>{signedIn ? t.signedIn : t.unconfirmed} <strong>{session.user.email}</strong></p>
        <div className="account-options">
          {signedIn && !changePassword && (
            <button type="button" disabled={busy} onClick={() => {
              setNotice(null);
              setPasswordUser(session.user.id);
            }}>{t.changePassword}</button>
          )}
          {signedIn && <Link className="button" href="/profile">{t.progress}</Link>}
          <button type="button" disabled={busy} onClick={logout}>{t.logout}</button>
        </div>
      </div>
    )}
    {(!session || changePassword) && (
      <form className="account-form" key={session?.user.id ?? mode} onSubmit={submit}>
        {!session && (
          <label>{t.email}
            <input type="email" required autoComplete="email" value={email} disabled={busy}
              onChange={event => setEmail(event.target.value)}/>
          </label>
        )}
        {(changePassword || needsPassword) && (
          <label>{changePassword ? t.newPassword : t.password}
            <input type="password" name="password" required minLength={changePassword || mode === 'signup' ? 8 : undefined}
              autoComplete={changePassword || mode === 'signup' ? 'new-password' : 'current-password'}
              disabled={busy}/>
          </label>
        )}
        <button className="button primary" disabled={busy}>{changePassword ? t.changePassword : t[mode]}</button>
      </form>
    )}
    {!session && (
      <div className="account-options">
        {mode !== 'login' && <button disabled={busy} onClick={() => switchMode('login')}>{t.login}</button>}
        {mode !== 'signup' && <button disabled={busy} onClick={() => switchMode('signup')}>{t.signup}</button>}
        {mode !== 'resend' && <button disabled={busy} onClick={() => switchMode('resend')}>{t.resend}</button>}
        {mode !== 'sendRecovery' && <button disabled={busy} onClick={() => switchMode('sendRecovery')}>{t.forgot}</button>}
      </div>
    )}
    <p role="status">{busy ? t.working : notice ? t[notice] : ''}</p>
  </>;
}

export default function AccountPage() {
  const t = accountCopy[useLocale()];
  const {state, reload} = useAccount();
  return (
    <main className="account-page">
      <section>
        <nav className="account-nav" aria-label={t.account}>
          <Link href="/">{t.home}</Link>
          <LanguageSelect/>
        </nav>
        <h1>{t.account}</h1>
        <p>{t.stage}</p>
        <div className="tile">
          {state.status === 'ready' ? <AccountForm {...state}/> : (
            <p role="status">{t[state.status]}</p>
          )}
          {state.status === 'unavailable' && <button onClick={reload}>{t.retry}</button>}
        </div>
      </section>
    </main>
  );
}
