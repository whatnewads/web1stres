/**
 * In-memory fixed-window rate limiter.
 *
 * Deliberately dependency-free. Serverless instances do not share memory, so
 * a caller spread across cold starts gets more through than the nominal
 * limit; that is proportionate for a marketing form whose only prize is a
 * case-study PDF. Swap for a shared store (Upstash/Redis) if abuse appears.
 */

type Entry = { count: number; resetAt: number };

const buckets = new Map<string, Entry>();
const MAX_KEYS = 10_000;

function sweep(now: number) {
  if (buckets.size < MAX_KEYS) return;
  for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
}

export type RateLimitResult = { allowed: boolean; remaining: number; resetAt: number };

export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const entry = { count: 1, resetAt: now + windowMs };
    buckets.set(key, entry);
    return { allowed: true, remaining: limit - 1, resetAt: entry.resetAt };
  }

  existing.count += 1;
  return {
    allowed: existing.count <= limit,
    remaining: Math.max(limit - existing.count, 0),
    resetAt: existing.resetAt,
  };
}

export const IP_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };
export const EMAIL_LIMIT = { limit: 3, windowMs: 60 * 60 * 1000 };

/** Test seam. */
export function __resetRateLimit() {
  buckets.clear();
}
