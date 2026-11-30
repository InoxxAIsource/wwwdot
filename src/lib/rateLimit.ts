/*
  Rate limiting for public form endpoints.

  Two implementations sit behind one interface:

  - MemoryRateLimiter (default). Counters live in a single serverless instance,
    so they reset on cold start and are not shared between instances. Treat it
    as a speed bump, NOT as production protection.

  - RedisRestRateLimiter. Shared counters over the Upstash-compatible Redis
    REST API (plain fetch, no extra dependency). Dormant unless both
    environment variables below are set. Setup: docs/rate-limiting.md

      UPSTASH_REDIS_REST_URL    (or KV_REST_API_URL)
      UPSTASH_REDIS_REST_TOKEN  (or KV_REST_API_TOKEN)

  If Redis is configured but unreachable, the limiter falls back to memory: a
  Redis outage must not stop real enquiries from being delivered.
*/

export interface RateLimitResult {
  allowed: boolean
  retryAfterSeconds: number
}

export interface RateLimiter {
  check(key: string): Promise<RateLimitResult>
}

export interface RateLimitOptions {
  limit: number
  windowSeconds: number
}

/* Upper bound on tracked keys, so a flood of distinct addresses cannot grow the
   map without limit. */
const MAX_KEYS = 5000

export class MemoryRateLimiter implements RateLimiter {
  private hits = new Map<string, { count: number; resetAt: number }>()

  constructor(
    private options: RateLimitOptions,
    private now: () => number = Date.now,
  ) {}

  async check(key: string): Promise<RateLimitResult> {
    const now = this.now()
    let entry = this.hits.get(key)

    if (!entry || entry.resetAt <= now) {
      if (this.hits.size >= MAX_KEYS) this.prune(now)
      entry = { count: 0, resetAt: now + this.options.windowSeconds * 1000 }
      this.hits.set(key, entry)
    }

    entry.count += 1
    return {
      allowed: entry.count <= this.options.limit,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    }
  }

  private prune(now: number) {
    for (const [key, entry] of this.hits) {
      if (entry.resetAt <= now) this.hits.delete(key)
    }
    /* Still full: drop the oldest entry. */
    if (this.hits.size >= MAX_KEYS) {
      const oldest = this.hits.keys().next().value
      if (oldest !== undefined) this.hits.delete(oldest)
    }
  }
}

export class RedisRestRateLimiter implements RateLimiter {
  constructor(
    private url: string,
    private token: string,
    private options: RateLimitOptions,
    private fallback: RateLimiter,
  ) {}

  async check(key: string): Promise<RateLimitResult> {
    const { limit, windowSeconds } = this.options
    try {
      const res = await fetch(`${this.url.replace(/\/$/, '')}/multi-exec`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
        /* SET NX creates the counter with its expiry; INCR never changes the
           expiry, so the window is fixed from the first hit. */
        body: JSON.stringify([
          ['SET', key, 0, 'EX', windowSeconds, 'NX'],
          ['INCR', key],
          ['TTL', key],
        ]),
        cache: 'no-store',
        signal: AbortSignal.timeout(1500),
      })
      if (!res.ok) throw new Error(`Redis REST responded ${res.status}`)

      const replies = (await res.json()) as Array<{ result?: unknown; error?: string }>
      const count = Number(replies?.[1]?.result)
      const ttl = Number(replies?.[2]?.result)
      if (!Number.isFinite(count)) throw new Error('Redis REST returned no counter')

      return {
        allowed: count <= limit,
        retryAfterSeconds: ttl > 0 ? ttl : windowSeconds,
      }
    } catch (err) {
      console.error('[rate-limit] Redis unavailable, using in-memory fallback:', err)
      return this.fallback.check(key)
    }
  }
}

export function createRateLimiter(
  options: RateLimitOptions,
  env: Record<string, string | undefined> = process.env,
): RateLimiter {
  const memory = new MemoryRateLimiter(options)
  const url = env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL
  const token = env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN
  return url && token ? new RedisRestRateLimiter(url, token, options, memory) : memory
}
