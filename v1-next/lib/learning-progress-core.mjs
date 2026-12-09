const MODULES = new Set(['academy', 'cases', 'simulator', 'exam', 'study']);
const ACCOUNT_ID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export function isVerifiedLearner(user, expectedUserId) {
  return Boolean(user && typeof user === 'object'
    && ACCOUNT_ID.test(expectedUserId ?? '')
    && user.id === expectedUserId
    && typeof user.email === 'string'
    && user.email.length > 0
    && Boolean(user.email_confirmed_at)
    && user.is_anonymous === false);
}

export function validLearningPosition({module, item, position, maximum}) {
  return MODULES.has(module)
    && typeof item === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(item)
    && Number.isInteger(maximum) && maximum >= 0 && maximum <= 100000
    && Number.isInteger(position) && position >= 0 && position <= maximum;
}

function timestampToMicroseconds(value) {
  const milliseconds = Date.parse(value);
  if (!Number.isFinite(milliseconds)) return null;
  const fraction = value.match(/\.(\d{1,6})/)?.[1] ?? '';
  const micros = Number(fraction.padEnd(6, '0'));
  return Math.floor(milliseconds / 1000) * 1_000_000 + micros;
}

export function nextLearningRevision(previous, now = Date.now(), random = Math.random) {
  if (previous !== null && (typeof previous !== 'string' || timestampToMicroseconds(previous) === null)) {
    throw new TypeError('Invalid learning progress revision');
  }
  if (!Number.isFinite(now) || now < 0 || typeof random !== 'function') {
    throw new TypeError('Invalid learning progress clock');
  }
  const previousMicros = previous === null ? 0 : timestampToMicroseconds(previous);
  const currentMicros = Math.floor(now) * 1000;
  const randomOffset = Math.floor(Math.min(0.999999, Math.max(0, random())) * 999_999) + 1;
  const nextMicros = Math.max(currentMicros, previousMicros + 1) + randomOffset;
  const seconds = Math.floor(nextMicros / 1_000_000);
  const fraction = String(nextMicros % 1_000_000).padStart(6, '0');
  return `${new Date(seconds * 1000).toISOString().slice(0, 19)}.${fraction}Z`;
}

export async function saveLearningPosition(client, {
  userId, module, item, position, confirmOverwrite, now = Date.now(), random = Math.random,
}) {
  const table = client.from('v1_learning_position');
  const lookup = await table.select('position,updated_at')
    .eq('user_id', userId).eq('module', module).eq('item', item).maybeSingle();
  if (lookup.error) return {status: 'error', error: lookup.error};

  const current = lookup.data;
  if (current && current.position !== position && !confirmOverwrite()) return {status: 'cancelled'};
  if (current && current.position === position) return {status: 'saved'};

  const updatedAt = nextLearningRevision(current?.updated_at ?? null, now, random);
  let write;
  if (current) {
    write = await client.from('v1_learning_position')
      .update({position, updated_at: updatedAt})
      .eq('user_id', userId).eq('module', module).eq('item', item)
      .eq('updated_at', current.updated_at).select('updated_at').maybeSingle();
  } else {
    write = await client.from('v1_learning_position')
      .insert({user_id: userId, module, item, position, updated_at: updatedAt})
      .select('updated_at').maybeSingle();
  }
  if (write.error) {
    return write.error.code === '23505'
      ? {status: 'conflict'}
      : {status: 'error', error: write.error};
  }
  return write.data ? {status: 'saved'} : {status: 'conflict'};
}
