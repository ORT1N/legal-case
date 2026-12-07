'use client';

import Link from 'next/link';
import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import type {Session} from '@supabase/supabase-js';
import {useLocale} from './locale';
import {hasConfirmedEmail, useAccount} from './account/auth-client';
import {accountCopy, type AccountMessage} from './account/copy';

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
  const workspaceKey = [session?.user.id ?? 'guest', props.module, props.item].join(':');
  return <LearningWorkspace key={workspaceKey} {...props}
    status={state.status} session={session} reload={reload}/>;
}

function LearningWorkspace({module, item, maximum, children, status, session, reload}: Props & {
  status: ReturnType<typeof useAccount>['state']['status'];
  session: Session | null;
  reload: () => void;
}) {
  const t = accountCopy[useLocale()];
  const [position, setPosition] = useState(0);
  const [notice, setNotice] = useState<AccountMessage | null>(null);
  const [busy, setBusy] = useState(false);
  const active = useRef<AbortController | null>(null);
  const revision = useRef(0);
  const attemptedResume = useRef(false);
  const accessToken = session?.access_token;

  useEffect(() => () => active.current?.abort(), []);

  const sync = useCallback(async (action: 'save' | 'restore', position?: number) => {
    if (!accessToken || active.current) return;
    const controller = new AbortController();
    active.current = controller;
    const save = action === 'save';
    const before = revision.current;
    const failure = save ? 'saveFailed' : 'restoreFailed';
    const headers = {Authorization: 'Bearer ' + accessToken};
    setNotice(null);
    setBusy(true);
    try {
      let expectedUpdatedAt: string | null = null;
      if (save) {
        const lookup = await fetch('/api/progress?' + new URLSearchParams({module, item}), {
          headers, cache: 'no-store', signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        if (lookup.status === 401 || lookup.status === 403) {
          setNotice('sessionExpired');
          return;
        }
        if (!lookup.ok) {
          setNotice('saveFailed');
          return;
        }
        const rows = await lookup.json();
        if (controller.signal.aborted || revision.current !== before) return;
        const current = rows[0];
        expectedUpdatedAt = current?.updated_at ?? null;
        if (current && current.position !== position &&
            !window.confirm(t.confirmOverwrite)) return;
        if (current && current.position === position) {
          setNotice('saved');
          return;
        }
      }
      const response = await fetch(save ? '/api/progress' : '/api/progress?' + new URLSearchParams({module, item}), {
        method: save ? 'POST' : 'GET',
        headers: save ? {...headers, 'Content-Type': 'application/json'} : headers,
        body: save ? JSON.stringify({module, item, position, expectedUpdatedAt}) : undefined,
        cache: 'no-store',
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;
      if (response.status === 401 || response.status === 403) {
        setNotice('sessionExpired');
      } else if (response.status === 409) {
        setNotice('progressConflict');
      } else if (!response.ok) {
        setNotice(failure);
      } else if (save) {
        if (revision.current === before) setNotice('saved');
      } else {
        const rows = await response.json();
        if (controller.signal.aborted || revision.current !== before) return;
        const saved = rows[0]?.position;
        if (saved === undefined) {
          setNotice('empty');
        } else if (!Number.isInteger(saved) || saved < 0 || saved > maximum) {
          setNotice('restoreFailed');
        } else {
          setPosition(saved);
          setNotice('restored');
        }
      }
    } catch {
      if (!controller.signal.aborted) setNotice(failure);
    } finally {
      if (active.current === controller) active.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }, [accessToken, module, item, maximum]);

  useEffect(() => {
    if (!accessToken || new URLSearchParams(window.location.search).get('resume') !== '1') return;
    const timer = window.setTimeout(() => {
      if (attemptedResume.current || revision.current > 0 || active.current) return;
      attemptedResume.current = true;
      void sync('restore');
    }, 0);
    return () => window.clearTimeout(timer);
  }, [accessToken, sync]);

  return <>
    {children(position, value => {
      revision.current += 1;
      setPosition(value);
      setNotice(null);
    })}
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
      ) : status === 'ready' ? <Link className="button" href="/account">{t.signInProgress}</Link> : (
        <>
          <p role="status">{t[status]}</p>
          {status === 'unavailable' && <button onClick={reload}>{t.retry}</button>}
        </>
      )}
    </aside>
  </>;
}
