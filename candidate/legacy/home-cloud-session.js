(() => {
  'use strict';

  const config = window.LEGAL_CASE_CLOUD_CONFIG;
  if (!config?.storageKey) {
    window.LEGAL_CASE_HOME_AUTHENTICATED = false;
    window.LEGAL_CASE_HOME_AUTH_STATUS = 'ready';
    return;
  }

  const eventName = 'legal-case-home-auth-state';
  let client = null;
  let clientPromise = null;
  let validationRevision = 0;

  function publish(authenticated) {
    window.LEGAL_CASE_HOME_AUTHENTICATED = authenticated;
    window.LEGAL_CASE_HOME_AUTH_STATUS = 'ready';
    document.dispatchEvent(new CustomEvent(eventName, { detail: { authenticated } }));
  }

  function hasStoredSession() {
    try { return Boolean(localStorage.getItem(config.storageKey)); }
    catch { return false; }
  }

  window.LEGAL_CASE_HOME_AUTH_STATUS = hasStoredSession() ? 'checking' : 'ready';

  function loadClientLibrary() {
    if (window.supabase?.createClient) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL('vendor/supabase-js-2.120.0.js', location.href).href;
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  async function verifyUser() {
    const revision = ++validationRevision;
    if (!hasStoredSession()) {
      publish(false);
      return;
    }
    try {
      const { data, error } = await client.auth.getUser();
      if (revision !== validationRevision || !hasStoredSession()) return;
      if (error) return;
      publish(Boolean(data?.user?.id));
    } catch {
      // A network failure cannot establish that the session is valid.
    }
  }

  async function initializeClient() {
    if (!hasStoredSession()) {
      publish(false);
      return;
    }
    if (!clientPromise) {
      clientPromise = (async () => {
        await loadClientLibrary();
        if (!window.supabase?.createClient) throw new Error('Auth client unavailable');
        client = window.supabase.createClient(config.projectUrl, config.publishableKey, {
          auth: { storageKey: config.storageKey, flowType: 'pkce', detectSessionInUrl: false }
        });
        client.auth.onAuthStateChange((event) => {
          if (event === 'SIGNED_OUT') publish(false);
          else if (['INITIAL_SESSION', 'SIGNED_IN', 'TOKEN_REFRESHED', 'USER_UPDATED'].includes(event)) {
            queueMicrotask(() => { void verifyUser(); });
          }
        });
      })().catch(() => {
        clientPromise = null;
        throw new Error('Auth client unavailable');
      });
    }
    try {
      await clientPromise;
      await verifyUser();
    } catch {
      // Keep the interface in its guest state when Auth cannot be verified.
    }
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== config.storageKey && event.key !== null) return;
    if (!hasStoredSession()) {
      validationRevision += 1;
      publish(false);
    } else {
      void initializeClient();
    }
  });

  void initializeClient();
})();
