/*
  Rules behind the SaaS Product Studio: a fictional client-work product used
  by three fictional companies. Pure functions, so every screen reads the same
  state and every action goes through the same checks a real product would
  make: tenant, role, plan, then the work, then metering and audit.
*/
export type PlanId = 'starter' | 'growth' | 'scale'
export type Role = 'Owner' | 'Admin' | 'Member' | 'Viewer'
export const ROLES: Role[] = ['Owner', 'Admin', 'Member', 'Viewer']

export const PLANS: Record<PlanId, { name: string; price: number; seats: number; credits: number }> = {
  starter: { name: 'Starter', price: 49, seats: 3, credits: 200 },
  growth: { name: 'Growth', price: 149, seats: 10, credits: 2000 },
  scale: { name: 'Scale', price: 499, seats: 50, credits: 10000 },
}
export const PLAN_ORDER: PlanId[] = ['starter', 'growth', 'scale']
export const DAYS_LEFT = 18
export const AI_COST_PER_CREDIT = 0.004
export const AI_CREDITS = 40

export type Permission = 'data.view' | 'deals.edit' | 'ai.use' | 'members.manage' | 'flags.manage' | 'billing.manage'
export const PERMISSIONS: { id: Permission; label: string; roles: Role[] }[] = [
  { id: 'data.view', label: 'View records and reports', roles: ['Owner', 'Admin', 'Member', 'Viewer'] },
  { id: 'deals.edit', label: 'Move and edit deals', roles: ['Owner', 'Admin', 'Member'] },
  { id: 'ai.use', label: 'Use AI features', roles: ['Owner', 'Admin', 'Member'] },
  { id: 'members.manage', label: 'Invite and remove people', roles: ['Owner', 'Admin'] },
  { id: 'flags.manage', label: 'Turn features on or off', roles: ['Owner', 'Admin'] },
  { id: 'billing.manage', label: 'Change plan and payment', roles: ['Owner'] },
]
export const can = (role: Role, p: Permission) => PERMISSIONS.find((x) => x.id === p)!.roles.includes(role)

export const STAGES = ['Lead', 'Proposal', 'Won'] as const
export type Deal = { id: string; name: string; value: number; stage: number; note: string }
export type Member = { name: string; role: Role }
export type Tenant = { id: string; name: string; region: string; plan: PlanId; used: number; assistant: boolean; members: Member[]; deals: Deal[]; audit: string[]; charges: { label: string; amount: number }[] }

export const INITIAL: Tenant[] = [
  {
    id: 'acme', name: 'Acme Interiors', region: 'eu-west', plan: 'growth', used: 640, assistant: true,
    members: [{ name: 'Asha', role: 'Owner' }, { name: 'Ben', role: 'Admin' }, { name: 'Carla', role: 'Member' }, { name: 'Dev', role: 'Viewer' }],
    deals: [
      { id: 'a1', name: 'Harbour office fit-out', value: 48000, stage: 1, note: 'Asked for a phased schedule. Budget holder joins next week.' },
      { id: 'a2', name: 'Clinic reception', value: 12500, stage: 0, note: 'Site visit done. Waiting on floor plan.' },
      { id: 'a3', name: 'Café refit', value: 9800, stage: 2, note: 'Signed. Materials ordered.' },
    ],
    audit: ['Asha changed the invoice email'], charges: [{ label: 'Growth plan, this month', amount: 149 }],
  },
  {
    id: 'birch', name: 'Birch Legal', region: 'uk-south', plan: 'starter', used: 180, assistant: true,
    members: [{ name: 'Imani', role: 'Owner' }, { name: 'Jon', role: 'Member' }, { name: 'Kei', role: 'Viewer' }],
    deals: [
      { id: 'b1', name: 'Lease review retainer', value: 6000, stage: 1, note: 'Comparing two proposals. Price is the open question.' },
      { id: 'b2', name: 'Employment contracts', value: 2400, stage: 0, note: 'Enquiry from website. Call not yet booked.' },
    ],
    audit: ['Imani invited Kei'], charges: [{ label: 'Starter plan, this month', amount: 49 }],
  },
  {
    id: 'cedar', name: 'Cedar Logistics', region: 'ap-south', plan: 'scale', used: 7300, assistant: false,
    members: [{ name: 'Ravi', role: 'Owner' }, { name: 'Sana', role: 'Admin' }, { name: 'Tom', role: 'Admin' }, { name: 'Uma', role: 'Member' }, { name: 'Vik', role: 'Member' }],
    deals: [
      { id: 'c1', name: 'Regional warehousing', value: 120000, stage: 1, note: 'Legal is reviewing terms. Decision this quarter.' },
      { id: 'c2', name: 'Last-mile pilot', value: 30000, stage: 2, note: 'Pilot agreed for two cities.' },
      { id: 'c3', name: 'Cold chain tender', value: 85000, stage: 0, note: 'Tender documents received.' },
    ],
    audit: ['Sana turned the assistant off'], charges: [{ label: 'Scale plan, this month', amount: 499 }],
  },
]

