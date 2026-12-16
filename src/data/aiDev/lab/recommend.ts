/*
  Experiment 04: recommendation and personalisation.

  A synthetic outdoor shop. 400 shopping sessions are generated from three
  invented shopper types with a fixed seed. The first 300 give the "also
  viewed" counts and popularity; the last 100 are held out and used to score
  the current ranking settings. No real shoppers, products or model.
*/
export type Item = { id: string; name: string; kind: string; price: number; tags: number[]; glyph: 'tent' | 'bag' | 'stove' | 'jacket' | 'pack' | 'lamp' }

/* tags: [cold weather, low weight, wet weather, value] */
export const ITEMS: Item[] = [
  { id: 't1', name: 'Ridge tent 2P', kind: 'Shelter', price: 289, tags: [0.8, 0.5, 0.9, 0.2], glyph: 'tent' },
  { id: 't2', name: 'Family dome tent', kind: 'Shelter', price: 179, tags: [0.2, 0.05, 0.5, 0.8], glyph: 'tent' },
  { id: 't3', name: 'Tarp shelter', kind: 'Shelter', price: 99, tags: [0.1, 1, 0.5, 0.6], glyph: 'tent' },
  { id: 'b1', name: 'Down bag −10°', kind: 'Sleep', price: 259, tags: [1, 0.6, 0.2, 0.1], glyph: 'bag' },
  { id: 'b2', name: 'Summer quilt', kind: 'Sleep', price: 119, tags: [0.1, 0.9, 0.1, 0.5], glyph: 'bag' },
  { id: 'b3', name: 'Camp sleeping bag', kind: 'Sleep', price: 59, tags: [0.3, 0.1, 0.2, 1], glyph: 'bag' },
  { id: 's1', name: 'Alpine stove', kind: 'Cook', price: 89, tags: [0.9, 0.7, 0.4, 0.3], glyph: 'stove' },
  { id: 's2', name: 'Twin burner', kind: 'Cook', price: 74, tags: [0.1, 0, 0.1, 0.9], glyph: 'stove' },
  { id: 'j1', name: 'Storm shell', kind: 'Wear', price: 219, tags: [0.7, 0.6, 1, 0.2], glyph: 'jacket' },
  { id: 'j2', name: 'Fleece layer', kind: 'Wear', price: 49, tags: [0.6, 0.3, 0.1, 0.9], glyph: 'jacket' },
  { id: 'p1', name: 'Summit pack 40L', kind: 'Carry', price: 149, tags: [0.6, 0.7, 0.6, 0.3], glyph: 'pack' },
  { id: 'p2', name: 'Day pack 20L', kind: 'Carry', price: 39, tags: [0.1, 0.8, 0.2, 0.9], glyph: 'pack' },
  { id: 'l1', name: 'Headlamp 400', kind: 'Light', price: 35, tags: [0.5, 0.9, 0.6, 0.7], glyph: 'lamp' },
  { id: 'l2', name: 'Camp lantern', kind: 'Light', price: 29, tags: [0.1, 0.1, 0.3, 0.9], glyph: 'lamp' },
]
export const byId = (id: string) => ITEMS.find((i) => i.id === id)!
/* One item the shop cannot sell today. */
export const OUT_OF_STOCK = 's1'

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const TYPES = [
  [1, 0.6, 0.8, 0.1], // winter hiker
  [0.1, 0.05, 0.2, 1], // car camper
  [0.2, 1, 0.3, 0.3], // ultralight walker
]
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0)
export const cosine = (a: number[], b: number[]) => {
  const n = Math.sqrt(dot(a, a) * dot(b, b))
  return n ? dot(a, b) / n : 0
}

function makeSessions(n: number) {
  const r = rng(41)
  return Array.from({ length: n }, () => {
    const taste = TYPES[Math.floor(r() * TYPES.length)]
    const seen: string[] = []
    while (seen.length < 5) {
      const w = ITEMS.map((it) => (seen.includes(it.id) ? 0 : Math.exp(7 * cosine(taste, it.tags))))
      let x = r() * w.reduce((s, v) => s + v, 0)
      let k = 0
      while (x > w[k]) x -= w[k++]
      seen.push(ITEMS[k].id)
    }
    return seen
  })
}
const SESSIONS = makeSessions(400)
const TRAIN = SESSIONS.slice(0, 300)
const TEST = SESSIONS.slice(300)
export const SESSION_COUNTS = { train: TRAIN.length, test: TEST.length }

const POP: Record<string, number> = Object.fromEntries(ITEMS.map((i) => [i.id, TRAIN.filter((s) => s.includes(i.id)).length]))
const MAXPOP = Math.max(...Object.values(POP))
/* Share of sessions containing `seen` that also contain `other`. */
const CO: Record<string, number> = {}
for (const a of ITEMS) {
  const base = TRAIN.filter((s) => s.includes(a.id))
  for (const b of ITEMS) CO[a.id + b.id] = base.length ? base.filter((s) => s.includes(b.id)).length / base.length : 0
}

export type Weights = { content: number; co: number; popular: number }
export type Ranked = { item: Item; score: number; parts: Weights; penalty: number }

export function rank(seen: string[], w: Weights, variety: number, excluded: string[] = [], k = 4): Ranked[] {
  const total = w.content + w.co + w.popular || 1
  const profile = seen.length ? [0, 1, 2, 3].map((d) => seen.reduce((s, id) => s + byId(id).tags[d], 0) / seen.length) : null
  const pool = ITEMS.filter((i) => !seen.includes(i.id) && !excluded.includes(i.id)).map((item) => {
    const parts = {
      content: profile ? (w.content / total) * cosine(profile, item.tags) : 0,
      co: seen.length ? ((w.co / total) * seen.reduce((s, id) => s + CO[id + item.id], 0)) / seen.length : 0,
      popular: (w.popular / total) * (POP[item.id] / MAXPOP),
    }
    return { item, parts, score: parts.content + parts.co + parts.popular, penalty: 0 }
  })
  /* Re-rank for variety: each pick is penalised for repeating a category. */
  const out: Ranked[] = []
  while (out.length < k && pool.length) {
    let best = 0
    let bestValue = -Infinity
    pool.forEach((c, i) => {
      const value = c.score - variety * 0.35 * out.filter((o) => o.item.kind === c.item.kind).length
      if (value > bestValue) {
        bestValue = value
        best = i
      }
    })
    const [pick] = pool.splice(best, 1)
    out.push({ ...pick, penalty: pick.score - bestValue })
  }
  return out
}

/* Held-out check: show the ranking the first two items of each test session,
   count how many of its four suggestions the shopper went on to view. */
export function evaluate(w: Weights, variety: number) {
  let hits = 0
  let kinds = 0
  const shown = new Set<string>()
  for (const s of TEST) {
    const r = rank(s.slice(0, 2), w, variety)
    hits += r.filter((x) => s.slice(2).includes(x.item.id)).length
    kinds += new Set(r.map((x) => x.item.kind)).size
    r.forEach((x) => shown.add(x.item.id))
  }
  return { precision: hits / (TEST.length * 4), kinds: kinds / TEST.length, coverage: shown.size / ITEMS.length }
}
export const BASELINE: Weights = { content: 0, co: 0, popular: 1 }
