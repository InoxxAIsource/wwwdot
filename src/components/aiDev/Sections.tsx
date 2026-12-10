import Link from 'next/link'
import { Reveal } from '@/lib/Reveal'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { servicePages } from '@/data/servicePages'
import {
  APPROACH,
  BASIS_LABEL,
  BASIS_LEGEND,
  BUILD,
  LAB,
  LIFECYCLE,
  MID_CTA,
  PRICING,
  PRICING_WELCOME,
  NEIGHBOURS,
  OUTCOMES,
  RELIABILITY,
  type Basis,
} from '@/data/aiDev/content'
import { ArrowIcon, Eyebrow, SectionHead, primaryBtn, sectionY, wrap } from '@/components/automation/ui'
import { LabLoader } from '@/components/aiDev/LabLoader'

/* 2. Outcomes: one quiet band, six columns divided by hairlines. */
export function Outcomes() {
  return (
    <section id="outcomes" aria-labelledby="outcomes-title" className="border-y border-line bg-surface">
      <div className={`${wrap} py-16 md:py-20`}>
        <Reveal>
          <Eyebrow>{OUTCOMES.eyebrow}</Eyebrow>
          <h2 id="outcomes-title" className="mt-5 max-w-[24ch] text-3xl font-semibold leading-[1.05] tracking-tighter md:text-4xl">
            {OUTCOMES.title}
          </h2>
        </Reveal>
        <ol className="mt-10 grid border-t border-line sm:grid-cols-2 lg:grid-cols-6 md:mt-12">
          {OUTCOMES.items.map((o, i) => (
            <li
              key={o.name}
              className={`border-b border-line py-6 sm:px-5 lg:border-b-0 lg:py-8 ${i % 2 === 1 ? 'sm:border-l' : 'sm:pl-0'} ${i > 0 ? 'lg:border-l' : ''} lg:pl-5 lg:first:pl-0`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{o.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{o.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* AI Engineering Lab: server-rendered heading and note, client island below. */
export function LabSection() {
  return (
    <section id="lab" aria-labelledby="lab-title" className="scroll-mt-20 border-b border-line bg-bg">
      <div className={`${wrap} ${sectionY}`}>
        <Reveal>
          <Eyebrow>{LAB.eyebrow}</Eyebrow>
          <h2 id="lab-title" className="mt-5 max-w-[22ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">
            {LAB.title}
          </h2>
          <p className="mt-5 max-w-[60ch] leading-relaxed text-muted md:text-lg">{LAB.intro}</p>
        </Reveal>
        <div className="mt-10">
          <LabLoader />
        </div>
        <p className="mt-5 max-w-[80ch] text-sm leading-relaxed text-muted">{LAB.disclaimer}</p>
      </div>
    </section>
  )
}

/* 3. What we build: an editorial index, six groups, each item labelled by the
   evidence behind it. */
const badge: Record<Basis, string> = {
  portfolio: 'border-accent bg-accent text-bg',
  related: 'border-accent/70 text-accent',
  potential: 'border-ink/25 text-ink/70',
}
const Badge = ({ basis }: { basis: Basis }) => (
  <span className={`inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${badge[basis]}`}>
    {BASIS_LABEL[basis]}
  </span>
)

export function WhatWeBuild() {
  return (
    <section id="build" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={BUILD.eyebrow} title={BUILD.title} intro={BUILD.intro} />

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3" aria-label="How to read the labels">
        {BASIS_LEGEND.map((l) => (
          <p key={l.basis} className="flex max-w-[38ch] items-start gap-2 text-xs leading-snug text-muted">
            <span className="mt-px shrink-0">
              <Badge basis={l.basis} />
            </span>
            {l.text}
          </p>
        ))}
      </div>

      <div className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {BUILD.groups.map((g, gi) => (
          <Reveal key={g.name}>
            <h3 className="flex items-baseline justify-between border-b border-ink/25 pb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/80">
              <span>
                <span className="text-accent">{String(gi + 1).padStart(2, '0')}</span> {g.name}
              </span>
              <span className="text-muted">{String(g.items.length).padStart(2, '0')}</span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{g.line}</p>
            <ul className="mt-2">
              {g.items.map((it) => (
                <li key={it.name} className="flex items-start justify-between gap-4 border-b border-line py-4">
                  <div className="min-w-0">
                    <p className={`text-[17px] font-semibold leading-snug tracking-tight ${it.basis === 'potential' ? 'text-ink/80' : 'text-ink'}`}>{it.name}</p>
                    {it.evidence && <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{it.evidence}</p>}
                  </div>
                  <span className="mt-1">
                    <Badge basis={it.basis} />
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <p className="mt-10 max-w-[72ch] text-sm leading-relaxed text-muted">{BUILD.footnote}</p>
    </section>
  )
}

/* 4. Approach: integrate, adapt or build. A comparison table from md up; one
   labelled card per approach below that. */
export function Approach() {
  return (
    <section id="approach" className="border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={APPROACH.eyebrow} title={APPROACH.title} intro={APPROACH.intro} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          {/* md and up: table */}
          <div className="hidden overflow-hidden rounded-2xl border border-line md:block">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of integrating a model, fine-tuning it and building a custom machine learning system</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-4"><span className="sr-only">Factor</span></th>
                  {APPROACH.columns.map((c) => (
                    <th key={c} scope="col" className="p-4 font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-accent">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {APPROACH.rows.map((r) => (
                  <tr key={r.k} className="border-b border-line last:border-b-0 align-top">
                    <th scope="row" className="p-4 font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-muted">{r.k}</th>
                    {r.v.map((cell, i) => (
                      <td key={i} className="p-4 leading-snug text-ink/90">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* below md: one card per approach */}
          <div className="grid gap-4 md:hidden">
            {APPROACH.columns.map((c, ci) => (
              <div key={c} className="rounded-2xl border border-line p-5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{c}</h3>
                <dl className="mt-3">
                  {APPROACH.rows.map((r) => (
                    <div key={r.k} className="border-t border-line py-3 first:border-t-0">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{r.k}</dt>
                      <dd className="mt-1 text-[15px] leading-snug text-ink/90">{r.v[ci]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <aside className="rounded-2xl border border-accent/30 bg-accent/[0.05] p-6 md:p-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{APPROACH.rule.title}</h3>
            <dl className="mt-4">
              {APPROACH.rule.items.map((it) => (
                <div key={it.k} className="border-t border-accent/20 py-3.5 first:border-t-0">
                  <dt className="text-[15px] font-semibold">{it.k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">{it.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 border-t border-accent/20 pt-4 text-sm leading-relaxed text-ink/85">{APPROACH.rule.note}</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* 5. Lifecycle: ten stages. */
export function Lifecycle() {
  return (
    <section id="process" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={LIFECYCLE.eyebrow} title={LIFECYCLE.title} />
      <ol className="mt-14 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-5">
        {LIFECYCLE.steps.map((s, i) => (
          <li key={s.name} className="flex flex-col border-b border-r border-line p-5 md:p-6">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">{s.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.body}</p>
            <p className="mt-4 border-t border-line pt-3 text-[13px] leading-snug text-ink/85">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">You get</span>
              <span className="mt-1 block">{s.get}</span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* 6. Evaluation and reliability. */
export function Reliability() {
  return (
    <section id="evaluation" className="border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={RELIABILITY.eyebrow} title={RELIABILITY.title} intro={RELIABILITY.intro} />
        <dl className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
          {RELIABILITY.items.map((it, i) => (
            <div key={it.name} className="border-t border-ink/25 pt-4">
              <dt className="flex items-baseline gap-3 text-lg font-semibold tracking-tight">
                <span className="font-mono text-[10.5px] tracking-[0.2em] text-accent">{String(i + 1).padStart(2, '0')}</span>
                {it.name}
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted">{it.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* 7. Where this page ends and the other two AI pages begin. */
export function Neighbours() {
  return (
    <section aria-label={NEIGHBOURS.title} className={`${wrap} py-16 md:py-20`}>
      <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">{NEIGHBOURS.title}</p>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {NEIGHBOURS.items.map((n) => (
          <Link key={n.href} href={n.href} className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/40 md:p-7">
            <h3 className="flex items-center justify-between gap-4 text-xl font-semibold tracking-tight transition-colors group-hover:text-accent">
              {n.name}
              <ArrowIcon size={16} />
            </h3>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-muted">{n.text}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function MidCta() {
  return (
    <section aria-label="Discuss your AI project" className="border-y border-line">
      <div className={`${wrap} flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between`}>
        <div className="max-w-[60ch]">
          <p className="text-lg font-semibold leading-snug tracking-tight md:text-xl">{MID_CTA}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">{PRICING}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted md:text-[15px]">{PRICING_WELCOME}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href="#enquire" data-cursor="hover" className={primaryBtn}>
            Discuss Your AI Project
            <ArrowIcon />
          </a>
          <WhatsAppButton placement="cta" />
        </div>
      </div>
    </section>
  )
}

export function RelatedServices() {
  const related = ['ai-saas-development', 'mvp-development', 'full-stack-development']
    .map((sl) => servicePages.find((s) => s.slug === sl))
    .filter((r): r is NonNullable<typeof r> => Boolean(r))
  return (
    <section id="related" className={`${wrap} pb-20 pt-4 md:pb-24`}>
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Related services</h2>
      <div className="mt-7 grid gap-5 md:grid-cols-3">
        {related.map((r) => (
          <Link key={r.slug} href={`/services/${r.slug}`} className="group rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/40">
            <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-accent">{r.h1}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{r.intent}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