export type Step = { layer: 'Identity' | 'Tenant' | 'Permission' | 'Plan' | 'Service' | 'Meter and audit'; ok: boolean; text: string }
export type State = { tenants: Tenant[]; tenantId: string; role: Role; trace: Step[]; summary: { tenantId: string; dealId: string; text: string } | null }
export const initialState = (): State => ({ tenants: INITIAL, tenantId: 'acme', role: 'Owner', trace: [], summary: null })

export type Action =
  | { type: 'tenant'; id: string }
  | { type: 'role'; role: Role }
  | { type: 'plan'; plan: PlanId }
  | { type: 'invite'; role: Role }
  | { type: 'remove'; name: string }
  | { type: 'assistant' }
  | { type: 'advance'; dealId: string }
  | { type: 'summarise'; dealId: string }
  | { type: 'reset' }

const money = (n: number) => (n < 0 ? '-' : '') + '$' + Math.abs(n).toFixed(2)
export const tenantOf = (s: State) => s.tenants.find((t) => t.id === s.tenantId)!
export const proration = (from: PlanId, to: PlanId) => Math.round(((PLANS[to].price - PLANS[from].price) * DAYS_LEFT * 100) / 30) / 100

const NEW_NAMES = ['Lee', 'Mira', 'Noor', 'Owen', 'Pia', 'Quin', 'Rosa', 'Seth', 'Tara', 'Uri', 'Wen', 'Yara', 'Zed']

