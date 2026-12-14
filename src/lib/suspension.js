import { publicClient } from './supabase/public';

// Public Service Switch: decides whether public content is suspended.
// Precedence: SITE_SUSPENDED env var can only force ON; otherwise the
// site_settings['site'].site_suspended CMS flag decides.
// Cached for TTL_MS per server instance; fails open on Supabase errors.

const TTL_MS = 30_000;
const ERROR_BACKOFF_MS = 5_000;

let cache = { value: false, expiresAt: 0 };
let inflight = null;

function envForcesSuspension() {
  const v = process.env.SITE_SUSPENDED;
  return v === 'true' || v === '1';
}

async function fetchSuspended() {
  try {
    const sb = publicClient();
    if (!sb) {
      cache = { value: cache.value, expiresAt: Date.now() + ERROR_BACKOFF_MS };
      return cache.value;
    }
    const { data, error } = await sb
      .from('site_settings')
      .select('value')
      .eq('key', 'site')
      .maybeSingle();
    if (error) {
      cache = { value: cache.value, expiresAt: Date.now() + ERROR_BACKOFF_MS };
      return cache.value;
    }
    const value = data?.value?.site_suspended === true;
    cache = { value, expiresAt: Date.now() + TTL_MS };
    return value;
  } catch {
    cache = { value: cache.value, expiresAt: Date.now() + ERROR_BACKOFF_MS };
    return cache.value;
  }
}

export async function isSuspended() {
  if (envForcesSuspension()) return true;
  if (Date.now() < cache.expiresAt) return cache.value;
  if (!inflight) {
    inflight = fetchSuspended().finally(() => { inflight = null; });
  }
  return inflight;
}
