import Link from 'next/link'
import type { ReactNode } from 'react'
import { BRAND_ASSETS } from '@/data/brandAssets'
import { servicePages } from '@/data/servicePages'
import { BrandMark } from '@/components/BrandMark'
import { Reveal } from '@/lib/Reveal'
import { ArrowIcon, Eyebrow, SectionHead, primaryBtn, sectionY, wrap } from '@/components/automation/ui'
import { WhatsAppButton } from '@/components/WhatsAppButton'

/*
  Section library shared by the blockchain, DeFi and tokenization pages. Each
  page passes its own copy; the studios and heroes are separate per page.
*/
export type ServiceContent = {
  page: { path: string; title: string; h1: string; description: string }
  audience: { eyebrow: string; title: string; items: { who: string; v: string }[] }
  principles: { title: string; items: { say: string; why: string }[] }
  coverage: { eyebrow: string; title: string; groups: { name: string; does: string; items: { k: string; v: string }[] }[] }
  scope: { eyebrow: string; title: string; intro: string; keepTitle: string; keep: string[]; waitTitle: string; wait: string[] }
  stack: { file: string; intro: string; rows: { key: string; parts: [string, string?][] }[] }
  method: { eyebrow: string; title: string; intro: string; steps: { k: string; we: string; you: string }[]; loop?: [number, number] }
  engagement: { eyebrow: string; title: string; intro: string; models: { name: string; fits: string; how: string; you: string }[] }
  ownership: { eyebrow: string; title: string; items: { k: string; v: string }[] }
  work: { eyebrow: string; title: string; intro: string; items: { name: string; year: string; poster: string; problem: string; shows: string; tech: string[] }[] }
  faq: { q: string; a: string }[]
  related: string[]
}

