import { createHash, timingSafeEqual } from 'node:crypto'

/* "Authorization: Bearer <CRON_SECRET>", compared in constant time. */
export function cronAuthorized(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  const digest = (v: string) => createHash('sha256').update(v).digest()
  return timingSafeEqual(digest(req.headers.get('authorization') || ''), digest(`Bearer ${secret}`))
}
