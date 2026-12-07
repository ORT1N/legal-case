'use client';

import {createClient, type SupabaseClient} from '@supabase/supabase-js';

let client: SupabaseClient | null = null;

export function getSupabaseBrowserClient() {
  if (typeof window === 'undefined') return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !publishableKey) return null;
  let parsed: URL;
  try { parsed = new URL(url); } catch { return null; }
  if (parsed.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(parsed.hostname)) return null;
  if (!/^sb_publishable_[A-Za-z0-9_-]{20,}$/.test(publishableKey)) return null;
  client ??= createClient(parsed.origin, publishableKey, {
    auth: {flowType: 'pkce', detectSessionInUrl: false},
  });
  return client;
}
