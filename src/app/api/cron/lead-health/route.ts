import { NextResponse } from 'next/server'
import { leadStore } from '@/lib/leadStore'
import { cronAuthorized } from '@/lib/cronAuth'

/*
  Read-only check that does not depend on the email service: 200 when every lead
  has been notified or is still being retried, 503 otherwise. Counts only.
*/
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  if (!cronAuthorized(req)) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  const store = leadStore()
  if (!store) return NextResponse.json({ ok: false, reason: 'storage_not_configured' }, { status: 503 })
  try {
    const health = await store.health()
    const ok = !health.exhausted && !health.stuck
    return NextResponse.json({ ok, ...health }, { status: ok ? 200 : 503 })
  } catch {
    return NextResponse.json({ ok: false, reason: 'storage_unreachable' }, { status: 503 })
  }
}
