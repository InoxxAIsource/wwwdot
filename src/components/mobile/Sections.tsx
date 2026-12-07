import Link from 'next/link'
import { Reveal } from '@/lib/Reveal'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { servicePages } from '@/data/servicePages'
import { BASIS_LABEL, BASIS_LEGEND, BUILD, PLATFORMS, PROCESS, PROOF, type Basis } from '@/data/mobileDev/content'
import { ArrowIcon, Eyebrow, SectionHead, primaryBtn, sectionY, wrap } from '@/components/automation/ui'

/* 2. Platforms band: one quiet row, four columns divided by hairlines. */
export function Platforms() {
  return (
    <section id="platforms" aria-labelledby="platforms-title" className="border-y border-line bg-surface">
      <div className={`${wrap} py-16 md:py-20`}>
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{PLATFORMS.eyebrow}</Eyebrow>
            <h2 id="platforms-title" className="mt-5 max-w-[24ch] text-3xl font-semibold leading-[1.05] tracking-tighter md:text-4xl">
              {PLATFORMS.title}
            </h2>
          </div>
        </Reveal>
        <ol className="mt-10 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
          {PLATFORMS.items.map((p, i) => (
            <li
              key={p.name}
              className={`border-b border-line py-7 sm:px-6 lg:border-b-0 lg:py-9 ${i % 2 === 0 ? 'sm:pl-0' : 'sm:border-l'} ${
                i > 0 ? 'lg:border-l' : ''
              } lg:pl-6 lg:first:pl-0`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-[1.75rem]">{p.name}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
                <span className="text-muted">Choose it when </span>
                {p.when.charAt(0).toLowerCase() + p.when.slice(1)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* 3. What we build: an editorial index, not cards. */
const badge: Record<Basis, string> = {
  shipped: 'border-accent bg-accent text-bg',
  web: 'border-accent/70 text-accent',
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
          <p key={l.basis} className="flex max-w-[36ch] items-start gap-2 text-xs leading-snug text-muted">
            <span className="mt-px shrink-0">
              <Badge basis={l.basis} />
            </span>
            {l.text}
          </p>
        ))}
      </div>

      <div className="mt-12 grid gap-x-12 gap-y-12 lg:grid-cols-[1fr_1.35fr_1fr]">
        {BUILD.groups.map((g) => (
          <Reveal key={g.name}>
            <h3 className="flex items-baseline justify-between border-b border-ink/25 pb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/80">
              {g.name}
              <span className="text-muted">{String(g.items.length).padStart(2, '0')}</span>
            </h3>
            <ul>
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
      <p className="mt-8 max-w-[72ch] text-sm leading-relaxed text-muted">{BUILD.footnote}</p>
    </section>
  )
}

/* 4. Proof: CollectionOS as a specification sheet (text only). */
export function Proof() {
  return (
    <section id="proof" className={`${wrap} ${sectionY}`}>
      <Reveal>
        <Eyebrow>{PROOF.eyebrow}</Eyebrow>
      </Reveal>
      <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-ink/15 bg-surface">
        <div className="grid lg:grid-cols-[1.1fr_1fr]">
          <div className="p-7 md:p-12">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">{PROOF.kicker}</p>
            <h2 className="mt-5 max-w-[20ch] text-3xl font-semibold leading-[1.05] tracking-tighter md:text-[2.6rem]">{PROOF.title}</h2>
            <p className="mt-6 max-w-[58ch] leading-relaxed text-ink/85 md:text-lg">{PROOF.body}</p>
            <p className="mt-6 flex max-w-[58ch] items-start gap-2.5 text-sm leading-relaxed text-muted">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mt-0.5 shrink-0">
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
              {PROOF.confidentiality}
            </p>
          </div>

          <dl className="border-t border-line lg:border-l lg:border-t-0">
            <div className="border-b border-line p-7 md:p-10">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">Capabilities delivered</dt>
              <dd className="mt-5">
                <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {PROOF.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-[15px] leading-snug">
                      <span aria-hidden="true" className="mt-[7px] size-[5px] shrink-0 rounded-full bg-accent" />
                      {c}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="p-7 md:p-10">
              <dt className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">Built with</dt>
              <dd className="mt-5">
                <ul className="flex flex-wrap gap-2">
                  {PROOF.stack.map((s) => (
                    <li key={s} className="rounded-full border border-ink/20 px-3 py-1.5 text-[13px] font-medium text-ink/90">
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-10">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">{PROOF.web.label}</p>
        <ul className="mt-4 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {PROOF.web.items.map((w) => (
            <li key={w.name} className="border-b border-line py-4 sm:pr-6">
              <p className="font-semibold tracking-tight">{w.name}</p>
              <p className="mt-1 text-sm text-muted">{w.what}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* Approved mid-page CTA pattern. */
export function MidCta() {
  return (
    <section aria-label="Discuss your app" className="border-y border-line">
      <div className={`${wrap} flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between`}>
        <p className="max-w-[56ch] text-lg font-semibold leading-snug tracking-tight md:text-xl">
          Have an app in mind, or one that needs rescuing? Describe it in a few sentences.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href="#enquire" data-cursor="hover" className={primaryBtn}>
            Discuss Your App
            <ArrowIcon />
          </a>
          <WhatsAppButton placement="cta" />
        </div>
      </div>
    </section>
  )
}

/* 5. How we work: a horizontal timeline on desktop, vertical on mobile. */
export function Process() {
  return (
    <section id="process" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={PROCESS.eyebrow} title={PROCESS.title} />
      <ol className="relative mt-14 grid gap-0 lg:grid-cols-6 lg:gap-6">
        <span aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px bg-line lg:left-0 lg:right-0 lg:top-[7px] lg:bottom-auto lg:h-px lg:w-auto" />
        {PROCESS.steps.map((s, i) => (
          <li key={s.name} className="relative flex flex-col pb-9 pl-9 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-10">
            <span aria-hidden="true" className="absolute left-0 top-0.5 grid size-[15px] place-items-center rounded-full border border-accent bg-bg lg:top-0">
              <span className="size-[5px] rounded-full bg-accent" />
            </span>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{s.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted lg:min-h-[4.25rem]">{s.body}</p>
            <p className="mt-4 border-t border-line pt-3 text-[13px] leading-snug text-ink/85">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">You get</span>
              <span className="mt-1 block">{s.get}</span>
            </p>
          </li>
        ))}
      </ol>
      <dl className="mt-16 grid gap-6 border-t border-line pt-8 md:grid-cols-3">
        {PROCESS.terms.map((t) => (
          <div key={t.title}>
            <dt className="text-sm font-semibold">{t.title}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted">{t.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function RelatedServices() {
  const related = ['mvp-development', 'full-stack-development', 'ai-agent-development']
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
