import type { CSSProperties } from 'react'
import { HERO, PRICE_LINE } from '@/data/mobileDev/content'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ArrowIcon, Tag, primaryBtn, wrap } from '@/components/automation/ui'
import { AssistantScreen, CommerceScreen, EventTag, FeedRow, OpsConsole, Phone, WorkforceScreen } from './Devices'

const rise = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as CSSProperties

const STAGE_LABEL =
  'Illustration: three fictional apps, a workforce check-in app, a fashion store and an AI support assistant, all reporting to one operations console.'

/*
  Product-launch hero. The composition is HTML and CSS (no images), drawn at a
  fixed design size and scaled per breakpoint so it stays exact. Below lg the
  headline and CTAs come first, followed by one phone and a console card.
  The composition is one labelled image for assistive technology.
*/
export function MobileHero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div aria-hidden="true" className="m-spot pointer-events-none absolute -right-48 top-10 h-[900px] w-[1100px]" />
      <div aria-hidden="true" className="m-floor pointer-events-none absolute inset-x-0 bottom-0 h-[420px]" />

      <div className={`relative ${wrap} pb-14 pt-28 md:pb-20 md:pt-36`}>
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="relative z-10 flex flex-col lg:col-span-5">
            <h1 className="font-semibold">
              <span className="hero-rise flex items-center gap-3 text-base tracking-tight text-ink md:text-xl" style={rise(0)}>
                <span aria-hidden="true" className="h-px w-7 bg-accent" />
                {HERO.keyword}
              </span>
              <span className="sr-only">: </span>
              <span
                className="hero-rise mt-5 block text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[1] tracking-[-0.045em] md:mt-7"
                style={rise(60)}
              >
                {HERO.display} <span className="text-accent">{HERO.displayAccent}</span>
              </span>
            </h1>

            <p className="hero-rise mt-5 max-w-[46ch] text-base leading-relaxed text-muted md:mt-7 md:text-lg" style={rise(120)}>
              {HERO.lede}
            </p>

            <div className="hero-rise mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center md:mt-9 md:gap-3" style={rise(160)}>
              <a href="#enquire" data-cursor="hover" className={primaryBtn}>
                Discuss Your App
                <ArrowIcon />
              </a>
              <a
                href="#studio"
                className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 md:px-7 md:py-4 md:text-[15px]"
              >
                Explore the Product Studio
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
            <p className="hero-rise mt-5 max-w-[48ch] text-sm leading-relaxed text-muted" style={rise(240)}>
              {PRICE_LINE}
            </p>
          </div>

          {/* Desktop stage */}
          <div className="hero-rise relative hidden lg:col-span-7 lg:block" style={rise(260)}>
            <div className="relative h-[548px] xl:h-[661px] 2xl:h-[806px]">
              <div
                role="img"
                aria-label={STAGE_LABEL}
                className="absolute right-0 top-0 h-[806px] w-[780px] origin-top-right scale-[0.68] xl:scale-[0.82] 2xl:scale-100"
              >
                <div className="absolute left-[70px] top-0 w-[640px] opacity-95 [transform:perspective(1800px)_rotateY(-14deg)_rotateX(4deg)]">
                  <OpsConsole />
                </div>
                <Phone className="absolute left-0 top-[210px] origin-center rotate-[-7deg] scale-[0.86]">
                  <WorkforceScreen />
                </Phone>
                <Phone className="absolute left-[520px] top-[190px] z-[2] rotate-[6deg] scale-[0.86]">
                  <AssistantScreen />
                </Phone>
                <Phone className="absolute left-[250px] top-[250px] z-[3]">
                  <CommerceScreen />
                </Phone>
                <EventTag accent style={{ left: 180, top: 180 }}>
                  POST /v1/attendance · 201 · 140 ms
                </EventTag>
                <EventTag className="z-[4]" style={{ left: 470, top: 520 }}>
                  order.paid → console
                </EventTag>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Tag>Illustrative apps · fictional data</Tag>
            </div>
          </div>

          {/* Mobile and tablet stage: one phone and a console card. */}
          <div className="hero-rise relative mt-12 lg:hidden" style={rise(260)}>
            <div role="img" aria-label={STAGE_LABEL} className="relative mx-auto h-[500px] max-w-[420px]">
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(closest-side_at_50%_45%,hsl(28_100%_50%/0.14),transparent)]" />
              <Phone className="absolute left-1/2 top-0 -translate-x-1/2 scale-[0.84] origin-top">
                <CommerceScreen />
              </Phone>
              <div className="absolute inset-x-0 top-[360px] z-[3] mx-auto max-w-[340px] overflow-hidden rounded-2xl border border-[hsl(24_9%_17%)] bg-[hsl(20_9%_7%)] text-[12px] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
                <div className="flex items-center border-b border-line px-4 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">ops.console</span>
                  <span className="ml-auto rounded-full border border-accent bg-accent px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-bg">
                    live
                  </span>
                </div>
                <ul>
                  <FeedRow t="09:02" text="Order #48213 paid" tone="ok" label="ok" hl />
                  <FeedRow t="09:02" text="Stock · Atelier Tote 11 → 10" tone="plain" label="sync" />
                </ul>
              </div>
            </div>
            <div className="mt-3 flex justify-center">
              <Tag>Illustrative app · fictional data</Tag>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
