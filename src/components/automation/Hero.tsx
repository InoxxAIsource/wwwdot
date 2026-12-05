import type { CSSProperties } from 'react'
import { Check } from 'lucide-react'
import { HERO, HERO_RUN } from '@/data/aiAutomation'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ArrowIcon, Eyebrow, Tag, primaryBtn, wrap } from './ui'

const rise = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as CSSProperties

/*
  Everything here renders at full opacity from the first paint. The entrance is
  a short CSS slide (`hero-rise`) with no hidden starting state, so nothing
  waits on JavaScript or hydration.

  On phones the buttons sit above the supporting copy, so both stay on the first
  screen and clear of the consent banner.
*/
export function AutomationHero() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
        {/* The existing hero poster, graded into the page like the homepage. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/posters/hero.jpg"
          alt=""
          width={960}
          height={1236}
          decoding="async"
          fetchPriority="low"
          className="h-full w-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-[hsl(28_100%_55%/0.06)] mix-blend-soft-light" />
        <div className="absolute inset-0 bg-bg/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-bg/80" />
      </div>

      <div className={`relative ${wrap} pb-14 pt-24 md:pb-20 md:pt-32`}>
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="flex flex-col lg:col-span-7">
            <Eyebrow className="hero-rise mb-4 md:mb-6" >
              {HERO.eyebrow}
            </Eyebrow>

            <h1 className="text-[clamp(2.1rem,4.4vw,4.1rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              <span className="hero-rise block" style={rise(0)}>
                {HERO.headline[0]}
              </span>
              <span className="hero-rise block text-accent" style={rise(80)}>
                {HERO.headline[1]}
              </span>
            </h1>

            <div className="hero-rise order-2 mt-5 md:order-none md:mt-6" style={rise(120)}>
              {/* The rise animation sits on this wrapper, not on the paragraph: a width in
              ch units on an element that is itself animating is not re-resolved
              when the web font arrives, and would keep the fallback font's width. */}
              <p className="max-w-[52ch] text-base leading-relaxed text-muted md:text-lg">
                {HERO.sub}
              </p>
            </div>

            <div
              className="hero-rise order-1 mt-5 flex flex-wrap items-center gap-2 md:order-none md:mt-8 md:gap-3"
              style={rise(160)}
            >
              <a href="#enquire" data-cursor="hover" className={primaryBtn}>
                Discuss Your Project
                <ArrowIcon />
              </a>
              <WhatsAppButton placement="hero" />
            </div>

            <p
              className="hero-rise order-3 mt-5 max-w-[52ch] font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted md:order-none md:mt-5"
              style={rise(220)}
            >
              {HERO.note}
            </p>
          </div>

          <div className="hero-rise mt-12 lg:col-span-5 lg:mt-0" style={rise(260)}>
            <RunPanel />
          </div>
        </div>
      </div>
    </section>
  )
}

/* A static, labelled illustration of one workflow run. No numbers, no claims. */
function RunPanel() {
  return (
    <div className="rounded-2xl border border-ink/15 bg-bg/90 shadow-[0_40px_90px_-40px_hsl(0_0%_0%/0.65)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-5 py-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/80">
          Workflow · {HERO_RUN.title}
        </p>
        <Tag strong>Illustrative</Tag>
      </div>
      <ol className="px-5 py-2">
        {HERO_RUN.rows.map((row, i) => (
          <li
            key={row.stage}
            className={`flex items-start gap-4 py-3.5 ${i > 0 ? 'border-t border-ink/10' : ''}`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border ${
                row.state === 'done'
                  ? 'border-accent/50 bg-accent-soft text-accent'
                  : row.state === 'active'
                    ? 'border-accent bg-accent text-bg'
                    : 'border-ink/35 text-ink/70'
              }`}
            >
              {row.state === 'done' ? (
                <Check size={13} strokeWidth={2.2} />
              ) : row.state === 'active' ? (
                <span className="size-2 rounded-full bg-bg motion-safe:animate-pulse" />
              ) : (
                <span className="size-1.5 rounded-full bg-ink/40" />
              )}
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/75">
                {row.stage}
              </p>
              <p
                className={`mt-1 text-sm leading-snug ${row.state === 'pending' ? 'text-ink/75' : 'text-ink'}`}
              >
                {row.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
