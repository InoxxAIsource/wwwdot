import { NextResponse } from 'next/server'
import { leadStore, MAX_ATTEMPTS } from '@/lib/leadStore'
import { sendLeadEmail } from '@/lib/leadEmail'

/*
  Resends notification emails that failed. Run by the daily cron in vercel.json,
  which sends "Authorization: Bearer <CRON_SECRET>". Resend's idempotency key
  stops a second copy within 24 hours of a send that did arrive.
*/
export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }
  const store = leadStore()
  if (!store) return NextResponse.json({ ok: true, storage: false })

  let sent = 0
  let failed = 0
  let exhausted = 0
  try {
    for (const lead of await store.undelivered()) {
      const result = await sendLeadEmail(lead)
      const attempts = lead.delivery_attempts + 1
      await store.setDelivery(lead.id, {
        delivery_status: result.ok ? 'sent' : 'failed',
        delivery_attempts: attempts,
        delivery_error: result.error,
        provider_message_id: result.messageId,
      })
      if (result.ok) sent++
      else {
        failed++
        if (attempts >= MAX_ATTEMPTS) {
          exhausted++
          console.error('[leads] gave up sending lead', lead.id)
        }
      }
    }
  } catch (err) {
    console.error('[leads] retry run failed:', err instanceof Error ? err.message : 'unknown')
    return NextResponse.json({ ok: false, sent, failed }, { status: 502 })
  }
  return NextResponse.json({ ok: true, sent, failed, exhausted })
}
