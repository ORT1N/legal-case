// Server-side adapter for the isolated STAGING project.
const stagingRef = 'rtnhwidbopocjpaxtnrb';
const maxBodyBytes = 2048;
const modules = ['academy', 'cases', 'simulator', 'exam', 'study'];

export function config(env) {
  const {LEGAL_TEST_BACKEND, LEGAL_TEST_PROJECT_REF, LEGAL_TEST_PUBLISHABLE_KEY} = env;
  if (LEGAL_TEST_BACKEND !== 'enabled' || LEGAL_TEST_PROJECT_REF !== stagingRef ||
      !/^sb_publishable_[A-Za-z0-9_-]+$/.test(LEGAL_TEST_PUBLISHABLE_KEY ?? '')) return null;
  return {url: `https://${stagingRef}.supabase.co`, key: LEGAL_TEST_PUBLISHABLE_KEY};
}

function validItem(module, item) {
  return modules.includes(module) && typeof item === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(item);
}

export function progressInput(input) {
  if (!input || typeof input !== 'object' ||
      Object.keys(input).some(key => !['module', 'item', 'position', 'expectedUpdatedAt'].includes(key)) ||
      !Object.hasOwn(input, 'expectedUpdatedAt')) return null;
  const {module, item, position, expectedUpdatedAt} = input;
  if (!validItem(module, item) || !Number.isInteger(position) || position < 0 || position > 100000 ||
      !(expectedUpdatedAt === null || (typeof expectedUpdatedAt === 'string' &&
        Number.isFinite(Date.parse(expectedUpdatedAt))))) return null;
  return {module, item, position, expectedUpdatedAt};
}

async function readProgressBody(request) {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const bytes = new Uint8Array(maxBodyBytes);
  let size = 0;
  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) return new TextDecoder().decode(bytes.subarray(0, size));
      if (value.byteLength > maxBodyBytes - size) {
        void reader.cancel().catch(() => {});
        return null;
      }
      bytes.set(value, size);
      size += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
}

export async function handle(request, env, transport = fetch) {
  const reply = (status, data) => Response.json(data, {status, headers: {'Cache-Control': 'private, no-store'}});
  const backend = config(env);
  if (!backend) return reply(503, {error: 'backend_disabled'});
  const token = request.headers.get('authorization');
  if (!token || !/^Bearer [A-Za-z0-9_.-]{20,8192}$/.test(token)) return reply(401, {error: 'unauthorized'});
  const headers = {apikey: backend.key, Authorization: token};
  const options = {headers, cache: 'no-store', redirect: 'error'};
  try {
    const auth = await transport(backend.url + '/auth/v1/user', options);
    if (auth.status === 401 || auth.status === 403) return reply(401, {error: 'unauthorized'});
    if (!auth.ok) return reply(503, {error: 'backend_unavailable'});
    const user = await auth.json();
    if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(user.id ?? '') ||
        user.is_anonymous !== false || !user.email_confirmed_at) {
      return reply(403, {error: 'verified_account_required'});
    }
    const endpoint = new URL(backend.url + '/rest/v1/v1_learning_position');

    if (request.method === 'GET') {
      const query = new URL(request.url).searchParams;
      const moduleName = query.get('module');
      const item = query.get('item');
      endpoint.searchParams.set('select', 'module,item,position,updated_at');
      endpoint.searchParams.set('user_id', 'eq.' + user.id);
      if (moduleName !== null || item !== null) {
        if (!validItem(moduleName, item) || query.getAll('module').length !== 1 || query.getAll('item').length !== 1) {
          return reply(400, {error: 'invalid_input'});
        }
        endpoint.searchParams.set('module', 'eq.' + moduleName);
        endpoint.searchParams.set('item', 'eq.' + item);
      }
      const response = await transport(endpoint.href, options);
      return response.ok ? reply(200, await response.json()) : reply(502, {error: 'storage_error'});
    }

    if (request.method !== 'POST') return reply(405, {error: 'method'});
    if (Number(request.headers.get('content-length')) > maxBodyBytes) return reply(413, {error: 'too_large'});
    const raw = await readProgressBody(request);
    if (raw === null) return reply(413, {error: 'too_large'});
    let input;
    try { input = progressInput(JSON.parse(raw)); } catch { return reply(400, {error: 'invalid_input'}); }
    if (!input) return reply(400, {error: 'invalid_input'});
    endpoint.searchParams.set('select', 'module,item,position,updated_at');
    endpoint.searchParams.set('on_conflict', 'user_id,module,item');
    const updatedAt = new Date(Math.max(Date.now(),
      input.expectedUpdatedAt ? Date.parse(input.expectedUpdatedAt) + 1 : 0)).toISOString();
    let response;
    if (input.expectedUpdatedAt === null) {
      response = await transport(endpoint.href, {
        ...options,
        method: 'POST',
        headers: {...headers, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=representation'},
        body: JSON.stringify({module: input.module, item: input.item, position: input.position,
          updated_at: updatedAt, user_id: user.id}),
      });
    } else {
      endpoint.searchParams.delete('on_conflict');
      endpoint.searchParams.set('module', 'eq.' + input.module);
      endpoint.searchParams.set('item', 'eq.' + input.item);
      endpoint.searchParams.set('user_id', 'eq.' + user.id);
      endpoint.searchParams.set('updated_at', 'eq.' + input.expectedUpdatedAt);
      response = await transport(endpoint.href, {
        ...options,
        method: 'PATCH',
        headers: {...headers, 'Content-Type': 'application/json', Prefer: 'return=representation'},
        body: JSON.stringify({position: input.position, updated_at: updatedAt}),
      });
    }
    if (!response.ok) return reply(502, {error: 'storage_error'});
    const rows = await response.json().catch(() => null);
    if (!Array.isArray(rows) || rows.length !== 1) return reply(409, {error: 'progress_conflict'});
    return reply(200, {saved: true, updatedAt: rows[0].updated_at});
  } catch {
    return reply(503, {error: 'backend_unavailable'});
  }
}
