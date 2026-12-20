import { NextResponse } from 'next/server'
import { leadStore } from '@/lib/leadStore'
import { sendLeadEmail } from '@/lib/leadEmail'
import { cronAuthorized } from '@/lib/cronAuth'

/*
  Resends notification emails that failed. Run by the daily cron in vercel.json,
  which sends "Authorization: Bearer <CRON_SECRET>". Resend's idempotency key
  stops a second copy within 24 hours of a send that did arrive.
*/
export const dynamic = 'force-dynamic'
export const maxDuration = 60

/* Quota and rate errors are about the account, not the lead: stop without
   using up an attempt and try again next run. */
const ACCOUNT_ERRORS = ['daily_quota_exceeded', 'monthly_quota_exceeded', 'rate_limit_exceeded', 'not_configured']

export async function GET(req: Request) {
  if (!cronAuthorized(req)) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  const store = leadStore()
  if (!store) return NextResponse.json({ ok: true, storage: false })
  if (!process.env.RESEND_API_KEY) {
    console.error('[leads] RESEND_API_KEY is not set, nothing retried')
    return NextResponse.json({ ok: false, sent: 0 }, { status: 503 })
  }

  let sent = 0
  let failed = 0
  try {
    for (const lead of await store.claimUndelivered()) {
      const result = await sendLeadEmail(lead)
      if (result.error && ACCOUNT_ERRORS.includes(result.error)) {
        console.error('[leads] retry stopped:', result.error)
        return NextResponse.json({ ok: false, sent, failed, reason: result.error }, { status: 503 })
      }
      const attempts = lead.delivery_attempts + 1
      await store.update(lead.id, {
        delivery_status: result.ok ? 'sent' : 'failed',
        delivery_attempts: attempts,
        delivery_error: result.error,
        provider_message_id: result.messageId,
      })
      if (result.ok) sent++
      else failed++
    }
    /* A lead nobody was told about makes the run fail, so it shows as an error
       in Vercel, which does not depend on the email service. */
    const { exhausted } = await store.health()
    if (exhausted) console.error('[leads] leads with exhausted retries:', exhausted)
    return NextResponse.json({ ok: !exhausted, sent, failed, exhausted }, { status: exhausted ? 500 : 200 })
  } catch (err) {
    console.error('[leads] retry run failed:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ ok: false, sent, failed }, { status: 502 })
  }
}
