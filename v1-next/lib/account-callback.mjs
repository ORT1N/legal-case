const CALLBACK_PARAMETERS = ['code', 'error', 'error_code', 'error_description', 'sb_flow_id'];

/** Complete a Supabase PKCE callback only on the account route, then scrub callback material from the address bar. */
export async function completeAccountCallback({auth, href, isAccount, replaceState}) {
  const current = new URL(href);
  const fragment = new URLSearchParams(current.hash.slice(1));
  let callbackError = isAccount
    ? current.searchParams.get('error_code') ?? fragment.get('error_code')
    : null;
  const code = isAccount ? current.searchParams.get('code') : null;
  const flowId = current.searchParams.get('sb_flow_id');
  let recoveredUser = null;

  if (isAccount && (code || callbackError || current.searchParams.has('error') || fragment.has('error'))) {
    if (!code) callbackError ??= 'link_error';
    for (const parameter of CALLBACK_PARAMETERS) current.searchParams.delete(parameter);
    current.hash = '';
    replaceState(current);
  }

  if (code) {
    const {data: {subscription}} = auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') recoveredUser = session?.user.id ?? null;
    });
    try {
      const {error} = await auth.exchangeCodeForSession(code, flowId === null ? undefined : {flowId});
      if (error) callbackError = error.code ?? 'link_error';
    } finally {
      subscription.unsubscribe();
    }
  }

  return {callbackError, recoveredUser};
}
