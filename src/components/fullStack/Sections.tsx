import Link from 'next/link'
import { OUTCOMES, PROCESS, SERVICES, SHAPE, WORK } from '@/data/fullStack/content'
import { BRAND_ASSETS } from '@/data/brandAssets'
import { servicePages } from '@/data/servicePages'
import { BrandMark } from '@/components/BrandMark'
import { Reveal } from '@/lib/Reveal'
import { ArrowIcon, Eyebrow, SectionHead, sectionY, wrap } from '@/components/automation/ui'
import { StudioLoader } from './StudioLoader'

/* Benefits as large statements. */
export function Outcomes() {
  return (
    <section id="benefits" className={`${wrap} ${sectionY}`}>
      <Eyebrow>{OUTCOMES.eyebrow}</Eyebrow>
      <h2 className="mt-5 max-w-[24ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{OUTCOMES.title}</h2>
      <ul className="mt-14">
        {OUTCOMES.items.map((o) => (
          <li key={o.say} className="grid gap-3 border-t border-line py-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16">
            <h3 className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{o.say}</h3>
            <p className="leading-relaxed text-muted">{o.why}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function StudioSection() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="scroll-mt-20 border-y border-line bg-bg">
      <div className={`${wrap} ${sectionY}`}>
        <Eyebrow>Full-Stack Engineering Studio</Eyebrow>
        <h2 id="studio-title" className="mt-5 max-w-[22ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">Send a request. Follow it all the way down.</h2>
        <p className="mt-5 max-w-[62ch] leading-relaxed text-muted md:text-lg">Sign out, repeat an order, forge a payment or remove an index, and see which layer answers. Then ship a release that breaks.</p>
        <div className="mt-10">
          <StudioLoader />
        </div>
        <p className="mt-5 max-w-[80ch] text-sm leading-relaxed text-muted">Everything runs in your browser on made-up data. No server, database or payment provider is contacted, and the timings show relative effect, not measured performance.</p>
      </div>
    </section>
  )
}

/* Services: a sticky layer name beside its ruled entries. */
export function Services() {
  return (
    <section id="services" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={SERVICES.eyebrow} title={SERVICES.title} />
      <div className="mt-12">
        {SERVICES.layers.map((l) => (
          <div key={l.name} className="grid gap-x-12 gap-y-4 border-t border-ink/30 pb-10 pt-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h3 className="text-3xl font-semibold tracking-tight">{l.name}</h3>
              <p className="mt-1 text-sm text-muted">{l.does}</p>
            </div>
            <dl>
              {l.items.map((it) => (
                <div key={it.k} className="grid gap-2 border-b border-line py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
                  <dt className="text-[18px] font-semibold leading-snug tracking-tight">{it.k}</dt>
                  <dd className="leading-relaxed text-muted">{it.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <ul className="grid gap-4 border-t border-ink/30 pt-6 md:grid-cols-2">
        {SERVICES.elsewhere.map((e) => (
          <li key={e.href} className="text-[15px] leading-relaxed text-muted">{e.text} <Link href={e.href} className="font-semibold text-ink underline decoration-accent underline-offset-4">{e.label}</Link></li>
        ))}
      </ul>
    </section>
  )
}

export function Shape() {
  return (
    <section id="architecture" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={SHAPE.eyebrow} title={SHAPE.title} intro={SHAPE.intro} />
        <table className="mt-12 w-full text-left">
          <caption className="sr-only">Three architecture shapes compared</caption>
          <thead className="hidden md:table-header-group">
            <tr className="border-b border-ink/30 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {['Shape', 'Fits', 'You gain', 'You pay'].map((h) => <th key={h} scope="col" className="py-3 pr-6 font-normal">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {SHAPE.options.map((o) => (
              <tr key={o.name} className="block border-b border-line py-4 md:table-row md:py-0">
                <th scope="row" className="block text-xl font-semibold tracking-tight md:table-cell md:py-6 md:pr-6 md:align-top">{o.name}</th>
                {([['Fits', o.when], ['You gain', o.gain], ['You pay', o.cost]] as const).map(([k, v]) => (
                  <td key={k} className="block pt-2 text-[15px] leading-relaxed text-muted md:table-cell md:w-[25%] md:py-6 md:pr-6 md:align-top"><span className="font-mono text-[10px] uppercase tracking-[0.18em] md:hidden">{k}: </span>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="mt-16 text-2xl font-semibold tracking-tight md:text-3xl">{SHAPE.modern.title}</h3>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {SHAPE.modern.steps.map((st) => (
            <li key={st.k}>
              <div role="img" aria-label={`${st.old}% handled by the old system, ${100 - st.old}% by new code`} className="flex h-10 overflow-hidden rounded-lg border border-line bg-bg">
                <span className="bg-ink/25" style={{ width: `${st.old}%` }} />
                <span className="bg-accent" style={{ width: `${100 - st.old}%` }} />
              </div>
              <h4 className="mt-4 font-semibold">{st.k}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted">{st.v}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 flex gap-5 text-[12px] text-muted"><span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-ink/25" />Old system</span><span className="flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-accent" />New code</span></p>
      </div>
    </section>
  )
}

/* Technology as a project manifest. Logos only from the approved registry. */
type Part = [name: string, brand?: string]
const MANIFEST: { key: string; parts: Part[] }[] = [
  { key: 'interface', parts: [['React'], ['Next.js'], ['TypeScript', 'typescript'], ['Figma', 'figma']] },
  { key: 'server', parts: [['Node.js'], ['Python', 'python'], ['REST'], ['WebSocket']] },
  { key: 'data', parts: [['PostgreSQL'], ['Supabase', 'supabase'], ['Redis']] },
  { key: 'platform', parts: [['AWS'], ['Vercel', 'vercel'], ['Docker']] },
  { key: 'delivery', parts: [['GitHub'], ['GitHub Actions']] },
  { key: 'services', parts: [['Stripe'], ['Razorpay'], ['OpenAI', 'openai'], ['Mapbox', 'mapbox']] },
]
const SCALE: Record<string, string> = { openai: 'scale-[1.9]', figma: 'scale-[2.05]' }

export function Stack() {
  const notices = [...new Set(MANIFEST.flatMap((r) => r.parts).map((p) => (p[1] ? BRAND_ASSETS[p[1]]?.attribution : undefined)).filter((n): n is string => Boolean(n))), 'Redis is a registered trademark of Redis Ltd. Any rights therein are reserved to Redis Ltd.']
  return (
    <section id="technology" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow="Technology" title="The manifest we usually start from." intro="Swapped where your team, hosting or existing code calls for something else." />
      <div className="mt-10 overflow-hidden rounded-2xl border border-line">
        <p className="border-b border-line bg-raised/60 px-5 py-3 font-mono text-[11px] text-muted">stack.config</p>
        <dl>
          {MANIFEST.map((r, n) => (
            <div key={r.key} className="grid gap-3 border-b border-line px-5 py-5 last:border-b-0 md:grid-cols-[3rem_9rem_minmax(0,1fr)] md:items-center">
              <span aria-hidden="true" className="hidden font-mono text-[12px] text-muted md:block">{n + 1}</span>
              <dt className="font-mono text-[14px] text-accent">{r.key}:</dt>
              <dd>
                <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                  {r.parts.map(([name, brand]) => brand && BRAND_ASSETS[brand]?.lockup ? (
                    /* Full lockup: logo only, 30 px high, with its clear space. */
                    <li key={name} data-tech={name} data-brand={brand} className="p-[30px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/brands/${BRAND_ASSETS[brand].file}`} alt={name} width={BRAND_ASSETS[brand].width} height={BRAND_ASSETS[brand].height} loading="lazy" decoding="async" className="block h-[30px] w-auto" />
                    </li>
                  ) : (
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
      <p className="mt-6 max-w-[100ch] text-[12px] leading-relaxed text-muted">Logos are shown unmodified from each owner’s official assets; other names are set as text. No partnership or endorsement is implied. {notices.join(' ')}</p>
    </section>
  )
}

/* Process drawn as a commit history. */
export function Process() {
  return (
    <section id="process" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY} grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead eyebrow={PROCESS.eyebrow} title={PROCESS.title} />
        </div>
        <ol>
          {PROCESS.commits.map((c, n) => (
            <li key={c.ref} className="relative pb-9 pl-9 last:pb-0">
              {n < PROCESS.commits.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-5 w-px bg-accent/50" />}
              <span aria-hidden="true" className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-accent bg-surface" />
              <p aria-hidden="true" className="font-mono text-[11px] text-muted">{c.ref}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">{c.name}</h3>
              <p className="mt-2 max-w-[58ch] leading-relaxed text-muted">{c.v}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Work() {
  return (
    <section id="work" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <SectionHead eyebrow={WORK.eyebrow} title={WORK.title} intro={WORK.intro} />
      <ul className="mt-12 border-t border-line">
        {WORK.items.map((p) => (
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
    </section>
  )
}

export function Related() {
  const related = ['custom-software-development', 'ai-saas-development', 'mobile-app-development'].map((sl) => servicePages.find((s) => s.slug === sl)).filter((r): r is NonNullable<typeof r> => Boolean(r))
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
