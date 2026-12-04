'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { STAGES, WORKFLOW } from '@/data/aiAutomation'
import { Reveal } from '@/lib/Reveal'
import { SectionHead, Tag, sectionY, wrap } from './ui'

/*
  The signature section: business tools, AI intelligence, rules and permissions,
  human approval, automated actions and reporting, shown for five sectors.

  Rendering is visible-first:
  - Every sector's content is in the server-rendered HTML; the inactive ones use
    the `hidden` attribute.
  - The flow animation (a packet travelling between stages) is plain CSS that
    only runs once the section is on screen and never under reduced motion.
*/
export function WorkflowDemo() {
  const [active, setActive] = useState(0)
  const [live, setLive] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const uid = useId()

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      threshold: 0.25,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const examples = WORKFLOW.examples

  /* Arrow keys move between tabs, as the tab pattern expects. */
  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % examples.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + examples.length) % examples.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = examples.length - 1
    else return
    e.preventDefault()
    setActive(next)
    document.getElementById(`${uid}-tab-${next}`)?.focus()
  }

  return (
    <section id="workflow" className="border-t border-line bg-surface/40">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={WORKFLOW.eyebrow} title={WORKFLOW.title} intro={WORKFLOW.intro} />

        <Reveal className="mt-12 md:mt-16">
          <div
            ref={root}
            data-live={live ? 'true' : 'false'}
            className="flow overflow-hidden rounded-2xl border border-line bg-bg"
          >
            <div className="flex flex-col gap-4 border-b border-line px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
              <div
                role="tablist"
                aria-label="Example workflow by industry"
                className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 md:pb-0"
              >
                {examples.map((ex, i) => (
                  <button
                    key={ex.id}
                    id={`${uid}-tab-${i}`}
                    role="tab"
                    type="button"
                    aria-selected={active === i}
                    aria-controls={`${uid}-panel-${i}`}
                    tabIndex={active === i ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      active === i
                        ? 'border-accent bg-accent text-bg'
                        : 'border-line text-muted hover:border-accent/50 hover:text-ink'
                    }`}
                  >
                    {ex.industry}
                  </button>
                ))}
              </div>
              <Tag>Illustrative example</Tag>
            </div>

            {examples.map((ex, i) => (
              <div
                key={ex.id}
                id={`${uid}-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${i}`}
                hidden={active !== i}
                className="px-5 py-8 md:px-8 md:py-10"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
                  {ex.industry} · {ex.scenario}
                </p>

                <ol className="mt-8 grid gap-0 lg:grid-cols-5 lg:gap-6">
                  {STAGES.map((stage, s) => (
                    <li
                      key={stage}
                      style={{ ['--i' as string]: s }}
                      className="relative pb-8 pl-12 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-14"
                    >
                      <span
                        aria-hidden="true"
                        className={`flow-node absolute left-0 top-0 grid size-8 place-items-center rounded-full border font-mono text-xs ${
                          s === 3
                            ? 'border-accent bg-accent text-bg'
                            : 'border-accent/50 bg-bg text-accent'
                        }`}
                      >
                        {s === 4 ? <Check size={14} strokeWidth={2.2} /> : s + 1}
                      </span>
                      {s < STAGES.length - 1 && (
                        <span aria-hidden="true" className="flow-line" />
                      )}
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent lg:min-h-[2.1rem]">
                        {stage}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink md:text-[15px]">
                        {ex.stages[s]}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-10 rounded-xl border border-line bg-surface p-5 md:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                    Example output · {ex.output.title}
                  </p>
                  <ul className="mt-4 grid gap-2 text-sm leading-relaxed md:grid-cols-3 md:gap-6">
                    {ex.output.lines.map((line) => (
                      <li key={line} className="flex gap-3 text-muted">
                        <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            <p className="border-t border-line px-5 py-4 text-sm text-muted md:px-8">
              {WORKFLOW.disclaimer}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