export function Audience({ c }: { c: ServiceContent }) {
  const { audience: a, principles: p } = c
  return (
    <section id="benefits" className={`${wrap} ${sectionY}`}>
      <Eyebrow>{a.eyebrow}</Eyebrow>
      <h2 className="mt-5 max-w-[24ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{a.title}</h2>
      <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {a.items.map((x) => (
          <li key={x.who} data-audience={x.who} className="bg-surface p-5">
            <h3 className="text-[18px] font-semibold leading-snug tracking-tight">{x.who}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{x.v}</p>
          </li>
        ))}
      </ul>
      <h2 className="mt-24 max-w-[24ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{p.title}</h2>
      <ul className="mt-10">
        {p.items.map((o) => (
          <li key={o.say} className="grid gap-3 border-t border-line py-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
            <h3 className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{o.say}</h3>
            <p className="leading-relaxed text-muted">{o.why}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function StudioFrame({ eyebrow, title, intro, note, children }: { eyebrow: string; title: string; intro: string; note: string; children: ReactNode }) {
  return (
    <section id="studio" aria-labelledby="studio-title" className="scroll-mt-20 border-y border-line bg-bg">
      <div className={`${wrap} ${sectionY}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id="studio-title" className="mt-5 max-w-[24ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{title}</h2>
        <p className="mt-5 max-w-[62ch] leading-relaxed text-muted md:text-lg">{intro}</p>
        <div className="mt-10">{children}</div>
        <p className="mt-5 max-w-[80ch] text-sm leading-relaxed text-muted">{note}</p>
      </div>
    </section>
  )
}

export function Coverage({ c }: { c: ServiceContent }) {
  const s = c.coverage
  return (
    <section id="services" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={s.eyebrow} title={s.title} />
      <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
        {s.groups.map((g, n) => (
          <div key={g.name} className="border-t border-ink/30 pt-6">
            <p className="font-mono text-[11px] text-muted">0{n + 1}</p>
            <h3 className="mt-1 text-3xl font-semibold tracking-tight">{g.name}</h3>
            <p className="mt-1 text-sm text-muted">{g.does}</p>
            <dl className="mt-6">
              {g.items.map((it) => (
                <div key={it.k} className="border-t border-line py-5">
                  <dt className="text-[17px] font-semibold leading-snug tracking-tight">{it.k}</dt>
                  <dd className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{it.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Scope({ c }: { c: ServiceContent }) {
  const s = c.scope
  return (
    <section id="scope" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          <div className="bg-bg p-6 md:p-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{s.keepTitle}</h3>
            <ul className="mt-5 space-y-3">{s.keep.map((k) => <li key={k} className="flex gap-3 text-[16px] leading-snug"><span aria-hidden="true" className="text-accent">✓</span>{k}</li>)}</ul>
          </div>
          <div className="bg-bg p-6 md:p-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{s.waitTitle}</h3>
            <ul className="mt-5 space-y-3">{s.wait.map((k) => <li key={k} className="flex gap-3 text-[16px] leading-snug text-muted"><span aria-hidden="true">×</span>{k}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}

const SCALE: Record<string, string> = { openai: 'scale-[1.9]', figma: 'scale-[2.05]' }
export function Stack({ c }: { c: ServiceContent }) {
  const s = c.stack
  return (
    <section id="technology" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow="Technology" title="Proven tools, chosen to be easy to hand over." intro={s.intro} />
      <div className="mt-10 overflow-hidden rounded-2xl border border-line">
        <p className="border-b border-line bg-raised/60 px-5 py-3 font-mono text-[11px] text-muted">{s.file}</p>
        <dl>
          {s.rows.map((r, n) => (
            <div key={r.key} className="grid gap-3 border-b border-line px-5 py-5 last:border-b-0 md:grid-cols-[3rem_9rem_minmax(0,1fr)] md:items-center">
              <span aria-hidden="true" className="hidden font-mono text-[12px] text-muted md:block">{n + 1}</span>
              <dt className="font-mono text-[14px] text-accent">{r.key}:</dt>
              <dd>
                <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                  {r.parts.map(([name, brand]) => (
                    <li key={name} data-tech={name} data-brand={brand} className="flex min-h-8 items-center gap-2.5 text-[16px] font-medium">
                      {brand && <span className="grid size-7 shrink-0 place-items-center"><BrandMark brand={brand} size={24} className={`h-6 w-6 ${SCALE[brand] ?? ''}`} />{brand === 'python' && <span className="sr-only">™</span>}</span>}
                      {name}{brand === 'python' ? '®' : ''}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-6 max-w-[100ch] text-[12px] leading-relaxed text-muted">Logos are shown unmodified from each owner’s official assets where their terms allow it; every other name is set as text. No partnership or endorsement is implied. {[...new Set(s.rows.flatMap((r) => r.parts).map((p) => (p[1] ? BRAND_ASSETS[p[1]]?.attribution : undefined)).filter((n): n is string => Boolean(n)))].join(' ')}</p>
    </section>
  )
}

export function Method({ c }: { c: ServiceContent }) {
  const m = c.method
  return (
    <section id="process" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={m.eyebrow} title={m.title} intro={m.intro} />
        <ol className="mt-12">
          {m.steps.map((st, n) => {
            const loop = m.loop && n >= m.loop[0] && n <= m.loop[1]
            return (
              <li key={st.k} data-step={st.k} className={`grid gap-4 border-t border-line py-7 lg:grid-cols-[12rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 ${loop ? 'lg:border-l-2 lg:border-l-accent/60 lg:pl-6' : ''}`}>
                <div>
                  <p className="font-mono text-[11px] text-muted">0{n + 1}{loop ? ' · repeats' : ''}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">{st.k}</h3>
                </div>
                <p className="leading-relaxed text-muted"><span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-accent">We</span>{st.we}</p>
                <p className="leading-relaxed text-muted"><span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">You</span>{st.you}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export function Engagement({ c }: { c: ServiceContent }) {
  const e = c.engagement, o = c.ownership
  return (
    <section id="engagement" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={e.eyebrow} title={e.title} intro={e.intro} />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        {e.models.map((m) => (
          <li key={m.name} data-model={m.name} className="bg-surface p-6 md:p-7">
            <h3 className="text-2xl font-semibold tracking-tight">{m.name}</h3>
            <p className="mt-1 text-sm text-muted">Fits when: {m.fits}</p>
            <p className="mt-5 leading-relaxed text-muted">{m.how}</p>
            <p className="mt-5 border-t border-line pt-4 text-[14px]"><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">You decide </span><br />{m.you}</p>
          </li>
        ))}
      </ul>
      <div id="ownership" className="mt-20 grid gap-10 scroll-mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <Eyebrow>{o.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-[16ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{o.title}</h2>
        </div>
        <dl>
          {o.items.map((it) => (
            <div key={it.k} className="grid gap-2 border-t border-line py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] md:gap-8">
              <dt className="text-[18px] font-semibold tracking-tight">{it.k}</dt>
              <dd className="leading-relaxed text-muted">{it.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Work({ c }: { c: ServiceContent }) {
  const w = c.work
  return (
    <section id="work" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={w.eyebrow} title={w.title} intro={w.intro} />
        <ul className="mt-12 border-t border-line">
          {w.items.map((p) => (
            <li key={p.name} className="border-b border-line py-8">
              <Reveal>
                <article data-project={p.name} className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.poster} alt={`${p.name} interface`} loading="lazy" decoding="async" width={1280} height={720} className="aspect-video w-full rounded-xl border border-line object-cover object-top" />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">{p.problem}</p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-tight">{p.name} <span className="font-mono text-[11px] font-normal text-muted">{p.year}</span></h3>
                    <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">{p.shows}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">{t}</li>)}</ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Related({ c }: { c: ServiceContent }) {
  const related = c.related.map((sl) => servicePages.find((s) => s.slug === sl)).filter((r): r is NonNullable<typeof r> => Boolean(r))
  return (
    <section id="related" className={`${wrap} pb-20 pt-4 md:pb-24`}>
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Related services</h2>
      <ul className="mt-6 border-t border-line">
        {related.map((r) => (
          <li key={r.slug} className="border-b border-line">
            <Link href={`/services/${r.slug}`} className="group grid gap-2 py-5 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)_auto] md:items-center md:gap-8">
              <span className="text-lg font-semibold tracking-tight group-hover:text-accent">{r.h1}</span>
              <span className="text-sm leading-relaxed text-muted">{r.intent}</span>
              <ArrowIcon size={16} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* Shared hero text block; each page supplies its own illustration. */
export function HeroText({ h1, headline, sub, primary, secondary, children }: { h1: string; headline: [string, string]; sub: string; primary: string; secondary: string; children: ReactNode }) {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 size-[640px] rounded-full bg-[radial-gradient(circle,hsl(28_100%_55%/0.12),transparent_65%)]" />
      <div className={`relative ${wrap} pb-16 pt-28 md:pb-24 md:pt-36`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
          <h1 className="font-semibold">
            <span className="block font-mono text-[11px] uppercase tracking-[0.28em] text-accent">{h1}</span>
            <span className="sr-only">: </span>
            <span className="mt-5 block text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.95] tracking-[-0.05em]">{headline[0]} <span className="text-accent">{headline[1]}</span></span>
          </h1>
          <div>
            <p className="max-w-[48ch] leading-relaxed text-muted md:text-lg">{sub}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#enquire" data-cursor="hover" className={primaryBtn}>{primary}<ArrowIcon /></a>
              <a href="#studio" data-cursor="hover" className="rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-ink hover:border-ink/40 md:px-7 md:py-4">{secondary}</a>
              <WhatsAppButton placement="hero" />
            </div>
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
