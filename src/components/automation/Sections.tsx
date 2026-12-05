import {
  BarChart3,
  BookOpen,
  Bot,
  Check,
  FileText,
  Filter,
  LayoutDashboard,
  MessageSquare,
  Search,
  Workflow,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Reveal } from '@/lib/Reveal'
import {
  CAPABILITIES,
  FIT,
  INDUSTRIES,
  INTEGRATIONS,
  NEXT,
  PROBLEMS,
  PROOF,
  WHY_CUSTOM,
} from '@/data/aiAutomation'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { ArrowIcon, Eyebrow, SectionHead, Tag, primaryBtn, sectionY, wrap } from './ui'

const icons: Record<string, LucideIcon> = {
  Bot,
  Workflow,
  MessageSquare,
  Search,
  BookOpen,
  Filter,
  FileText,
  BarChart3,
  LayoutDashboard,
}

/* 2. Problems: an editorial ledger beside a sticky heading, not a card grid. */
export function Problems() {
  return (
    <section id="problems" className={`${wrap} ${sectionY}`}>
      <div className="lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHead eyebrow={PROBLEMS.eyebrow} title={PROBLEMS.title} intro={PROBLEMS.intro} />
          </div>
        </div>
        <div className="mt-12 lg:col-span-7 lg:mt-0">
          <ol>
            {PROBLEMS.items.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 3) * 60}>
                <div className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-line py-5 md:gap-x-8 md:py-6">
                  <span className="pt-1 font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight md:text-xl">{p.title}</h3>
                    <p className="mt-1.5 max-w-[48ch] text-sm leading-relaxed text-muted md:text-base">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <p className="mt-6 rounded-2xl border border-line bg-accent-soft p-6 text-lg font-medium leading-snug tracking-tight md:p-8 md:text-2xl">
              {PROBLEMS.closing}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* 3. What we build: two large cards, three medium, four compact. */
export function Capabilities() {
  const card = 'rounded-2xl border border-line bg-surface'
  return (
    <section id="build" className="border-t border-line bg-surface/40">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={CAPABILITIES.eyebrow} title={CAPABILITIES.title} intro={CAPABILITIES.intro} />

        <div className="mt-12 grid gap-4 md:mt-16 md:gap-5 lg:grid-cols-12">
          {CAPABILITIES.featured.map((c, i) => {
            const Icon = icons[c.icon]
            return (
              <Reveal key={c.title} delay={i * 80} className="lg:col-span-6">
                <article className={`${card} flex h-full flex-col p-7 md:p-9`}>
                  <span className="grid size-11 place-items-center rounded-full border border-accent/40 bg-accent-soft text-accent">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-7 text-2xl font-semibold tracking-tight md:text-3xl">{c.title}</h3>
                  <p className="mt-3 max-w-[52ch] leading-relaxed text-muted">{c.text}</p>
                  <ul className="mt-6 grid gap-2 border-t border-line pt-6 font-mono text-xs text-muted">
                    {c.use.map((u) => (
                      <li key={u} className="flex gap-3">
                        <span aria-hidden="true" className="text-accent">→</span>
                        {u}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}

          {CAPABILITIES.standard.map((c, i) => {
            const Icon = icons[c.icon]
            return (
              <Reveal key={c.title} delay={i * 80} className="lg:col-span-4">
                <article className={`${card} h-full p-6 md:p-7`}>
                  <Icon size={20} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{c.text}</p>
                </article>
              </Reveal>
            )
          })}

          {CAPABILITIES.compact.map((c, i) => {
            const Icon = icons[c.icon]
            return (
              <Reveal key={c.title} delay={i * 60} className="lg:col-span-3">
                <article className={`${card} h-full p-5 md:p-6`}>
                  <Icon size={18} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold tracking-tight md:text-lg">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* 5. Integrations: a connector map of grouped lines, not tiles. */
export function Integrations() {
  return (
    <section id="integrations" className={`${wrap} ${sectionY}`}>
      <div className="lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHead eyebrow={INTEGRATIONS.eyebrow} title={INTEGRATIONS.title} intro={INTEGRATIONS.intro} />
        </div>
        <div className="mt-12 lg:col-span-8 lg:mt-0">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {INTEGRATIONS.groups.map((g, i) => (
              <Reveal
                as="li"
                key={g.name}
                delay={(i % 2) * 70}
                className={`bg-surface ${i === INTEGRATIONS.groups.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <div className="p-6 md:p-7">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-accent">{g.name}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-sm text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-5 max-w-[64ch] text-sm leading-relaxed text-muted">{INTEGRATIONS.note}</p>
        </div>
      </div>
    </section>
  )
}

/* 6. Industries: an index of rows, with the human checkpoint on each. */
export function Industries() {
  return (
    <section id="industries" className="border-t border-line bg-surface/40">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={INDUSTRIES.eyebrow} title={INDUSTRIES.title} intro={INDUSTRIES.intro} />
        <div className="mt-6">
          <Tag>{INDUSTRIES.note}</Tag>
        </div>

        <div className="mt-12 md:mt-14">
          <div
            aria-hidden="true"
            className="hidden grid-cols-12 gap-8 border-b border-line pb-3 font-mono text-[10px] uppercase tracking-[0.26em] text-muted md:grid"
          >
            <span className="col-span-3">Industry</span>
            <span className="col-span-5">What the system does</span>
            <span className="col-span-4">Where a person decides</span>
          </div>
          <ul>
            {INDUSTRIES.items.map((it) => (
              <Reveal as="li" key={it.name}>
                <div className="group grid gap-2 border-b border-line py-6 transition-colors hover:bg-accent-soft md:grid-cols-12 md:gap-8 md:px-0">
                  <h3 className="text-xl font-semibold tracking-tight md:col-span-3">{it.name}</h3>
                  <p className="text-sm leading-relaxed text-muted md:col-span-5 md:text-base">{it.workflow}</p>
                  <p className="flex gap-3 text-sm leading-relaxed text-ink md:col-span-4 md:text-base">
                    <Check size={16} strokeWidth={2} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                    {it.checkpoint}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* 7. Proof: one large demo with three supporting case studies. Posters only; no
   video loads here. */
export function Proof() {
  const [lead, ...rest] = PROOF.items
  return (
    <section id="proof" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={PROOF.eyebrow} title={PROOF.title} intro={PROOF.intro} />

      <Reveal className="mt-12 md:mt-16">
        <article className="overflow-hidden rounded-2xl border border-line bg-surface lg:grid lg:grid-cols-12">
          <div className="border-b border-line bg-bg lg:col-span-7 lg:border-b-0 lg:border-r">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lead.image}
              alt="The Sales Engineer demo: a conversation on the left and a live activity panel on the right showing each stage and tool call."
              width={lead.width}
              height={lead.height}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <div className="flex flex-col justify-center p-7 lg:col-span-5 md:p-10">
            <Tag>{lead.kind}</Tag>
            <h3 className="mt-5 text-3xl font-semibold tracking-tight">{lead.name}</h3>
            <p className="mt-3 leading-relaxed text-muted">{lead.text}</p>
            <ul className="mt-6 grid gap-2 font-mono text-xs text-muted">
              {lead.shows.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden="true" className="text-accent">→</span>
                  {s}
                </li>
              ))}
            </ul>
            <a
              href={lead.href}
              data-cursor="hover"
              className="mt-8 inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-accent transition-opacity hover:opacity-70"
            >
              {lead.cta}
              <ArrowIcon size={12} />
            </a>
          </div>
        </article>
      </Reveal>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={i * 80}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image}
                alt=""
                width={p.width}
                height={p.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full border-b border-line"
              />
              <div className="flex flex-1 flex-col p-6">
                <Tag>{p.kind}</Tag>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-4 grid gap-1.5 font-mono text-[11px] text-muted">
                  {p.shows.map((s) => (
                    <li key={s} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">→</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <a
                  href={p.href}
                  data-cursor="hover"
                  className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-accent transition-opacity hover:opacity-70"
                >
                  {p.cta}
                  <ArrowIcon size={12} />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 max-w-[70ch] text-sm leading-relaxed text-muted">{PROOF.note}</p>
    </section>
  )
}

/* Mid-page conversion band, after the proof. Compact, with a soft accent glow
   from the top right. The WhatsApp button renders only once a number is set. */
export function MidCta() {
  return (
    <section aria-labelledby="mid-cta-title" className={`${wrap} pb-4 md:pb-8`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-surface p-7 md:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_130%_at_100%_0%,hsl(28_100%_55%/0.14),transparent_62%)]"
          />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow>Your workflow</Eyebrow>
              <h2
                id="mid-cta-title"
                className="mt-4 max-w-[24ch] text-3xl font-semibold leading-[1.05] tracking-tighter md:text-4xl"
              >
                What would you automate if your software could do more?
              </h2>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-muted md:text-lg">
                Tell us about your current workflow. We&apos;ll help you identify what can be
                automated, integrated or built from scratch.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a href="#enquire" data-cursor="hover" className={primaryBtn}>
                Discuss Your Project
                <ArrowIcon />
              </a>
              <WhatsAppButton placement="cta" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/* 8. Why custom: a two-column comparison, stacked on phones. */
export function WhyCustom() {
  return (
    <section id="why-custom" className="border-t border-line bg-surface/40">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={WHY_CUSTOM.eyebrow} title={WHY_CUSTOM.title} intro={WHY_CUSTOM.intro} />

        <Reveal className="mt-12 md:mt-16">
          <div className="overflow-hidden rounded-2xl border border-line">
            <div
              aria-hidden="true"
              className="hidden grid-cols-12 gap-6 border-b border-line bg-surface px-7 py-4 font-mono text-[10px] uppercase tracking-[0.24em] md:grid"
            >
              <span className="col-span-2 text-muted">Topic</span>
              <span className="col-span-5 text-muted">{WHY_CUSTOM.head[0]}</span>
              <span className="col-span-5 text-accent">{WHY_CUSTOM.head[1]}</span>
            </div>
            <ul>
              {WHY_CUSTOM.rows.map(([topic, generic, custom], i) => (
                <li
                  key={topic}
                  className={`grid gap-2 bg-bg px-5 py-5 md:grid-cols-12 md:gap-6 md:px-7 ${i > 0 ? 'border-t border-line' : ''}`}
                >
                  <h3 className="font-semibold tracking-tight md:col-span-2">{topic}</h3>
                  <p className="flex gap-3 text-sm leading-relaxed text-muted md:col-span-5 md:text-base">
                    <X size={16} className="mt-1 shrink-0 text-muted" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Off-the-shelf tools: </span>
                      {generic}
                    </span>
                  </p>
                  <p className="flex gap-3 text-sm leading-relaxed text-ink md:col-span-5 md:text-base">
                    <Check size={16} strokeWidth={2} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      <span className="sr-only">Custom system: </span>
                      {custom}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* 10. Fit and engagement. */
export function Fit() {
  return (
    <section id="fit" className={`${wrap} ${sectionY}`}>
      <SectionHead eyebrow={FIT.eyebrow} title={FIT.title} intro={FIT.intro} />

      <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-2xl border border-accent/40 bg-accent-soft p-7 md:p-9">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.26em] text-accent">A good fit</h3>
            <ul className="mt-6 grid gap-4">
              {FIT.good.map((g) => (
                <li key={g} className="flex gap-3 leading-snug">
                  <Check size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="h-full rounded-2xl border border-line bg-surface p-7 md:p-9">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.26em] text-muted">
              Probably not the right fit
            </h3>
            <ul className="mt-6 grid gap-4 text-muted">
              {FIT.other.map((g) => (
                <li key={g} className="flex gap-3 leading-snug">
                  <span aria-hidden="true" className="mt-0.5 shrink-0 font-mono text-muted">–</span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        {FIT.shapes.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 70} className="bg-surface">
            <div className="p-6 md:p-8">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

/* 11. What happens next: a horizontal timeline, vertical on phones. */
export function NextSteps() {
  return (
    <section id="next" className="border-t border-line bg-surface/40">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={NEXT.eyebrow} title={NEXT.title} />
        <ol className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-4 lg:gap-6">
          {NEXT.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80}>
              <div className="relative border-l border-line pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1 size-[9px] rounded-full bg-accent lg:-top-[5px] lg:left-0"
                />
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
