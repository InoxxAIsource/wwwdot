/*
  Timeline choices on the homepage enquiry form. Shared by the form and the API
  so the two cannot drift apart. A stated preference, not a commitment: the
  studio's own timelines are scope-dependent estimates.
*/
export type TimelineValue = 'asap' | '1_3m' | '3_6m' | 'exploring' | 'not_sure'

export const TIMELINES: ReadonlyArray<{ value: TimelineValue; label: string }> = [
  { value: 'not_sure', label: 'Not sure yet' },
  { value: 'asap', label: 'As soon as possible' },
  { value: '1_3m', label: 'Within 1 to 3 months' },
  { value: '3_6m', label: 'In 3 to 6 months' },
  { value: 'exploring', label: 'Just exploring for now' },
]

export function timelineLabel(value: string): string | null {
  return TIMELINES.find((t) => t.value === value)?.label ?? null
}

/* What the visitor is looking for. The first option lets someone who does not
   yet know the right category still send an enquiry. */
export const PROJECT_TYPES = [
  'Not sure yet',
  'AI agent or business automation',
  'AI SaaS or new product',
  'AI-powered CRM or ERP',
  'Android or iOS app',
  'Custom software or internal tool',
  'Web platform or full-stack build',
  'Marketplace, payments or P2P platform',
  'Blockchain or Web3',
  'Something else',
] as const