export function reduce(state: State, a: Action): State {
  if (a.type === 'reset') return initialState()
  if (a.type === 'tenant') {
    const t = state.tenants.find((x) => x.id === a.id)!
    return { ...state, tenantId: a.id, summary: null, trace: [
      { layer: 'Identity', ok: true, text: 'Session verified' },
      { layer: 'Tenant', ok: true, text: `Every query now runs with tenant_id = '${t.id}'` },
    ] }
  }
  if (a.type === 'role') return { ...state, role: a.role, summary: null, trace: [{ layer: 'Identity', ok: true, text: `Signed in as ${a.role}` }] }

  const t = tenantOf(state)
  const who = `Signed in as ${state.role}`
  const need: Permission = a.type === 'plan' ? 'billing.manage' : a.type === 'invite' || a.type === 'remove' ? 'members.manage' : a.type === 'assistant' ? 'flags.manage' : a.type === 'advance' ? 'deals.edit' : 'ai.use'
  const trace: Step[] = [
    { layer: 'Identity', ok: true, text: who },
    { layer: 'Tenant', ok: true, text: `Scoped to tenant_id = '${t.id}'` },
  ]
  const deny = (layer: Step['layer'], text: string): State => ({ ...state, trace: [...trace, { layer, ok: false, text }] })
  if (!can(state.role, need)) return deny('Permission', `${state.role} lacks ${need}. Request refused (403).`)
  trace.push({ layer: 'Permission', ok: true, text: `${need} allowed` })

  const done = (next: Tenant, plan: string, service: string, audit: string, extra: Partial<State> = {}): State => ({
    ...state,
    ...extra,
    tenants: state.tenants.map((x) => (x.id === t.id ? { ...next, audit: [audit, ...next.audit].slice(0, 6) } : x)),
    trace: [...trace, { layer: 'Plan', ok: true, text: plan }, { layer: 'Service', ok: true, text: service }, { layer: 'Meter and audit', ok: true, text: audit }],
  })

  if (a.type === 'plan') {
    if (a.plan === t.plan) return state
    const p = PLANS[a.plan]
    if (t.members.length > p.seats) return deny('Plan', `${p.name} has ${p.seats} seats and ${t.members.length} are in use. Remove people first.`)
    const amount = proration(t.plan, a.plan)
    const label = `${amount >= 0 ? 'Upgrade' : 'Credit'}: ${PLANS[t.plan].name} to ${p.name}, ${DAYS_LEFT} of 30 days`
    return done({ ...t, plan: a.plan, charges: [...t.charges, { label, amount }] }, `${p.name}: ${p.seats} seats, ${p.credits.toLocaleString('en-US')} AI credits`, `Payment provider records ${money(amount)} (simulated)`, `Plan changed to ${p.name}`)
  }
  if (a.type === 'invite') {
    const p = PLANS[t.plan]
    if (t.members.length >= p.seats) return deny('Plan', `All ${p.seats} seats on ${p.name} are in use. Upgrade to invite more.`)
    const name = NEW_NAMES.find((n) => !t.members.some((m) => m.name === n))!
    return done({ ...t, members: [...t.members, { name, role: a.role }] }, `Seat ${t.members.length + 1} of ${p.seats}`, `Invitation queued for ${name} (simulated)`, `${name} invited as ${a.role}`)
  }
  if (a.type === 'remove') {
    const m = t.members.find((x) => x.name === a.name)
    if (!m) return state
    if (m.role === 'Owner') return deny('Service', 'A workspace must keep its owner.')
    return done({ ...t, members: t.members.filter((x) => x.name !== a.name) }, 'Seat released', `${a.name}’s sessions ended`, `${a.name} removed`)
  }
  if (a.type === 'assistant') {
    const on = !t.assistant
    return done({ ...t, assistant: on }, 'Included on every plan', `Feature flag set for ${t.name} only`, `Assistant turned ${on ? 'on' : 'off'}`)
  }
  const deal = t.deals.find((d) => d.id === a.dealId)
  if (!deal) return deny('Tenant', `No record '${a.dealId}' exists for this tenant (404).`)
  if (a.type === 'advance') {
    if (deal.stage === STAGES.length - 1) return deny('Service', 'Already won.')
    const stage = deal.stage + 1
    return done({ ...t, deals: t.deals.map((d) => (d.id === deal.id ? { ...d, stage } : d)) }, 'No limit on records', `Deal moved to ${STAGES[stage]}; webhook deal.updated queued`, `${deal.name} moved to ${STAGES[stage]}`)
  }
  if (!t.assistant) return deny('Plan', 'The assistant is turned off for this workspace.')
  const limit = PLANS[t.plan].credits
  if (t.used + AI_CREDITS > limit) return deny('Plan', `Only ${limit - t.used} AI credits left and this needs ${AI_CREDITS}. Upgrade or wait for renewal.`)
  const next = STAGES[deal.stage] === 'Won' ? 'confirm the start date' : STAGES[deal.stage] === 'Proposal' ? 'answer the open point and propose a decision date' : 'book the next call'
  const text = `${deal.name}: $${deal.value.toLocaleString('en-US')}, at ${STAGES[deal.stage]}. ${deal.note} Suggested next step: ${next}.`
  return done({ ...t, used: t.used + AI_CREDITS }, `${AI_CREDITS} of ${limit - t.used} remaining credits`, 'Model call with this tenant’s record only (prewritten result)', `AI summary of ${deal.name}, ${AI_CREDITS} credits`, { summary: { tenantId: t.id, dealId: deal.id, text } })
}

export const pipeline = (t: Tenant) => STAGES.map((s, i) => ({ stage: s, value: t.deals.filter((d) => d.stage === i).reduce((n, d) => n + d.value, 0), count: t.deals.filter((d) => d.stage === i).length }))
export const economics = (t: Tenant) => {
  const revenue = PLANS[t.plan].price
  const cost = t.used * AI_COST_PER_CREDIT
  return { revenue, cost, margin: (revenue - cost) / revenue }
}
