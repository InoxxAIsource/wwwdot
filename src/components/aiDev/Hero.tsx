import type { CSSProperties, ReactNode } from 'react'
import { HERO } from '@/data/aiDev/content'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ArrowIcon, primaryBtn, wrap } from '@/components/automation/ui'
import { FanChart, VisionFrame } from './charts'

const rise = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as CSSProperties

/* A small instrument panel: a mono header, a corner registration mark and a
   mandatory "Simulated" or "Synthetic" badge. */
function Panel({ code, title, badge, className = '', children }: { code: string; title: string; badge?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`overflow-hidden rounded-[14px] border border-line bg-surface/90 ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 size-2.5 rounded-tl-[14px] border-l border-t border-accent/80" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 size-2.5 rounded-br-[14px] border-b border-r border-accent/80" />
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">{code}</span> · {title}
        </p>
        {badge && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/35 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
            <span aria-hidden="true" className="size-[5px] rounded-full bg-accent" />
            {badge}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

const Row = ({ k, v, accent = false, last = false }: { k: string; v: string; accent?: boolean; last?: boolean }) => (
  <div className={`flex justify-between gap-3 py-[7px] font-mono text-[11px] text-muted ${last ? '' : 'border-b border-dashed border-line'}`}>
    <span>{k}</span>
    <b className={`font-medium ${accent ? 'text-accent' : 'text-ink'}`}>{v}</b>
  </div>
)

/*
  Hero: "the model bench". The composition is HTML and inline SVG, drawn at a
  fixed design size and scaled per breakpoint. It is server-rendered, with no
  client JavaScript, so the headline is painted at first paint. Every number in
  it is synthetic and labelled. The composition is one labelled image for
  assistive technology.
*/
export function AiHero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div aria-hidden="true" className="ai-grid pointer-events-none absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="ai-spot pointer-events-none absolute -right-48 top-0 h-[900px] w-[1100px]" />

      <div className={`relative ${wrap} pb-14 pt-28 md:pb-20 md:pt-36`}>
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="relative z-10 flex flex-col lg:col-span-5">
            <h1 className="font-semibold">
              <span className="flex items-center gap-3 text-base tracking-tight text-ink md:text-xl">
                <span aria-hidden="true" className="h-px w-7 bg-accent" />
                {HERO.keyword}
              </span>
              <span className="sr-only">: </span>
              <span className="mt-5 block text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[1] tracking-[-0.045em] md:mt-7">
                {HERO.display} <span className="text-accent">{HERO.displayAccent}</span>
              </span>
            </h1>

            <p className="hero-rise mt-5 max-w-[48ch] text-base leading-relaxed text-muted md:mt-7 md:text-lg" style={rise(120)}>
              {HERO.lede}
            </p>

            <div className="hero-rise mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center md:mt-9 md:gap-3" style={rise(160)}>
              <a href="#enquire" data-cursor="hover" className={primaryBtn}>
                Discuss Your AI Project
                <ArrowIcon />
              </a>
              <a
                href="#build"
                className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 md:px-7 md:py-4 md:text-[15px]"
              >
                See what we build
              </a>
              <WhatsAppButton placement="hero" />
            </div>

            <ul className="hero-rise mt-7 flex flex-wrap gap-x-5 gap-y-2" style={rise(200)}>
              {HERO.points.map((p) => (
                <li key={p} className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span aria-hidden="true" className="size-[5px] rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop stage: four instruments on a bench */}
          <div className="hero-rise relative hidden lg:col-span-7 lg:block" style={rise(260)}>
            <div className="relative h-[450px] xl:h-[576px] 2xl:h-[640px]">
              <div role="img" aria-label={HERO.stageLabel} className="absolute right-0 top-0 h-[640px] w-[760px] origin-top-right scale-[0.7] xl:scale-[0.9] 2xl:scale-100">
                <Panel code="EXP-01" title="Demand forecast · weekly" badge="Simulated" className="absolute left-0 top-[70px] w-[440px]">
                  <FanChart w={440} h={230} axis />
                  <div className="flex gap-5 px-4 pb-3.5 pt-1 font-mono text-[11px] text-muted">
                    <span>MAPE <b className="font-medium text-ink">8.4%</b></span>
                    <span>80% interval <b className="font-medium text-ink">±11%</b></span>
                    <span>Horizon <b className="font-medium text-ink">8 wks</b></span>
                  </div>
                </Panel>
                <Panel code="EXP-02" title="Shelf inspection" badge="Synthetic" className="absolute right-0 top-0 w-[300px]">
                  <VisionFrame w={300} h={200} />
                </Panel>
                <Panel code="Model card" title="Candidate v3" className="absolute right-0 top-[300px] w-[300px]">
                  <div className="px-4 pb-2 pt-1">
                    <Row k="Approach" v="Gradient boosting" />
                    <Row k="Baseline MAPE" v="14.9%" />
                    <Row k="Latency p95" v="38 ms" />
                    <Row k="Cost / 1k predictions" v="$0.004" last />
                  </div>
                </Panel>
                <Panel code="EXP-03" title="Invoice fields" badge="Synthetic" className="absolute left-[60px] top-[430px] w-[300px]">
                  <div className="px-4 pb-2 pt-1">
                    <Row k="Supplier" v="Northwind Ltd" />
                    <Row k="Total" v="4,180.00" />
                    <Row k="Due date" v="Review · 0.61" accent last />
                  </div>
                </Panel>
              </div>
            </div>
          </div>

          {/* Mobile stage: one instrument card */}
          <div className="hero-rise relative mt-12 lg:hidden" style={rise(260)}>
            <div role="img" aria-label={HERO.stageLabel}>
              <Panel code="EXP-01" title="Forecast" badge="Simulated" className="relative">
                <FanChart w={350} h={170} padL={14} padB={12} n={20} horizon={7} />
                <div className="flex flex-wrap gap-1.5 px-4 pb-4 pt-1 font-mono text-[10px] text-muted">
                  <span className="rounded-md border border-accent/50 bg-accent-soft px-2 py-1 text-ink">MAPE 8.4%</span>
                  <span className="rounded-md border border-line px-2 py-1">±11%</span>
                  <span className="rounded-md border border-line px-2 py-1">p95 38 ms</span>
                </div>
              </Panel>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
