'use client'

import { useState, type KeyboardEvent } from 'react'
import { ECOSYSTEM } from '@/data/integrationsEcosystem'
import { SectionHead, sectionY, wrap } from './ui'

/*
  Integration ecosystem: ten groups around a core. Selecting a group lists what
  we can connect to. Everything is rendered in the HTML (inactive panels are
  `hidden`; a <noscript> rule shows them all). Original SVG and CSS only; no
  vendor logos, so nothing here implies a partnership.
*/
const ROWS = 5
const groups = ECOSYSTEM.groups
const left = groups.slice(0, ROWS)
const right = groups.slice(ROWS)

export function IntegrationEcosystem() {
  const [active, setActive] = useState(groups[0].id)

  const move = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let n = i
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % groups.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + groups.length) % groups.length
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = groups.length - 1
    else return
    e.preventDefault()
    setActive(groups[n].id)
    document.getElementById(`eco-tab-${groups[n].id}`)?.focus()
  }

  const button = (g: (typeof groups)[number]) => {
    const i = groups.indexOf(g)
    const on = g.id === active
    return (
      <button
        key={g.id}
        id={`eco-tab-${g.id}`}
        role="tab"
        type="button"
        aria-selected={on}
        aria-controls={`eco-panel-${g.id}`}
        tabIndex={on ? 0 : -1}
        onClick={() => setActive(g.id)}
        onKeyDown={(e) => move(e, i)}
        className={`flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border px-4 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          on ? 'border-accent bg-accent-soft font-semibold text-ink' : 'border-line bg-bg text-muted hover:border-ink/30 hover:text-ink'
        }`}
      >
        <span className="font-mono text-[10px] text-accent">{String(i + 1).padStart(2, '0')}</span>
        <span className="leading-tight">{g.name}</span>
      </button>
    )
  }

  return (
    <section id="integrations" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={ECOSYSTEM.eyebrow} title={ECOSYSTEM.title} intro={ECOSYSTEM.intro} />

      <div className="mt-12 md:mt-14">
        <div role="tablist" aria-label="Integration groups" className="relative">
          {/* Mobile and tablet: a plain grid. */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:hidden">
            {groups.map((g) => (
              <div key={g.id} className="h-14">
                {button(g)}
              </div>
            ))}
          </div>

          {/* Desktop: five groups, the core, five groups. */}
          <div className="relative hidden lg:block">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="eco absolute inset-0 h-full w-full"
            >
              {Array.from({ length: ROWS }).map((_, r) => {
                const y = (r + 0.5) * (100 / ROWS)
                return (
                  <g key={r}>
                    <path className="eco-line" d={`M30 ${y} C 40 ${y}, 41 50, 50 50`} vectorEffect="non-scaling-stroke" />
                    <path className="eco-line" d={`M70 ${y} C 60 ${y}, 59 50, 50 50`} vectorEffect="non-scaling-stroke" />
                  </g>
                )
              })}
            </svg>
            <div className="relative grid grid-cols-[30%_1fr_30%]">
              <div className="grid auto-rows-[4.5rem]">
                {left.map((g) => (
                  <div key={g.id} className="py-1.5">{button(g)}</div>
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
              <div className="grid auto-rows-[4.5rem]">
                {right.map((g) => (
                  <div key={g.id} className="py-1.5">{button(g)}</div>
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
              aria-labelledby={`eco-tab-${g.id}`}
              data-eco-panel
              data-off={g.id !== active ? '' : undefined}
              className="rounded-2xl border border-ink/15 bg-surface p-6 md:p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight">{g.name}</h3>
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted md:text-base">{g.note}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li
                    key={it.name}
                    className={`rounded-full border px-3.5 py-1.5 text-sm ${
                      it.portfolio ? 'border-accent/60 bg-accent-soft text-ink' : 'border-ink/20 bg-bg text-ink'
                    }`}
                  >
                    {it.name}
                    {it.portfolio && (
                      <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                        <span aria-hidden="true">● </span>Portfolio
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <noscript>
          <style>{`[data-off]{display:block!important;margin-bottom:1rem}[aria-label="Integration groups"]{display:none!important}`}</style>
        </noscript>

        <p className="mt-5 max-w-[72ch] text-sm leading-relaxed text-muted">{ECOSYSTEM.legend}</p>
      </div>
    </section>
  )
}
