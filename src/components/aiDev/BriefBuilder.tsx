'use client'

import { useState, type ReactNode } from 'react'
import { BRIEF } from '@/data/aiDev/content'
import { Eyebrow, sectionY, wrap } from '@/components/automation/ui'

/*
  Optional brief builder. Local UI only: it composes one sentence and, when the
  visitor asks, hands it to the enquiry form through a DOM event. The form adds
  or replaces its own brief line and keeps everything the visitor typed. Never
  submits, sends no analytics and makes no network request.
*/
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

export type AiBrief = { outcome: string | null; data: string[]; approach: string | null; hosting: string | null; stage: string | null }

export function composeBrief({ outcome, data, approach, hosting, stage }: AiBrief) {
  const parts: string[] = []
  if (outcome) parts.push(outcome === 'Something else' ? 'AI project.' : `${outcome} project.`)
  if (data.length) parts.push(`Data: ${data.map(lower).join(', ')}.`)
  if (approach) parts.push(`Approach: ${lower(approach)}.`)
  if (hosting) parts.push(`Hosting: ${lower(hosting)}.`)
  if (stage) parts.push(`Stage: ${lower(stage)}.`)
  return parts.length ? `Brief: ${parts.join(' ')}` : ''
}

function Chip({ on, children, onClick }: { on: boolean; children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`cursor-pointer rounded-full border px-3.5 py-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        on ? 'border-accent/70 bg-accent-soft text-ink' : 'border-line text-muted hover:border-ink/30 hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-5">
      <legend className="float-left mb-3 w-full font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">{label}</legend>
      <div className="clear-both flex flex-wrap gap-2">{children}</div>
    </fieldset>
  )
}

export function BriefBuilder() {
  const [outcome, setOutcome] = useState<string | null>(null)
  const [data, setData] = useState<string[]>([])
  const [approach, setApproach] = useState<string | null>(null)
  const [hosting, setHosting] = useState<string | null>(null)
  const [stage, setStage] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  const brief = composeBrief({ outcome, data, approach, hosting, stage })
  const pick = (cur: string | null, v: string, set: (v: string | null) => void) => {
    set(cur === v ? null : v)
    setAdded(false)
  }
  const toggle = (v: string) => {
    setData((c) => (c.includes(v) ? c.filter((x) => x !== v) : [...c, v]))
    setAdded(false)
  }
  const add = () => {
    if (!brief) return
    window.dispatchEvent(new CustomEvent('wwwdot:prefill-brief', { detail: brief }))
    setAdded(true)
  }

  return (
    <section id="brief" aria-labelledby="brief-title" className={`${wrap} ${sectionY} pb-0 md:pb-0`}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <Eyebrow>{BRIEF.eyebrow}</Eyebrow>
          <h2 id="brief-title" className="mt-5 max-w-[16ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">
            {BRIEF.title}
          </h2>
          <p className="mt-5 max-w-[44ch] leading-relaxed text-muted md:text-lg">{BRIEF.intro}</p>

          <div className="mt-8 rounded-2xl border border-accent/30 bg-accent/[0.05] p-5 lg:sticky lg:top-28">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">Your brief</p>
            <p className="mt-3 min-h-[3.25rem] leading-relaxed text-ink/90" aria-live="polite">
              {brief ? brief.replace(/^Brief: /, '') : <span className="text-muted">Choose a few options and your brief appears here.</span>}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={add}
                disabled={!brief}
                className="cursor-pointer rounded-full border border-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent hover:text-bg disabled:cursor-not-allowed disabled:border-line disabled:text-muted disabled:hover:bg-transparent"
              >
                Add to my message
              </button>
              {added && (
                <a href="#enquire" className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-ink">
                  Added. Continue to the form ↓
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Group label="What do you want to achieve (choose one)">
            {BRIEF.outcomes.map((c) => (
              <Chip key={c} on={outcome === c} onClick={() => pick(outcome, c, setOutcome)}>
                {c}
              </Chip>
            ))}
          </Group>
          <Group label="The data you have (choose any)">
            {BRIEF.data.map((c) => (
              <Chip key={c} on={data.includes(c)} onClick={() => toggle(c)}>
                {c}
              </Chip>
            ))}
          </Group>
          <Group label="Approach (choose one)">
            {BRIEF.approach.map((c) => (
              <Chip key={c} on={approach === c} onClick={() => pick(approach, c, setApproach)}>
                {c}
              </Chip>
            ))}
          </Group>
          <Group label="Where it should run (choose one)">
            {BRIEF.hosting.map((c) => (
              <Chip key={c} on={hosting === c} onClick={() => pick(hosting, c, setHosting)}>
                {c}
              </Chip>
            ))}
          </Group>
          <Group label="Where you are (choose one)">
            {BRIEF.stages.map((s) => (
              <Chip key={s} on={stage === s} onClick={() => pick(stage, s, setStage)}>
                {s}
              </Chip>
            ))}
          </Group>
        </div>
      </div>
    </section>
  )
}
