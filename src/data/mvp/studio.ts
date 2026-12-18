/*
  Rules of the MVP Launch Studio. Pure and deterministic: the same choices always
  give the same scope. Nothing here is a price, a date or a promise. "Points" and
  "share" are relative effort used to compare options on screen, not hours,
  weeks or money.
*/
export type ProductId = 'saas' | 'ai' | 'marketplace' | 'mobile' | 'platform' | 'poc'
export type FeatureId =
  | 'auth' | 'profiles' | 'payments' | 'admin' | 'search' | 'notify' | 'ai'
  | 'uploads' | 'live' | 'messaging' | 'reviews' | 'analytics' | 'integrate' | 'booking'
export type PlatformId = 'web' | 'mobile' | 'pwa'
export type PriorityId = 'speed' | 'learn' | 'revenue' | 'investor' | 'quality'

export const PRODUCTS: { id: ProductId; label: string; hint: string; core: FeatureId[]; base: number; platform: PlatformId }[] = [
  { id: 'saas', label: 'SaaS product', hint: 'Subscription software for a defined group of users', core: ['auth', 'payments', 'admin'], base: 4, platform: 'web' },
  { id: 'ai', label: 'AI-powered product', hint: 'An assistant, extractor or generator at the centre', core: ['auth', 'ai', 'uploads'], base: 5, platform: 'web' },
  { id: 'marketplace', label: 'Marketplace', hint: 'Two sides that find each other and transact', core: ['auth', 'profiles', 'search', 'payments', 'messaging'], base: 6, platform: 'web' },
  { id: 'mobile', label: 'Mobile app', hint: 'Used on a phone first', core: ['auth', 'profiles', 'notify'], base: 4, platform: 'mobile' },
  { id: 'platform', label: 'Web platform', hint: 'A portal, community or content product', core: ['auth', 'profiles', 'search'], base: 4, platform: 'web' },
  { id: 'poc', label: 'Proof of concept or investor demo', hint: 'One thing that must be shown to work', core: ['ai'], base: 2, platform: 'web' },
]

export const FEATURES: { id: FeatureId; label: string; weight: number; needs: FeatureId[]; block: string }[] = [
  { id: 'auth', label: 'Sign-up and login', weight: 2, needs: [], block: 'Sign-in with sessions and server-side permission checks' },
  { id: 'profiles', label: 'User profiles', weight: 1, needs: ['auth'], block: 'Profile data model' },
  { id: 'payments', label: 'Payments and subscriptions', weight: 4, needs: ['auth'], block: 'A payment provider, so card details never touch our servers' },
  { id: 'admin', label: 'Admin dashboard', weight: 3, needs: ['auth'], block: 'Admin area with role-based access' },
  { id: 'search', label: 'Search and filters', weight: 2, needs: [], block: 'Indexed search over your data' },
  { id: 'notify', label: 'Email and push notifications', weight: 2, needs: [], block: 'Email and notification delivery service' },
  { id: 'ai', label: 'AI assistant or generation', weight: 4, needs: [], block: 'A model provider API with test cases and a fallback' },
  { id: 'uploads', label: 'File uploads', weight: 2, needs: [], block: 'Object storage with size and type limits' },
  { id: 'live', label: 'Live updates', weight: 3, needs: [], block: 'WebSocket or server-sent events channel' },
  { id: 'messaging', label: 'Messaging between users', weight: 3, needs: ['auth', 'profiles'], block: 'Message store and delivery' },
  { id: 'reviews', label: 'Reviews and ratings', weight: 2, needs: ['profiles'], block: 'Ratings with abuse controls' },
  { id: 'analytics', label: 'Usage analytics', weight: 1, needs: [], block: 'Event tracking planned with your consent rules' },
  { id: 'integrate', label: 'Third-party integration', weight: 3, needs: [], block: 'Integration layer with retries and error states' },
  { id: 'booking', label: 'Booking and scheduling', weight: 3, needs: ['auth'], block: 'Calendar and availability rules' },
]

export const PLATFORMS: { id: PlatformId; label: string; weight: number; block: string }[] = [
  { id: 'web', label: 'Web app', weight: 3, block: 'React and Next.js web application' },
  { id: 'mobile', label: 'Mobile app, iOS and Android', weight: 5, block: 'One cross-platform mobile codebase' },
  { id: 'pwa', label: 'Installable web app', weight: 1, block: 'Installable web app with offline support where the browser allows it' },
]

