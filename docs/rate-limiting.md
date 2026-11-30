# Contact form rate limiting

`/api/contact` allows **5 send attempts per visitor address per 10 minutes**.
Only requests that pass validation and are not caught by the spam trap are
counted. Over the limit, the API answers `429` with a `Retry-After` header.

## Current state: best-effort only

With no extra configuration the counters are held in memory by each serverless
instance. They reset on cold start and are not shared between instances, so a
determined sender can exceed the limit. **Do not treat this as production
protection.**

## Production setup (needs your approval, nothing has been created)

1. Create a Redis database that offers the Upstash REST API (Upstash directly,
   or through the Vercel Marketplace). Check pricing before creating it.
2. In the Vercel project, add these variables for the environments that should
   use it:

   | Variable | Alternative name also read |
   |---|---|
   | `UPSTASH_REDIS_REST_URL` | `KV_REST_API_URL` |
   | `UPSTASH_REDIS_REST_TOKEN` | `KV_REST_API_TOKEN` |

3. Redeploy. No code change is needed.
4. Verify: send 6 valid requests from one address within 10 minutes on a
   deployment that uses the variables. The 6th must return `429`.
5. Update the privacy page to name the Redis provider.

The Redis adapter has only been tested against a local mock, never against a
real Redis service. Step 4 is its first real verification.

## Data stored

The key is `contact:` followed by a SHA-256 hash of the visitor address. It
expires after 10 minutes. A hash of an IP address is pseudonymous, not
anonymous.

## Failure behaviour

If Redis is configured but fails or takes longer than 1.5 seconds, the request
falls back to the in-memory limiter so real enquiries are not blocked.
