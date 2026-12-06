'use client'

import { useState, type KeyboardEvent } from 'react'
import { BASIS_LABEL, BASIS_LEGEND, ECOSYSTEM, type Basis } from '@/data/integrationsEcosystem'
import { BrandMark } from '@/components/BrandMark'
import { SectionHead, sectionY, wrap } from './ui'

/*
  Integration ecosystem: nine categories around a core. Selecting one shows what
  we can connect to, as name tiles. Everything is rendered in the HTML (inactive panels are
  `hidden`; a <noscript> rule shows them all). Original SVG and CSS only; no
  vendor logos, so nothing here implies a partnership.
*/
const groups = ECOSYSTEM.groups
const LEFT = Math.ceil(groups.length / 2)
const left = groups.slice(0, LEFT)
const right = groups.slice(LEFT)

const badge: Record<Basis, string> = {
  portfolio: 'border-accent bg-accent text-bg',
  infrastructure: 'border-accent/70 text-accent',
  potential: 'border-ink/25 text-ink/70',
}
const tile: Record<Basis, string> = {
  portfolio: 'border-accent/60 bg-accent-soft',
  infrastructure: 'border-accent/35 bg-bg',
  potential: 'border-ink/15 bg-bg',
}
const Badge = ({ basis }: { basis: Basis }) => (
  <span className={`inline-flex w-fit items-center rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${badge[basis]}`}>
    {BASIS_LABEL[basis]}
  </span>
)

export function IntegrationEcosystem() {
  const [active, setActive] = useState(groups[0].id)

  const move = (e: KeyboardEvent<HTMLButtonElement>, i: number, v: string) => {
    let n = i
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % groups.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + groups.length) % groups.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = groups.length - 1
    else return
    e.preventDefault()
    setActive(groups[n].id)
    document.getElementById(`eco-tab-${groups[n].id}-${v}`)?.focus()
  }

  const button = (g: (typeof groups)[number], v: string) => {
    const i = groups.indexOf(g)
    const on = g.id === active
    return (
      <button
        key={g.id}
        id={`eco-tab-${g.id}-${v}`}
        role="tab"
        type="button"
        aria-selected={on}
        aria-controls={`eco-panel-${g.id}`}
        tabIndex={on ? 0 : -1}
        onClick={() => setActive(g.id)}
        onKeyDown={(e) => move(e, i, v)}
        className={`flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border px-4 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          on ? 'border-accent bg-accent-soft font-semibold text-ink' : 'border-line bg-bg text-muted hover:border-ink/30 hover:text-ink'
        }`}
      >
        <span className="font-mono text-[10px] text-accent">{String(i + 1).padStart(2, '0')}</span>
        <span className="leading-tight">{g.name}</span>
      </button>
    )
  }

  const lines = (n: number, side: 'l' | 'r') =>
    Array.from({ length: n }).map((_, r) => {
      const y = (r + 0.5) * (100 / n)
      const d = side === 'l' ? `M30 ${y} C 40 ${y}, 41 50, 50 50` : `M70 ${y} C 60 ${y}, 59 50, 50 50`
      return <path key={side + r} className="eco-line" d={d} vectorEffect="non-scaling-stroke" />
    })

  return (
    <section id="integrations" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={ECOSYSTEM.eyebrow} title={ECOSYSTEM.title} intro={ECOSYSTEM.intro} />

      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3" aria-label="How to read the labels">
        {BASIS_LEGEND.map((l) => (
          <p key={l.basis} className="flex max-w-[34ch] items-start gap-2 text-xs leading-snug text-muted">
            <span className="mt-px shrink-0">
              <Badge basis={l.basis} />
            </span>
            {l.text}
          </p>
        ))}
      </div>

      <div className="mt-8">
        <div role="tablist" aria-label="Integration categories" className="relative">
          {/* Mobile and tablet: a plain grid. */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:hidden">
            {groups.map((g) => (
              <div key={g.id} className="h-14">
                {button(g, 'm')}
              </div>
            ))}
          </div>

          {/* Desktop: five categories, the core, four categories. */}
          <div className="relative hidden lg:block">
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="eco absolute inset-0 h-full w-full">
              {lines(left.length, 'l')}
              {lines(right.length, 'r')}
            </svg>
            <div className="relative grid h-[22.5rem] grid-cols-[30%_1fr_30%]">
              <div className="grid grid-rows-5">
                {left.map((g) => (
                  <div key={g.id} className="py-1.5">{button(g, 'd')}</div>
                ))}
              </div>
              <div className="grid place-items-center">
                <div className="grid size-28 place-items-center rounded-full border border-accent/60 bg-bg text-center shadow-[0_0_0_10px_hsl(28_100%_55%/0.07)]">
                  <span className="font-mono text-[10px] uppercase leading-snug tracking-[0.2em] text-accent">
                    Your
                    <br />
                    agent
                    <br />
                    core
                  </span>
                </div>
              </div>
              <div className="grid grid-rows-5">
                {right.map((g) => (
                  <div key={g.id} className="py-1.5">{button(g, 'd')}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          {groups.map((g) => (
            <div
              key={g.id}
              id={`eco-panel-${g.id}`}
              role="tabpanel"
              aria-labelledby={`eco-tab-${g.id}-d`}
              data-eco-panel
              data-off={g.id !== active ? '' : undefined}
              className="rounded-2xl border border-ink/15 bg-surface p-6 md:p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight">{g.name}</h3>
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted md:text-base">{g.note}</p>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {g.items.map((it) =>
                  it.kind ? (
                    <li key={it.name} className={`flex min-h-[8.25rem] flex-col justify-between gap-3 rounded-xl border p-4 ${tile[it.basis]}`}>
                      <div>
                        <p className="font-mono text-[9px] uppercase leading-snug tracking-[0.14em] text-ink/60">{it.kind}</p>
                        <div className="mt-3 flex h-7 items-center">
                          {it.brand ? <BrandMark brand={it.brand} height={22} /> : <p className="text-lg font-semibold leading-tight tracking-tight">{it.name}</p>}
                        </div>
                        <p className="mt-2 text-xs leading-snug text-ink/80">
                          {it.brand ? <span className="font-semibold text-ink">{it.name}</span> : null}
                          {it.brand && it.what ? ' · ' : ''}
                          {it.what}
                        </p>
                      </div>
                      <Badge basis={it.basis} />
                    </li>
                  ) : (
                    <li key={it.name} className={`flex min-h-[5.5rem] flex-col justify-between gap-3 rounded-xl border p-4 ${tile[it.basis]}`}>
                      <div>
                        <p className="text-lg font-semibold leading-tight tracking-tight">{it.name}</p>
                        {it.what && <p className="mt-1 text-xs leading-snug text-ink/70">{it.what}</p>}
                      </div>
                      <Badge basis={it.basis} />
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
        <noscript>
          <style>{`[data-off]{display:block!important;margin-bottom:1rem}[aria-label="Integration categories"]{display:none!important}`}</style>
        </noscript>

        <p className="mt-5 max-w-[72ch] text-sm leading-relaxed text-muted">{ECOSYSTEM.legend}</p>
      </div>
    </section>
  )
}