export const PRIORITIES: { id: PriorityId; label: string; hint: string; cap: number }[] = [
  { id: 'speed', label: 'Reach first users sooner', hint: 'A very small first release', cap: 4 },
  { id: 'learn', label: 'Learn what users want', hint: 'Measure before building more', cap: 5 },
  { id: 'revenue', label: 'Start charging early', hint: 'Payments in the first release', cap: 6 },
  { id: 'investor', label: 'Show it to investors', hint: 'A polished, reliable demo path', cap: 5 },
  { id: 'quality', label: 'Build for scale from day one', hint: 'More engineering up front', cap: 8 },
]

export type State = { product: ProductId; features: FeatureId[]; platforms: PlatformId[]; priority: PriorityId }
export type Action =
  | { type: 'product'; id: ProductId }
  | { type: 'feature'; id: FeatureId }
  | { type: 'platform'; id: PlatformId }
  | { type: 'priority'; id: PriorityId }
  | { type: 'reset' }

const prod = (id: ProductId) => PRODUCTS.find((p) => p.id === id)!
const feat = (id: FeatureId) => FEATURES.find((f) => f.id === id)!

export const initialState = (): State => ({ product: 'saas', features: [...prod('saas').core], platforms: ['web'], priority: 'learn' })

export function reduce(s: State, a: Action): State {
  switch (a.type) {
    case 'product': {
      const p = prod(a.id)
      return { ...s, product: a.id, features: [...p.core], platforms: [p.platform] }
    }
    case 'feature':
      return { ...s, features: s.features.includes(a.id) ? s.features.filter((x) => x !== a.id) : [...s.features, a.id] }
    case 'platform': {
      if (!s.platforms.includes(a.id)) return { ...s, platforms: [...s.platforms, a.id] }
      /* At least one platform always stays selected. */
      return s.platforms.length === 1 ? s : { ...s, platforms: s.platforms.filter((x) => x !== a.id) }
    }
    case 'priority':
      return { ...s, priority: a.id }
    case 'reset':
      return initialState()
  }
}

export type Phase = { id: string; name: string; share: number; outputs: string[] }
export type Plan = {
  size: 'Small' | 'Medium' | 'Large' | 'Very large'
  points: number
  first: { id: FeatureId; label: string }[]
  later: { id: FeatureId; label: string }[]
  added: { id: FeatureId; label: string; reason: string }[]
  phases: Phase[]
  blocks: string[]
  notes: string[]
  brief: string
}

const closure = (id: FeatureId, into = new Set<FeatureId>()): Set<FeatureId> => {
  into.add(id)
  feat(id).needs.forEach((n) => closure(n, into))
  return into
}

