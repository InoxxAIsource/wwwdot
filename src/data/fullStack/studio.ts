/*
  Full-Stack Engineering Studio: a simulated order service. Each request walks
  the layers in order and can stop at any of them; a second tab runs a release
  through a pipeline. Pure functions, sample data, illustrative timings.
*/
export type Who = 'Signed out' | 'Customer' | 'Admin'
export const WHO: Who[] = ['Signed out', 'Customer', 'Admin']
export type Layer = 'Browser' | 'Edge' | 'Auth' | 'API' | 'Cache' | 'Database' | 'Events'
export const LAYERS: Layer[] = ['Browser', 'Edge', 'Auth', 'API', 'Cache', 'Database', 'Events']
export type Span = { layer: Layer; text: string; ms: number; ok: boolean }
export type Order = { id: number; owner: 'you' | 'other'; item: string; status: 'pending' | 'paid' | 'refunded' }
export type Response = { method: string; path: string; status: number; body: string; spans: Span[]; sql: string | null }
export type State = { who: Who; index: boolean; orders: Order[]; cache: string[]; seenKeys: Record<string, number>; events: string[]; res: Response | null }

export const ENDPOINTS = [
  { id: 'list', method: 'GET', path: '/api/orders', label: 'Load orders' },
  { id: 'create', method: 'POST', path: '/api/orders', label: 'Place order' },
  { id: 'retry', method: 'POST', path: '/api/orders', label: 'Send the same order again' },
  { id: 'invalid', method: 'POST', path: '/api/orders', label: 'Send quantity 0' },
  { id: 'refund', method: 'POST', path: '/api/orders/:id/refund', label: 'Refund latest order' },
  { id: 'webhook', method: 'POST', path: '/api/webhooks/payments', label: 'Payment webhook' },
  { id: 'forged', method: 'POST', path: '/api/webhooks/payments', label: 'Forged webhook' },
] as const
export type EndpointId = (typeof ENDPOINTS)[number]['id']

export const initialState = (): State => ({
  who: 'Customer',
  index: true,
  orders: [
    { id: 1041, owner: 'other', item: 'Desk lamp', status: 'paid' },
    { id: 1042, owner: 'you', item: 'Office chair', status: 'paid' },
    { id: 1043, owner: 'you', item: 'Monitor arm', status: 'pending' },
  ],
  cache: [],
  seenKeys: {},
  events: [],
  res: null,
})

export type Msg = { type: 'who'; who: Who } | { type: 'index' } | { type: 'send'; id: EndpointId } | { type: 'reset' }

