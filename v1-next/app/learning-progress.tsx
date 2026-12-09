'use client';

import Link from 'next/link';
import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import type {Session, SupabaseClient} from '@supabase/supabase-js';
import {useLocale} from './locale';
import {hasConfirmedEmail, useAccount} from './account/auth-client';
import {accountCopy, type AccountMessage} from './account/copy';
import {isVerifiedLearner, saveLearningPosition, validLearningPosition} from '../lib/learning-progress-core.mjs';
import {readLocalPosition, writeLocalPosition} from '../lib/local-learning-data.mjs';

type ProgressItem = {
  module: 'academy' | 'cases' | 'simulator' | 'exam' | 'study';
  item: string;
  maximum: number;
};

type Props = ProgressItem & {
  children: (position: number, setPosition: (position: number) => void) => ReactNode;
};

export function LearningProgress(props: Props) {
  const {state, reload} = useAccount();
  const session = state.status === 'ready' && hasConfirmedEmail(state.session) ? state.session : null;
  const client = session && state.status === 'ready' ? state.client : null;
  const localScope = state.status === 'ready' ? session?.user.id ?? 'guest' : null;
  const workspaceKey = [session?.user.id ?? 'guest', props.module, props.item].join(':');
  return <LearningWorkspace key={workspaceKey} {...props}
    status={state.status} session={session} client={client} localScope={localScope} reload={reload}/>;
}

function LearningWorkspace({module, item, maximum, children, status, session, client, localScope, reload}: Props & {
  status: ReturnType<typeof useAccount>['state']['status'];
  session: Session | null;
  client: SupabaseClient | null;
  localScope: string | null;
  reload: () => void;
}) {
  const t = accountCopy[useLocale()];
  const [position, setPosition] = useState(0);
  const [notice, setNotice] = useState<AccountMessage | null>(null);
  const [busy, setBusy] = useState(false);
  const active = useRef<AbortController | null>(null);
  const revision = useRef(0);
  const attemptedResume = useRef(false);
  useEffect(() => () => active.current?.abort(), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !localScope) return;
    const saved = readLocalPosition(window.localStorage, module, item, maximum, undefined, localScope);
    if (revision.current === 0 && saved > 0) setPosition(saved);
  }, [module, item, maximum, localScope]);

  const selectPosition = useCallback((value: number) => {
    revision.current += 1;
    if (validLearningPosition({module, item, position: value, maximum})) {
      if (localScope) {
        try { writeLocalPosition(window.localStorage, module, item, value, maximum, undefined, localScope); } catch {}
      }
      setNotice(value > 0 ? 'localSaved' : 'localEmpty');
    } else {
      setNotice(null);
    }
    setPosition(value);
  }, [module, item, maximum, localScope]);

  const sync = useCallback(async (action: 'save' | 'restore', position?: number) => {
    if (!client || !session || active.current) return;
    const controller = new AbortController();
    active.current = controller;
    const save = action === 'save';
    const before = revision.current;
    const failure = save ? 'saveFailed' : 'restoreFailed';
    setNotice(null);
    setBusy(true);
    try {
      const {data: {user}, error: authError} = await client.auth.getUser();
      if (controller.signal.aborted) return;
      if (authError || !isVerifiedLearner(user, session.user.id)) {
        setNotice('sessionExpired');
      } else {
        if (save) {
          if (typeof position !== 'number' || !validLearningPosition({module, item, position, maximum})) {
            setNotice('saveFailed');
            return;
          }
          const result = await saveLearningPosition(client, {
            userId: user.id, module, item, position,
            confirmOverwrite: () => window.confirm(t.confirmOverwrite),
          });
          if (controller.signal.aborted) return;
          if (result.status === 'conflict') setNotice('progressConflict');
          else if (result.status === 'error') setNotice(result.error.code === '42501' ? 'sessionExpired' : failure);
          else if (result.status === 'saved' && revision.current === before) setNotice('saved');
        } else {
          const {data, error} = await client.from('v1_learning_position')
            .select('position')
            .eq('user_id', user.id)
            .eq('module', module)
            .eq('item', item)
            .maybeSingle();
          if (controller.signal.aborted || revision.current !== before) return;
          if (error) {
            setNotice(error.code === '42501' ? 'sessionExpired' : failure);
          } else if (data?.position === undefined || data.position === null) {
            setNotice('empty');
          } else if (!Number.isInteger(data.position) || data.position < 0 || data.position > maximum) {
            setNotice('restoreFailed');
          } else {
            setPosition(data.position);
            if (localScope) {
              try { writeLocalPosition(window.localStorage, module, item, data.position, maximum, undefined, localScope); } catch {}
            }
            setNotice('restored');
          }
        }
      }
    } catch {
      if (!controller.signal.aborted) setNotice(failure);
    } finally {
      if (active.current === controller) active.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }, [client, session, module, item, maximum, localScope]);

  useEffect(() => {
    if (!client || !session || new URLSearchParams(window.location.search).get('resume') !== '1') return;
    const timer = window.setTimeout(() => {
      if (attemptedResume.current || revision.current > 0 || active.current) return;
      attemptedResume.current = true;
      void sync('restore');
    }, 0);
    return () => window.clearTimeout(timer);
  }, [client, session, sync]);

  return <>
    {children(position, selectPosition)}
    <aside className="tile cloud-progress">
      <h2>{t.progress}</h2>
      {session ? (
        <>
          <div className="progress-actions">
            <button disabled={busy} onClick={() => void sync('save', position)}>{t.save}</button>
            <button disabled={busy} onClick={() => void sync('restore')}>{t.restore}</button>
          </div>
          {module === 'exam' && <p>{t.exam}</p>}
          <p role="status">{busy ? t.working : notice ? t[notice] : ''}</p>
          {notice === 'sessionExpired' && <Link className="button" href="/account">{t.account}</Link>}
        </>
      ) : (
        <>
          <p role="status">{position > 0 ? t.localSaved : t.localEmpty}</p>
          <p>{t.localSync}</p>
          <Link className="button" href="/account">{t.signInProgress}</Link>
          {status === 'unavailable' && <button onClick={reload}>{t.retry}</button>}
        </>
      )}
    </aside>
  </>;
}
