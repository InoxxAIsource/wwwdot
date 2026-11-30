/*
  Campaign parameters, read from the page address at the moment of submission.
  Nothing is written to cookies or browser storage. They travel with the enquiry
  into the lead email only, never into analytics events.
*/
export const ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
] as const

export type Attribution = Partial<Record<(typeof ATTRIBUTION_KEYS)[number], string>>

export function readAttribution(search: string): Attribution {
  const params = new URLSearchParams(search)
  const out: Attribution = {}
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key)
    if (value) out[key] = value.slice(0, 200)
  }
  return out
}
