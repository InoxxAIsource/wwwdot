/*
  Lead storage in Supabase, over its REST API (no SDK). Server only: the key is
  the service-role key and must never have a NEXT_PUBLIC_ prefix.

  Storage is optional. With SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY unset,
  leadStore() returns null and the contact route only sends the email.
*/
export type LeadRecord = {
  id: string
  form: string | null
  name: string | null
  email: string
  company: string | null
  project_type: string | null
  requirement: string
  budget_band: string | null
  timeline: string | null
  attribution: Record<string, string>
  referrer: string | null
  page: string | null
  submission_id: string | null
  content_hash: string
}

export type StoredLead = LeadRecord & { delivery_attempts: number }

export type AckStatus = 'sent' | 'failed' | 'skipped'

export type Health = { exhausted: number; retrying: number; stuck: number; last_lead_at: string | null }

export type Delivery = {
  delivery_status: 'sent' | 'failed'
  delivery_attempts: number
  delivery_error: string | null
  provider_message_id: string | null
}

export const MAX_ATTEMPTS = 5

export function leadStore() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, '')
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null

  async function call(path: string, init: RequestInit) {
    const res = await fetch(`${url}/rest/v1/${path}`, {
      ...init,
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
      headers: {
        apikey: key!,
        /* New sb_secret_ keys go in apikey only; a legacy JWT key needs both. */
        ...(key!.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
        'Content-Type': 'application/json',
        ...init.headers,
      },
    })
    /* Status only: a database error body can quote the row that caused it. */
    if (!res.ok) throw new Error(`lead store ${res.status}`)
    return res
  }

  return {
    async insert(record: LeadRecord): Promise<{ id: string; duplicate: boolean; ack_allowed: boolean }> {
      const res = await call('rpc/insert_lead', { method: 'POST', body: JSON.stringify({ p: record }) })
      const rows = (await res.json()) as { id: string; duplicate: boolean; ack_allowed: boolean }[]
      if (!rows[0]?.id) throw new Error('lead store returned no row')
      return rows[0]
    },
    /* Tried twice: an unrecorded send would be sent again by the retry job. */
    async update(id: string, patch: Partial<Delivery> & { ack_status?: AckStatus }) {
      const send = () =>
        call(`leads?id=eq.${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: { Prefer: 'return=minimal' },
          body: JSON.stringify(patch),
        })
      await send().catch(send)
    },
    /* Failed sends, and sends left pending by a request that died. Rows are
       locked to this run for 10 minutes, so two runs cannot both send one. */
    async claimUndelivered(): Promise<StoredLead[]> {
      const res = await call('rpc/claim_undelivered', { method: 'POST', body: JSON.stringify({ max_attempts: MAX_ATTEMPTS }) })
      return (await res.json()) as StoredLead[]
    },
    async health(): Promise<Health> {
      const res = await call('rpc/lead_health', { method: 'POST', body: JSON.stringify({ max_attempts: MAX_ATTEMPTS }) })
      return (await res.json()) as Health
    },
  }
}
