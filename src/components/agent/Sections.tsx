import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import {
  ARCHITECTURE,
  CLASSES,
  FIT,
  LIFECYCLE,
  PLATFORM,
  PORTFOLIO,
  PRICE_LINE,
  RELIABILITY,
  SPECTRUM,
  WHY_CUSTOM,
} from '@/data/agentDev/content'
import { STACK, type StackItem } from '@/data/agentDev/stack'
import { BASIS_LABEL, BASIS_LEGEND, type Basis } from '@/data/integrationsEcosystem'
import { servicePages } from '@/data/servicePages'
import { BrandMark } from '@/components/BrandMark'
import { Reveal } from '@/lib/Reveal'
import { ArrowIcon, Eyebrow, SectionHead, Tag, primaryBtn, sectionY, wrap } from '@/components/automation/ui'
import { WhatsAppButton } from '@/components/WhatsAppButton'

const mono = 'font-mono text-[10px] uppercase tracking-[0.2em]'

/* 2. Autonomy spectrum */
export function Spectrum() {
  return (
    <section id="spectrum" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={SPECTRUM.eyebrow} title={SPECTRUM.title} intro={SPECTRUM.intro} />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-5">
        {SPECTRUM.levels.map((l, i) => (
          <li key={l.name} className="flex flex-col bg-surface p-5 md:p-6">
            <div className="flex items-center justify-between">
              <span className={`${mono} text-accent`}>L{i}</span>
              <span className="flex gap-1" aria-hidden="true">
                {SPECTRUM.levels.map((_, k) => (
                  <span key={k} className={`h-1.5 w-3 rounded-sm ${k <= i ? 'bg-accent' : 'bg-line'}`} />
                ))}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold tracking-tight">{l.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{l.note}</p>
            <dl className="mt-auto space-y-2 pt-5 text-xs">
              <div>
                <dt className={`${mono} text-muted`}>Decides</dt>
                <dd className="mt-0.5 text-ink/85">{l.decides}</dd>
              </div>
              <div>
                <dt className={`${mono} text-muted`}>Controlled by</dt>
                <dd className="mt-0.5 text-ink/85">{l.control}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* 3. Capabilities: nine classes, then the platform tier. */
export function Capabilities() {
  return (
    <section id="capabilities" className="border-t border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={CLASSES.eyebrow} title={CLASSES.title} intro={CLASSES.intro} />

        <div className="mt-12 overflow-hidden rounded-xl border border-line bg-bg">
          <div className={`hidden grid-cols-12 gap-6 border-b border-line px-6 py-3 ${mono} text-muted md:grid`}>
            <span className="col-span-3">{CLASSES.columns[0]}</span>
            <span className="col-span-4">{CLASSES.columns[1]}</span>
            <span className="col-span-3">{CLASSES.columns[2]}</span>
            <span className="col-span-2">{CLASSES.columns[3]}</span>
          </div>
          <ul>
            {CLASSES.rows.map((r, i) => (
              <li key={r.name} className={`grid gap-1.5 px-5 py-5 md:grid-cols-12 md:gap-6 md:px-6 md:py-4 ${i > 0 ? 'border-t border-line' : ''}`}>
                <h3 className="text-base font-semibold tracking-tight md:col-span-3">
                  <span className="mr-2 font-mono text-[10px] text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {r.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted md:col-span-4">{r.purpose}</p>
                <p className="text-sm text-ink/80 md:col-span-3">
                  <span className={`${mono} mr-2 text-muted md:hidden`}>Tools</span>
                  {r.tools}
                </p>
                <p className="text-sm text-ink/80 md:col-span-2">
                  <span className={`${mono} mr-2 text-muted md:hidden`}>Supervision</span>
                  {r.supervision}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div id="platforms" className="mt-20">
          <Reveal>
            <Eyebrow>{PLATFORM.eyebrow}</Eyebrow>
            <h2 className="mt-5 max-w-[26ch] text-3xl font-semibold leading-[1.05] tracking-tighter md:text-4xl">
              {PLATFORM.title}
            </h2>
            <p className="mt-5 max-w-[60ch] leading-relaxed text-muted md:text-lg">{PLATFORM.intro}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLATFORM.items.map((it) => (
              <li key={it.name} className="rounded-xl border border-line bg-bg p-5">
                <h3 className="text-base font-semibold leading-snug tracking-tight">{it.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* 5. Reference architecture */
export function Blueprint() {
  return (
    <section id="architecture" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={ARCHITECTURE.eyebrow} title={ARCHITECTURE.title} intro={ARCHITECTURE.intro} />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {ARCHITECTURE.parts.map((p, i) => (
          <li key={p.name} className="bg-surface p-6">
            <p className={`${mono} text-accent`}>{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">{p.name}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className={`${mono} text-muted`}>We decide</dt>
                <dd className="mt-1 leading-relaxed text-ink/85">{p.decide}</dd>
              </div>
              <div>
                <dt className={`${mono} text-muted`}>It can go wrong</dt>
                <dd className="mt-1 leading-relaxed text-muted">{p.fails}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* 6. Production reliability */
export function Reliability() {
  return (
    <section id="reliability" className="border-t border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={RELIABILITY.eyebrow} title={RELIABILITY.title} intro={RELIABILITY.intro} />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {RELIABILITY.controls.map((c, i) => (
            <li key={c.name} className="flex gap-4 rounded-xl border border-line bg-bg p-5">
              <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md border border-accent/40 bg-accent-soft font-mono text-[11px] text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-base font-semibold tracking-tight">{c.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 7. Technology map */
const badge: Record<Basis, string> = {
  portfolio: 'border-accent bg-accent text-bg',
  infrastructure: 'border-accent/70 text-accent',
  potential: 'border-ink/25 text-ink/70',
}
const tile: Record<Basis, string> = {
  portfolio: 'border-accent/60 bg-accent-soft',
  infrastructure: 'border-accent/35 bg-bg',
  potential: 'border-ink/15 bg-bg',
}
const Badge = ({ basis }: { basis: Basis }) => (
  <span className={`inline-flex w-fit items-center rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${badge[basis]}`}>
    {BASIS_LABEL[basis]}
  </span>
)
const Tile = ({ it }: { it: StackItem }) =>
  it.kind ? (
    <li className={`flex min-h-[6.5rem] flex-col justify-between gap-2 rounded-lg border p-3 ${tile[it.basis]}`}>
      <div>
        <p className="font-mono text-[9px] uppercase leading-snug tracking-[0.12em] text-ink/60">{it.kind}</p>
        <div className="mt-2 flex h-6 items-center">
          {it.brand ? <BrandMark brand={it.brand} height={18} /> : <p className="text-sm font-semibold leading-tight tracking-tight">{it.name}</p>}
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-ink/80">
          {it.brand ? <span className="font-semibold text-ink">{it.name}</span> : null}
          {it.brand && it.what ? ' · ' : ''}
          {it.what}
        </p>
      </div>
      <Badge basis={it.basis} />
    </li>
  ) : (
    <li className={`flex min-h-[4.5rem] flex-col justify-between gap-2 rounded-lg border p-3 ${tile[it.basis]}`}>
      <div>
        <p className="text-sm font-semibold leading-tight tracking-tight">{it.name}</p>
        {it.what && <p className="mt-0.5 text-[11px] leading-snug text-ink/70">{it.what}</p>}
      </div>
      <Badge basis={it.basis} />
    </li>
  )

export function StackMap() {
  return (
    <section id="stack" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={STACK.eyebrow} title={STACK.title} intro={STACK.intro} />
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
        {BASIS_LEGEND.map((l) => (
          <p key={l.basis} className="flex max-w-[34ch] items-start gap-2 text-xs leading-snug text-muted">
            <span className="mt-px shrink-0">
              <Badge basis={l.basis} />
            </span>
            {l.text}
          </p>
        ))}
      </div>
      <div className="mt-8 grid gap-3">
        {STACK.layers.map((layer) => (
          <div key={layer.id} className="grid gap-4 rounded-xl border border-line bg-surface p-4 md:grid-cols-12 md:p-5">
            <div className="md:col-span-3">
              <h3 className="text-base font-semibold tracking-tight">{layer.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">{layer.note}</p>
            </div>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:col-span-9 lg:grid-cols-4">
              {layer.items.map((it) => (
                <Tile key={it.name} it={it} />
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-[72ch] text-sm leading-relaxed text-muted">{STACK.legend}</p>
    </section>
  )
}

/* 8. Why custom */
export function WhyCustom() {
  return (
    <section id="why-custom" className="border-t border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={WHY_CUSTOM.eyebrow} title={WHY_CUSTOM.title} intro={WHY_CUSTOM.intro} />
        <div className="mt-12 overflow-x-auto rounded-xl border border-line bg-bg">
          <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
            <caption className="sr-only">Generic chatbot, automation subscription and custom-built agent compared</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-5 py-3"><span className="sr-only">Aspect</span></th>
                {WHY_CUSTOM.head.map((h, i) => (
                  <th key={h} scope="col" className={`px-5 py-3 ${mono} ${i === 2 ? 'text-accent' : 'text-muted'}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {WHY_CUSTOM.rows.map((r) => (
                <tr key={r[0]} className="border-t border-line align-top">
                  <th scope="row" className="px-5 py-4 text-sm font-semibold">{r[0]}</th>
                  <td className="px-5 py-4 text-muted">{r[1]}</td>
                  <td className="px-5 py-4 text-muted">{r[2]}</td>
                  <td className="bg-accent-soft px-5 py-4 text-ink/90">{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm text-muted">{WHY_CUSTOM.note}</p>
      </div>
    </section>
  )
}

/* 9. Lifecycle */
export function Lifecycle() {
  return (
    <section id="lifecycle" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={LIFECYCLE.eyebrow} title={LIFECYCLE.title} intro={LIFECYCLE.intro} />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {LIFECYCLE.stages.map((s, i) => (
          <li key={s.title} className="bg-surface p-5">
            <p className={`${mono} text-accent`}>Stage {String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 text-base font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.line}</p>
            <p className="mt-3 flex items-center gap-2 text-xs text-ink/80">
              <Check size={13} strokeWidth={2.2} className="text-accent" aria-hidden="true" />
              {s.artefact}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-5 max-w-[72ch] text-sm leading-relaxed text-muted">{LIFECYCLE.note}</p>
    </section>
  )
}

/* 10. Portfolio */
export function Portfolio() {
  return (
    <section id="proof" className="border-t border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={PORTFOLIO.eyebrow} title={PORTFOLIO.title} intro={PORTFOLIO.intro} />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {PORTFOLIO.items.map((p) => (
            <li key={p.slug} className="flex flex-col overflow-hidden rounded-xl border border-line bg-bg">
              <div className="relative aspect-[2/1] overflow-hidden bg-surface">
                <Image src={p.image} alt={`${p.name} interface`} width={p.width} height={p.height} sizes="(max-width: 768px) 100vw, 50vw" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3">
                  <Tag strong>{p.kind}</Tag>
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Capabilities ${p.name} shows`}>
                  {p.shows.map((s) => (
                    <li key={s} className="rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs text-ink/90">
                      {s}
                    </li>
                  ))}
                </ul>
                <a href={p.href} className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-accent underline-offset-4 hover:underline">
                  {p.cta}
                  <ArrowIcon />
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{PORTFOLIO.note}</p>
      </div>
    </section>
  )
}

/* Compact mid-page call to action */
export function MidCta() {
  return (
    <section aria-label="Discuss your agent" className="border-y border-line">
      <div className={`${wrap} flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between`}>
        <p className="max-w-[56ch] text-lg font-semibold leading-snug tracking-tight md:text-xl">
          Have an agent, or an agent platform, in mind? Describe it in a few sentences.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href="#enquire" data-cursor="hover" className={primaryBtn}>
            Discuss Your Agent
            <ArrowIcon />
          </a>
          <WhatsAppButton placement="cta" />
        </div>
      </div>
    </section>
  )
}

/* 11. Engagement and fit */
export function Fit() {
  return (
    <section id="fit" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={FIT.eyebrow} title={FIT.title} />
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {FIT.shapes.map((s) => (
          <li key={s.title} className="rounded-xl border border-line bg-surface p-6">
            <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-accent/40 bg-accent-soft p-6">
          <h3 className={`${mono} text-accent`}>A good fit when</h3>
          <ul className="mt-4 space-y-2.5">
            {FIT.good.map((g) => (
              <li key={g} className="flex gap-3 text-sm text-ink/90">
                <Check size={15} strokeWidth={2.2} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-line bg-surface p-6">
          <h3 className={`${mono} text-muted`}>Probably not the right fit</h3>
          <ul className="mt-4 space-y-2.5">
            {FIT.other.map((g) => (
              <li key={g} className="text-sm text-muted">{g}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-6 max-w-[72ch] text-sm leading-relaxed text-ink/85">{PRICE_LINE}</p>
    </section>
  )
}

/* 14. Related services */
export function RelatedServices() {
  const related = ['ai-development', 'ai-saas-development', 'mvp-development']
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