export function reduce(s: State, m: Msg): State {
  if (m.type === 'reset') return initialState()
  if (m.type === 'who') return { ...s, who: m.who, res: null }
  if (m.type === 'index') return { ...s, index: !s.index, cache: [], res: null }

  const e = ENDPOINTS.find((x) => x.id === m.id)!
  const spans: Span[] = []
  const add = (layer: Layer, ms: number, text: string, ok = true) => spans.push({ layer, ms, text, ok })
  const done = (status: number, body: string, next: Partial<State> = {}, sql: string | null = null): State => ({
    ...s,
    ...next,
    res: { method: e.method, path: e.path, status, body, spans, sql },
  })
  const hook = e.id === 'webhook' || e.id === 'forged'

  add('Browser', 2, hook ? 'Payment provider calls your endpoint' : `${e.method} sent over HTTPS`)
  add('Edge', 8, 'TLS ends, rate limit checked, routed to the nearest region')

  if (hook) {
    if (e.id === 'forged') {
      add('Auth', 3, 'Signature does not match the shared secret', false)
      return done(401, '{ "error": "bad signature" }')
    }
    add('Auth', 3, 'Webhook signature verified')
    const target = [...s.orders].reverse().find((o) => o.status === 'pending')
    if (!target) {
      add('API', 4, 'Event already applied; acknowledged without changing anything')
      return done(200, '{ "received": true, "duplicate": true }')
    }
    add('API', 4, `payment.succeeded for order ${target.id}`)
    add('Database', 14, 'Status updated inside a transaction')
    add('Cache', 2, 'Order lists dropped so they are read again')
    add('Events', 3, `order.paid pushed to open screens`)
    return done(200, '{ "received": true }', { orders: s.orders.map((o) => (o.id === target.id ? { ...o, status: 'paid' } : o)), cache: [], events: [`order.paid #${target.id}`, ...s.events].slice(0, 5) }, `UPDATE orders SET status = 'paid' WHERE id = ${target.id};`)
  }

  if (s.who === 'Signed out') {
    add('Auth', 4, 'No valid session cookie', false)
    return done(401, '{ "error": "sign in required" }')
  }
  add('Auth', 6, `Session verified: ${s.who.toLowerCase()}`)

  if (e.id === 'refund') {
    if (s.who !== 'Admin') {
      add('API', 2, 'Only an admin may refund', false)
      return done(403, '{ "error": "forbidden" }')
    }
    const target = [...s.orders].reverse().find((o) => o.status === 'paid')
    if (!target) {
      add('API', 3, 'No paid order to refund', false)
      return done(409, '{ "error": "nothing to refund" }')
    }
    add('API', 5, `Refund requested from the payment provider for ${target.id}`)
    add('Database', 15, 'Refund and audit row written together')
    add('Cache', 2, 'Order lists dropped')
    add('Events', 3, 'order.refunded published')
    return done(200, `{ "id": ${target.id}, "status": "refunded" }`, { orders: s.orders.map((o) => (o.id === target.id ? { ...o, status: 'refunded' } : o)), cache: [], events: [`order.refunded #${target.id}`, ...s.events].slice(0, 5) }, `UPDATE orders SET status = 'refunded' WHERE id = ${target.id};\nINSERT INTO audit_log (action, order_id) VALUES ('refund', ${target.id});`)
  }

  if (e.id === 'list') {
    const scope = s.who === 'Admin' ? 'all' : 'you'
    const key = `orders:${scope}`
    const rows = s.orders.filter((o) => scope === 'all' || o.owner === 'you')
    const body = `[ ${rows.map((o) => `{ "id": ${o.id}, "status": "${o.status}" }`).join(',\n  ')} ]`
    add('API', 3, scope === 'all' ? 'Admin may read every order' : 'Query limited to this customer')
    if (s.cache.includes(key)) {
      add('Cache', 3, `Hit on ${key}; database not touched`)
      return done(200, body)
    }
    add('Cache', 2, `Miss on ${key}`)
    add('Database', s.index ? 12 : 240, s.index ? 'Index on owner_id used' : 'No index: every row scanned')
    add('Cache', 2, 'Result stored for the next request')
    return done(200, body, { cache: [...s.cache, key] }, `SELECT id, status FROM orders${scope === 'all' ? '' : "\nWHERE owner_id = $1"}\nORDER BY id;`)
  }

  if (e.id === 'invalid') {
    add('API', 2, 'Validation failed: quantity must be 1 to 10', false)
    return done(422, '{ "error": "quantity must be between 1 and 10" }')
  }

  const key = `idem:${s.who}`
  if (e.id === 'retry') {
    const prior = s.seenKeys[key]
    if (!prior) {
      add('API', 2, 'No earlier order with this key; place one first', false)
      return done(409, '{ "error": "nothing to repeat" }')
    }
    add('API', 3, 'Same idempotency key: original result returned, no second order')
    return done(200, `{ "id": ${prior}, "duplicate": true }`)
  }

  const id = Math.max(...s.orders.map((o) => o.id)) + 1
  add('API', 4, 'Input validated; idempotency key recorded')
  add('Database', 18, 'Order and stock changed in one transaction')
  add('Cache', 2, 'Order lists dropped so nobody reads stale data')
  add('Events', 3, 'order.created queued for email and live screens')
  return done(201, `{ "id": ${id}, "status": "pending" }`, { orders: [...s.orders, { id, owner: 'you', item: 'Standing desk', status: 'pending' }], cache: [], seenKeys: { ...s.seenKeys, [key]: id }, events: [`order.created #${id}`, ...s.events].slice(0, 5) }, `BEGIN;\nINSERT INTO orders (id, owner_id, item, status)\n  VALUES (${id}, $1, $2, 'pending');\nUPDATE stock SET qty = qty - 1 WHERE item = $2;\nCOMMIT;`)
}

export const total = (r: Response) => r.spans.reduce((n, x) => n + x.ms, 0)

/* ---------- Release pipeline ---------- */
export const RELEASES = [
  { id: 'clean', label: 'A clean change' },
  { id: 'test', label: 'A change that breaks a test' },
  { id: 'health', label: 'A change that fails in production' },
] as const
export type ReleaseId = (typeof RELEASES)[number]['id']
export type Stage = { name: string; state: 'passed' | 'failed' | 'skipped'; note: string }
const STEPS: [string, string][] = [
  ['Commit', 'Pushed to a branch in GitHub'],
  ['Type check', 'No type errors'],
  ['Tests', 'Unit and end-to-end suites'],
  ['Build', 'Versioned artefact produced'],
  ['Preview', 'Reviewed on its own address'],
  ['Production', '10% of traffic first'],
  ['Health check', 'Errors and latency watched'],
]
export function release(kind: ReleaseId, live: number): { stages: Stage[]; live: number; outcome: string } {
  const stopAt = kind === 'test' ? 2 : kind === 'health' ? 6 : -1
  const stages = STEPS.map(([name, note], n): Stage => {
    if (stopAt >= 0 && n > stopAt) return { name, note: 'Not run', state: 'skipped' }
    if (n === stopAt) return { name, state: 'failed', note: kind === 'test' ? 'A permission test failed: a customer could refund' : 'Error rate rose after the release' }
    return { name, note, state: 'passed' }
  })
  if (kind === 'test') return { stages, live, outcome: `Blocked before build. Version ${live} stays live and users saw nothing.` }
  if (kind === 'health') return { stages, live, outcome: `Rolled back automatically to version ${live}. Only the first 10% of traffic met version ${live + 1}.` }
  return { stages, live: live + 1, outcome: `Version ${live + 1} is live for everyone.` }
}