export function plan(s: State): Plan {
  const p = prod(s.product)
  const pr = PRIORITIES.find((x) => x.id === s.priority)!
  const cap = s.product === 'poc' ? Math.min(pr.cap, 3) : pr.cap
  const notes: string[] = []
  const added: Plan['added'] = []

  /* Priorities can pull a feature in. */
  const wanted: FeatureId[] = [...s.features]
  const pull = (id: FeatureId, reason: string) => {
    if (!wanted.includes(id)) { wanted.push(id); added.push({ id, label: feat(id).label, reason }) }
  }
  if (s.priority === 'revenue') pull('payments', 'You want to start charging early.')
  if (s.priority === 'learn') pull('analytics', 'You want to learn from real use.')

  /* Rank: what this product type needs first, then cheaper first, then by name. */
  const ranked = [...wanted].sort((a, b) => Number(p.core.includes(b)) - Number(p.core.includes(a)) || feat(a).weight - feat(b).weight || feat(a).label.localeCompare(feat(b).label))
  const first = new Set<FeatureId>()
  const later: FeatureId[] = []
  for (const id of ranked) {
    if (first.has(id)) continue
    const need = [...closure(id)].filter((x) => !first.has(x))
    if (first.size === 0 || first.size + need.length <= cap) {
      need.forEach((x) => first.add(x))
      need.filter((x) => x !== id && !wanted.includes(x)).forEach((x) => added.push({ id: x, label: feat(x).label, reason: `Needed by ${feat(id).label.toLowerCase()}.` }))
    } else later.push(id)
  }
  /* A deferred feature that a first-release feature already needs is not deferred. */
  const laterOnly = later.filter((id) => !first.has(id))
  const firstOrdered = FEATURES.filter((f) => first.has(f.id))

  const platforms = PLATFORMS.filter((x) => s.platforms.includes(x.id))
  const points = p.base + firstOrdered.reduce((n, f) => n + f.weight, 0) + platforms.reduce((n, x) => n + x.weight, 0) + (s.product === 'marketplace' ? 2 : 0)
  const size: Plan['size'] = points <= 14 ? 'Small' : points <= 24 ? 'Medium' : points <= 34 ? 'Large' : 'Very large'

  if (laterOnly.length) notes.push(`${laterOnly.length} ${laterOnly.length === 1 ? 'feature moves' : 'features move'} to a later release, so the first one stays small enough to learn from.`)
  if (s.product === 'poc') notes.push('A proof of concept proves one thing. Everything else waits until it has.')
  if (s.product === 'marketplace') notes.push('A marketplace needs both sides. Seeding one side by hand is often the quickest way to test it.')
  if (platforms.length > 1 && (s.priority === 'speed' || s.priority === 'learn')) notes.push('More than one platform multiplies building and testing. Starting on the one your users already use usually teaches you faster.')
  if (s.product === 'mobile' && !s.platforms.includes('mobile')) notes.push('You chose a mobile app but no mobile platform. The studio treats this as a web product.')

  const has = (id: FeatureId) => first.has(id)
  const integrations = has('payments') || has('integrate') || has('ai')
  const mobile = s.platforms.includes('mobile')
  const demo = s.priority === 'investor' || s.product === 'poc'
  const raw: Phase[] = [
    { id: 'discovery', name: 'Discovery', share: 10, outputs: ['One-page brief: user, problem, riskiest assumption and what would prove it wrong', 'Scope for the first release and a list of what waits'] },
    { id: 'prototype', name: 'Prototype', share: 12 + (demo ? 6 : 0) - (s.priority === 'speed' ? 3 : 0), outputs: ['Clickable prototype of the core flow, tested with people from your target group', ...(demo ? ['The demo path rehearsed on the prototype first'] : [])] },
    { id: 'build', name: 'Core build', share: Math.round(26 + points * 0.9), outputs: [...firstOrdered.map((f) => f.label), `Platforms: ${platforms.map((x) => x.label.toLowerCase()).join(', ')}`] },
    { id: 'integrate', name: 'Integrations and hardening', share: 8 + (integrations ? 8 : 0) + (s.priority === 'quality' ? 6 : 0), outputs: [...(has('payments') ? ['Payments tested in the provider’s test mode'] : []), ...(has('ai') ? ['Evaluation cases and fallbacks for the AI feature'] : []), ...(has('integrate') ? ['Third-party integration with retries and error states'] : []), 'Tests on the critical path, access checks and backups', ...(s.priority === 'quality' ? ['Monitoring and a repeatable release process from the first commit'] : [])] },
    s.product === 'poc'
      ? { id: 'launch', name: 'Demonstration', share: 10, outputs: ['Rehearsed demo path with sample data', 'A plain list of what is real and what is simulated'] }
      : { id: 'launch', name: 'Launch', share: 10 + (mobile ? 4 : 0) + (demo ? 2 : 0), outputs: ['Production release with monitoring and a way back', ...(mobile ? ['App store submission and review'] : []), ...(demo ? ['Demo environment with sample data and a note on what is real'] : []), 'First users invited'] },
    { id: 'learn', name: 'Learn and scale', share: s.priority === 'learn' ? 18 : 12, outputs: ['Usage and feedback reviewed with you', 'A decision: continue, change direction or stop', 'Hardening and the next release, or a handover to your team'] },
  ]
  const sum = raw.reduce((n, x) => n + x.share, 0)
  const phases = raw.map((x) => ({ ...x, share: Math.round((x.share / sum) * 100) }))

  const blocks = [...new Set([...platforms.map((x) => x.block), 'PostgreSQL database with migrations and backups', ...firstOrdered.map((f) => f.block), 'Automated checks, preview releases and hosting you can repeat'])]

  const brief = `MVP brief (illustrative scope from the Launch Studio): ${p.label.toLowerCase()}; priority: ${pr.label.toLowerCase()}; platforms: ${platforms.map((x) => x.label.toLowerCase()).join(', ')}; first release: ${firstOrdered.map((f) => f.label.toLowerCase()).join(', ')}${laterOnly.length ? `; later: ${laterOnly.map((id) => feat(id).label.toLowerCase()).join(', ')}` : ''}; relative size: ${size.toLowerCase()}.`

  return {
    size,
    points,
    first: firstOrdered.map((f) => ({ id: f.id, label: f.label })),
    later: laterOnly.map((id) => ({ id, label: feat(id).label })),
    added,
    phases,
    blocks,
    notes,
    brief,
  }
}
