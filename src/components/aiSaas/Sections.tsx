import Link from 'next/link'
import { Reveal } from '@/lib/Reveal'
import { BENEFITS, BUILD, DELIVERY, PROVES, TENANCY, WORK } from '@/data/aiSaas/content'
import { BRAND_ASSETS } from '@/data/brandAssets'
import { servicePages } from '@/data/servicePages'
import { BrandMark } from '@/components/BrandMark'
import { ArrowIcon, Eyebrow, SectionHead, sectionY, wrap } from '@/components/automation/ui'
import { StudioLoader } from './StudioLoader'
import { TenancyExplorer } from './Tenancy'

/* Benefits: a ledger, headline on the left, numbered rows on the right. */
export function Benefits() {
  return (
    <section id="benefits" className={`${wrap} ${sectionY}`}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow={BENEFITS.eyebrow} title={BENEFITS.title} />
        </div>
        <ol className="border-t border-line">
          {BENEFITS.items.map((b, i) => (
            <li key={b.k} className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[3rem_minmax(0,1fr)]">
              <span className="font-mono text-[12px] text-accent">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{b.k}</h3>
                <p className="mt-2 max-w-[58ch] leading-relaxed text-muted">{b.v}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function StudioSection() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="scroll-mt-20 border-y border-line bg-bg">
      <div className={`${wrap} ${sectionY}`}>
        <Reveal>
          <Eyebrow>SaaS Product Studio</Eyebrow>
          <h2 id="studio-title" className="mt-5 max-w-[22ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">Run the product. Then try to break its rules.</h2>
          <p className="mt-5 max-w-[62ch] leading-relaxed text-muted md:text-lg">Switch customer, change role, upgrade a plan, spend AI credits. Each action shows the checks it passed or where it was refused.</p>
        </Reveal>
        <div className="mt-10">
          <StudioLoader />
        </div>
        <p className="mt-5 max-w-[80ch] text-sm leading-relaxed text-muted">{PROVES}</p>
      </div>
    </section>
  )
}

/* What we build: three columns of a ruled specification. */
export function BuildSpec() {
  return (
    <section id="build" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={BUILD.eyebrow} title={BUILD.title} intro={BUILD.intro} />
      <div className="mt-14 grid gap-x-14 gap-y-12 lg:grid-cols-3">
        {BUILD.columns.map((c) => (
          <Reveal key={c.name}>
            <h3 className="border-b border-ink/40 pb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">{c.name}</h3>
            <dl>
              {c.items.map((it) => (
                <div key={it.k} className="border-b border-line py-5">
                  <dt className="text-[19px] font-semibold leading-snug tracking-tight">{it.k}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-muted">{it.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Architecture() {
  return (
    <section id="architecture" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={TENANCY.eyebrow} title={TENANCY.title} intro={TENANCY.intro} />
        <TenancyExplorer />
        <h3 className="mt-16 font-mono text-[11px] uppercase tracking-[0.24em] text-muted">{TENANCY.path.title}</h3>
        <ol className="mt-5 grid gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {TENANCY.path.steps.map((s, i) => (
            <li key={s.k} className="relative border-t border-accent/50 pr-4 pt-4">
              <span aria-hidden="true" className="absolute -top-[5px] left-0 size-2.5 rounded-full bg-accent" />
              <p className="text-[16px] font-semibold tracking-tight"><span className="sr-only">Step {i + 1}: </span>{s.k}</p>
              <p className="mt-1 text-[13px] leading-snug text-muted">{s.v}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* MVP to scale: a rising roadmap; each stage sits one step higher than the last. */
const RISE = ['lg:mt-32', 'lg:mt-24', 'lg:mt-16', 'lg:mt-8', 'lg:mt-0']
export function Delivery() {
  return (
    <section id="process" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={DELIVERY.eyebrow} title={DELIVERY.title} />
      <ol className="mt-14 grid gap-8 lg:grid-cols-5 lg:items-start lg:gap-5">
        {DELIVERY.stages.map((s, i) => (
          <li key={s.name} className={`border-t-2 pt-5 ${i === 2 ? 'border-accent' : 'border-ink/20'} ${RISE[i]}`}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">{s.time}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">{s.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{s.work}</p>
            <p className="mt-4 border-t border-line pt-3 text-[13px] leading-snug">{s.out}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* Technology as a bill of materials. Logos only from the approved registry. */
type Basis = 'portfolio' | 'infrastructure' | 'potential'
type Part = [name: string, basis: Basis, brand?: string]
const STACK: { layer: string; does: string; parts: Part[] }[] = [
  { layer: 'Interface', does: 'Product, dashboards and admin', parts: [['React', 'portfolio'], ['Next.js', 'portfolio'], ['TypeScript', 'infrastructure'], ['Figma', 'potential', 'figma']] },
  { layer: 'Application', does: 'API, jobs and real-time events', parts: [['Node.js', 'portfolio'], ['Python', 'portfolio', 'python'], ['WebSocket', 'portfolio'], ['Docker', 'potential']] },
  { layer: 'Data', does: 'Records, sign-in and caching', parts: [['PostgreSQL', 'portfolio'], ['Supabase', 'portfolio', 'supabase'], ['Redis', 'potential']] },
  { layer: 'AI', does: 'Models behind one interface', parts: [['OpenAI', 'portfolio', 'openai'], ['Anthropic', 'portfolio'], ['Google Gemini', 'portfolio'], ['Hugging Face', 'potential', 'huggingface']] },
  { layer: 'Money and delivery', does: 'Billing, hosting and release', parts: [['Stripe', 'potential'], ['Razorpay', 'potential'], ['Vercel', 'infrastructure', 'vercel'], ['AWS', 'infrastructure']] },
]
const BASIS_TEXT: Record<Basis, string> = { portfolio: 'In our public work', infrastructure: 'Runs our own builds', potential: 'An option we propose' }
const SCALE: Record<string, string> = { openai: 'scale-[1.9]', figma: 'scale-[2.05]' }
const Dot = ({ b }: { b: Basis }) => <span aria-hidden="true" className={`inline-block size-2 shrink-0 rounded-full ${b === 'portfolio' ? 'bg-accent' : b === 'infrastructure' ? 'bg-ink/80' : 'border border-ink/60'}`} />

export function Stack() {
  const notices = [...new Set(STACK.flatMap((r) => r.parts).map((p) => (p[2] ? BRAND_ASSETS[p[2]]?.attribution : undefined)).filter((n): n is string => Boolean(n))), 'Redis is a registered trademark of Redis Ltd. Any rights therein are reserved to Redis Ltd.']
  return (
    <section id="technology" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow="Technology" title="A stack chosen to be maintained." intro="Picked per product. The dot beside each name says how we know it." />
        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[12.5px] text-muted">
          {(Object.keys(BASIS_TEXT) as Basis[]).map((b) => <li key={b} className="flex items-center gap-2"><Dot b={b} />{BASIS_TEXT[b]}</li>)}
        </ul>
        <dl className="mt-8 border-t border-line">
          {STACK.map((r) => (
            <div key={r.layer} className="grid gap-4 border-b border-line py-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:items-center">
              <dt>
                <span className="block text-lg font-semibold tracking-tight">{r.layer}</span>
                <span className="text-[13px] text-muted">{r.does}</span>
              </dt>
              <dd>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
                  {r.parts.map(([name, basis, brand]) => (
                    <li key={name} data-tech={name} data-basis={basis} data-brand={brand} className="flex min-h-9 items-center gap-3">
                      {brand ? (
                        <span className="grid size-8 shrink-0 place-items-center"><BrandMark brand={brand} size={28} className={`h-7 w-7 ${SCALE[brand] ?? ''}`} />{brand === 'python' && <span className="sr-only">™</span>}</span>
                      ) : (
                        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center"><span className="h-px w-4 bg-ink/30" /></span>
                      )}
                      <span className="text-[15.5px] font-medium tracking-tight">{name}{brand === 'python' ? '®' : ''}</span>
                      <Dot b={basis} />
                      <span className="sr-only">, {BASIS_TEXT[basis]}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[90ch] text-[12px] leading-relaxed text-muted">Logos are shown unmodified from each owner’s official assets; no partnership or endorsement is implied. {notices.join(' ')}</p>
      </div>
    </section>
  )
}

/* Work: full-width editorial rows, image and text alternating. */
export function Work() {
  return (
    <section id="work" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={WORK.eyebrow} title={WORK.title} intro={WORK.intro} />
      <div className="mt-14 grid gap-16 md:gap-24">
        {WORK.items.map((p, i) => (
          <Reveal key={p.name}>
            <article data-project={p.name} className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.poster} alt={`${p.name} interface`} loading="lazy" decoding="async" width={1280} height={720} className={`aspect-video w-full rounded-xl border border-line object-cover lg:col-span-8 ${i % 2 ? 'lg:order-2' : ''}`} />
              <div className="lg:col-span-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">{p.kind} · {p.year}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.shows}</p>
                <p className="mt-4 border-l-2 border-accent pl-4 text-[15px] leading-relaxed">{p.relevant}</p>
                <p className="mt-4 font-mono text-[11px] text-muted">{p.tech}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Related() {
  const related = ['mvp-development', 'ai-development', 'ai-agent-development'].map((sl) => servicePages.find((s) => s.slug === sl)).filter((r): r is NonNullable<typeof r> => Boolean(r))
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
