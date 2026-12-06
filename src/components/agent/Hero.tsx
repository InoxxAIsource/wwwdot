import type { CSSProperties } from 'react'
import { HERO, PRICE_LINE } from '@/data/agentDev/content'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ArrowIcon, Eyebrow, Tag, primaryBtn, wrap } from '@/components/automation/ui'

const rise = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as CSSProperties

/* A static, labelled illustration of one controlled agent run. */
const TRACE: { t: string; lane: string; text: string; s: 'ok' | 'warn' }[] = [
  { t: '00:00.0', lane: 'agent', text: 'plan: verify order, check policy, propose refund', s: 'ok' },
  { t: '00:00.6', lane: 'memory', text: 'retrieved refund policy (2 sources)', s: 'ok' },
  { t: '00:00.9', lane: 'tool', text: 'orders.get(id) via MCP, scope orders:read', s: 'ok' },
  { t: '00:01.2', lane: 'policy', text: 'refund needs approval, run paused', s: 'warn' },
  { t: '00:41.0', lane: 'human', text: 'approved by operator', s: 'ok' },
  { t: '00:41.3', lane: 'system', text: 'refund issued once, audit entry written', s: 'ok' },
]

export function AgentHero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div aria-hidden="true" className="blueprint blueprint-fade absolute inset-0" />
      <div className={`relative ${wrap} pb-14 pt-28 md:pb-20 md:pt-44`}>
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="flex flex-col lg:col-span-6">
            <Eyebrow className="hero-rise mb-4 md:mb-6">{HERO.eyebrow}</Eyebrow>
            <h1 className="text-[clamp(2.3rem,5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              <span className="hero-rise block" style={rise(0)}>
                AI Agent <span className="text-accent">Development</span>
              </span>
            </h1>

            <div className="hero-rise order-2 mt-5 md:order-none md:mt-6" style={rise(120)}>
              <p className="max-w-[52ch] text-base leading-relaxed text-muted md:text-lg">{HERO.lede}</p>
            </div>

            <div
              className="hero-rise order-1 mt-5 flex flex-wrap items-center gap-2 md:order-none md:mt-8 md:gap-3"
              style={rise(160)}
            >
              <a href="#enquire" data-cursor="hover" className={primaryBtn}>
                Discuss Your Agent
                <ArrowIcon />
              </a>
              <a
                href="#studio"
                className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 md:px-7 md:py-4 md:text-[15px]"
              >
                Try the Architecture Studio
              </a>
              <WhatsAppButton placement="hero" />
            </div>

            <ul
              className="hero-rise order-3 mt-6 flex max-w-[52ch] flex-wrap gap-x-5 gap-y-2 md:order-none"
              style={rise(200)}
            >
              {HERO.points.map((p) => (
                <li key={p} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span aria-hidden="true" className="sdot" data-s="ok" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="hero-rise order-4 mt-5 max-w-[52ch] text-sm leading-relaxed text-muted md:order-none" style={rise(240)}>
              {PRICE_LINE}
            </p>
          </div>

          <div className="hero-rise mt-12 lg:col-span-6 lg:mt-0" style={rise(260)}>
            <div className="overflow-hidden rounded-xl border border-ink/15 bg-bg/90 shadow-[0_40px_90px_-40px_hsl(0_0%_0%/0.65)]">
              <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/80">
                  <span aria-hidden="true" className="sdot" data-s="ok" />
                  run_0142 · refund request
                </p>
                <Tag strong>Illustrative</Tag>
              </div>

              <div className="grid grid-cols-2 gap-px bg-ink/10 text-center sm:grid-cols-4">
                {[
                  ['Agent', 'orchestrator + 1'],
                  ['Tools', 'MCP, scoped'],
                  ['Memory', 'policy + orders'],
                  ['Controls', 'approval gate'],
                ].map(([k, v]) => (
                  <div key={k} className="bg-bg px-3 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{k}</p>
                    <p className="mt-1 text-xs text-ink/80">{v}</p>
                  </div>
                ))}
              </div>

              <ol className="px-4 py-2 font-mono text-[12px] leading-relaxed" aria-label="Illustrative agent run trace">
                {TRACE.map((r, i) => (
                  <li key={r.t} className={`grid grid-cols-[3.6rem_4.2rem_1fr] items-start gap-3 py-2.5 ${i > 0 ? 'border-t border-ink/10' : ''}`}>
                    <span className="text-ink/55">{r.t}</span>
                    <span className="flex items-center gap-1.5 uppercase tracking-[0.1em] text-ink/75">
                      <span aria-hidden="true" className="sdot" data-s={r.s} />
                      {r.lane}
                    </span>
                    <span className="min-w-0 text-ink/90">{r.text}</span>
                  </li>
                ))}
              </ol>
              <p className="border-t border-ink/10 px-4 py-3 text-[11px] leading-relaxed text-ink/60">
                Sample trace. Timings and amounts are invented. Open the Architecture Studio below to step through a run and inject failures.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
