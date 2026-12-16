'use client'

import { useMemo, useState } from 'react'
import { BASELINE, ITEMS, OUT_OF_STOCK, SESSION_COUNTS, byId, evaluate, rank, type Item } from '@/data/aiDev/lab/recommend'
import { AMBER, COOL, Frame, OK, Panel, Range, Seg, Stat, btnGhost, btnPrimary, pct, useRun } from './ui'

const CAPTIONS = ['Visit events', 'Stock and catalogue join', 'Three ranking signals', 'Score every item', 'Held-out visits', 'Merchandiser check', 'Shelf goes live (illustrative)']
const DISCLAIMER = 'Invented shop, products and shoppers. The ranking and its held-out score are computed in your browser from seeded synthetic visits. Nothing was trained or validated for any customer.'
const KEYS = ['content', 'co', 'popular'] as const
const SIGNAL = { content: AMBER, co: COOL, popular: 'hsl(26 8% 48%)' } as const
const SIGNAL_LABEL = { content: 'Similar to what was viewed', co: 'Viewed together', popular: 'Popular' } as const

function Glyph({ g, size = 34 }: { g: Item['glyph']; size?: number }) {
  const d = {
    tent: 'M3 26 16 6l13 20H3Zm13-20v20m-5 0 5-9 5 9',
    bag: 'M11 4h10a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm-4 8h18m-9 0v16',
    stove: 'M8 20h16l-2 8H10l-2-8Zm-3-4h22M16 4c4 4 3 7 0 9-3-2-4-5 0-9Z',
    jacket: 'M11 4 4 9v12h5v7h14v-7h5V9l-7-5-5 4-5-4Zm5 4v20',
    pack: 'M9 10a7 7 0 0 1 14 0v18H9V10Zm3 10h8v5h-8zM9 14H6v10h3m14-10h3v10h-3',
    lamp: 'M10 12h12l3 9H7l3-9Zm2-4a4 4 0 0 1 8 0v4h-8V8Zm4 13v7m-6 0h12',
  }[g]
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function RecommendLab() {
  const run = useRun()
  const [seen, setSeen] = useState<string[]>(['b1', 'j1'])
  const [content, setContent] = useState(0.4)
  const [co, setCo] = useState(0.5)
  const [popular, setPopular] = useState(0.1)
  const [variety, setVariety] = useState(0.4)
  const [feed, setFeed] = useState<'fresh' | 'stale'>('fresh')
  const [removed, setRemoved] = useState<string[]>([])
  const weights = useMemo(() => ({ content, co, popular }), [content, co, popular])

  const ranked = rank(seen, weights, variety, [...removed, OUT_OF_STOCK])
  const now = useMemo(() => evaluate(weights, variety), [weights, variety])
  const base = useMemo(() => evaluate(BASELINE, 0), [])
  const max = Math.max(...ranked.map((r) => r.score), 0.001)

  const touch = () => run.reset()
  const view = (id: string) => {
    setSeen((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id].slice(-4)))
    setRemoved([])
    touch()
  }
  const onRun = () =>
    run.start(
      feed === 'stale' ? { stage: 1, message: 'Stopped before ranking: the stock feed is three days old, so sold-out items could be shown. Switch to the current feed and run again.' } : null,
      'Ranking ready. A merchandiser can remove any item before the shelf goes live.',
    )

  return (
    <Frame
      run={run}
      captions={CAPTIONS}
      onRun={onRun}
      disclaimer={DISCLAIMER}
      controls={
        <>
          <Range label="Similarity weight" value={content} min={0} max={1} step={0.05} onChange={(v) => { setContent(v); touch() }} format={(v) => v.toFixed(2)} />
          <Range label="Viewed-together weight" value={co} min={0} max={1} step={0.05} onChange={(v) => { setCo(v); touch() }} format={(v) => v.toFixed(2)} />
          <Range label="Popularity weight" value={popular} min={0} max={1} step={0.05} onChange={(v) => { setPopular(v); touch() }} format={(v) => v.toFixed(2)} />
          <Range label="Variety" value={variety} min={0} max={1} step={0.05} onChange={(v) => { setVariety(v); touch() }} format={(v) => v.toFixed(2)} hint="Penalises a second item from the same category." />
          <Seg name="rec-feed" label="Stock feed" value={feed} onChange={(v) => { setFeed(v); touch() }} options={[{ id: 'fresh', label: 'Current' }, { id: 'stale', label: '3 days old', sub: 'error path' }]} />
        </>
      }
      instrument={
        <>
          <Panel title="This visit" kicker={seen.length ? `${seen.length} viewed` : 'new visitor'} id="rec-shop-title">
            <ul className="grid grid-cols-3 gap-1.5 min-[420px]:grid-cols-4 sm:grid-cols-7">
              {ITEMS.map((it) => {
                const on = seen.includes(it.id)
                return (
                  <li key={it.id}>
                    <button type="button" aria-pressed={on} onClick={() => view(it.id)} data-item={it.id} className={`flex h-full w-full flex-col items-center gap-1 rounded-lg border px-1 py-2 transition-colors ${on ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:text-ink'}`}>
                      <Glyph g={it.glyph} size={24} />
                      <span className="text-center text-[10px] leading-tight text-ink/85">{it.name}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className="mt-2 text-[11px] text-muted">Tap items to add or remove them from the visit (the last four count). Clear all of them to see a new visitor.</p>
          </Panel>

          <Panel title="Recommended shelf" kicker="ranked for this visit" id="rec-shelf-title">
            <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4" data-shelf>
              {ranked.map((r, i) => (
                <li key={r.item.id} data-ranked={r.item.id} className="relative flex flex-col rounded-xl border border-line bg-surface p-3">
                  <span className="font-mono text-[28px] leading-none text-ink/45" aria-hidden="true">{i + 1}</span>
                  <span className="absolute right-3 top-3 text-ink/80"><Glyph g={r.item.glyph} size={40} /></span>
                  <p className="mt-4 text-[13.5px] font-semibold leading-tight">{r.item.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{r.item.kind} · ${r.item.price}</p>
                  <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-ink/10" role="img" aria-label={`Score ${r.score.toFixed(2)}: ${KEYS.map((k) => `${SIGNAL_LABEL[k]} ${r.parts[k].toFixed(2)}`).join(', ')}`}>
                    {KEYS.map((k) => (
                      <span key={k} style={{ width: `${(r.parts[k] / max) * 100}%`, background: SIGNAL[k], transition: 'width .3s' }} />
                    ))}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-muted">
                    Why: {SIGNAL_LABEL[KEYS.reduce((a, b) => (r.parts[b] > r.parts[a] ? b : a))].toLowerCase()}
                    {r.penalty > 0.005 ? ', after a variety penalty' : ''}
                  </p>
                  {run.phase === 'review' && (
                    <button type="button" onClick={() => setRemoved((x) => [...x, r.item.id])} className={`${btnGhost} mt-2 !px-2 !py-1 !text-[11px]`}>Remove<span className="sr-only"> {r.item.name}</span></button>
                  )}
                </li>
              ))}
            </ol>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
              {KEYS.map((k) => (
                <li key={k} className="flex items-center gap-1.5"><span aria-hidden="true" className="size-2 rounded-full" style={{ background: SIGNAL[k] }} />{SIGNAL_LABEL[k]}</li>
              ))}
            </ul>
          </Panel>
        </>
      }
      results={
        <>
          <Panel title="Held-out check" kicker={`${SESSION_COUNTS.test} synthetic visits`} id="rec-eval-title">
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Precision at 4" value={pct(now.precision)} sub={`popularity only: ${pct(base.precision)}`} tone={now.precision >= base.precision ? OK : AMBER} />
              <Stat label="Categories shown" value={now.kinds.toFixed(1)} sub="of 4 slots, average" />
              <Stat label="Catalogue reach" value={pct(now.coverage)} sub={`${ITEMS.length} items`} />
              <Stat label="Lift" value={`${(now.precision / base.precision).toFixed(2)}×`} sub="over popularity only" />
            </div>
            <p className="mt-3 text-[11px] leading-snug text-muted">Each held-out visit reveals two items; the score is how many of the four suggestions it went on to view. Counts come from {SESSION_COUNTS.train} other visits. Raising variety can lower this score: that is the trade-off.</p>
          </Panel>
          <Panel title="Business rules" id="rec-rules-title">
            <ul className="space-y-1.5 text-[12.5px]">
              <li><span aria-hidden="true" style={{ color: OK }}>✓ </span>Out of stock hidden: {byId(OUT_OF_STOCK).name}</li>
              <li><span aria-hidden="true" style={{ color: OK }}>✓ </span>Already viewed items excluded</li>
              <li><span aria-hidden="true" style={{ color: feed === 'stale' ? AMBER : OK }}>{feed === 'stale' ? '✕ ' : '✓ '}</span>Stock feed {feed === 'stale' ? '3 days old' : 'current'}</li>
              {removed.length > 0 && <li><span aria-hidden="true" style={{ color: COOL }}>● </span>Removed by a person: {removed.map((id) => byId(id).name).join(', ')}</li>}
            </ul>
          </Panel>
          <Panel title="Merchandiser approval" kicker={run.phase === 'idle' ? 'waiting' : run.phase} id="rec-approve-title">
            {run.phase === 'review' ? (
              <button type="button" className={btnPrimary} onClick={() => run.release(`Shelf published (illustrative): ${ranked.map((r) => r.item.name).join(', ')}.`)}>Approve shelf</button>
            ) : (
              <p className="text-[12px] text-muted">{run.phase === 'done' ? 'Published. Change an input to start again.' : run.phase === 'error' ? 'Held until the stock feed is current.' : 'Run the pipeline to reach the approval step.'}</p>
            )}
          </Panel>
        </>
      }
    />
  )
}
