import Link from 'next/link'
import { PORTFOLIO, type Project } from '@/data/aiDev/ecosystem'
import { BASIS_LABEL } from '@/data/aiDev/content'
import { ArrowIcon, SectionHead, sectionY, wrap } from '@/components/automation/ui'

/* Portfolio evidence: one lead project and six rows, all from public posters. */
const Label = ({ p }: { p: Project }) => (
  <span className={`inline-flex w-fit items-center whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${p.basis === 'portfolio' ? 'border-accent bg-accent text-bg' : 'border-accent/70 text-accent'}`}>
    {BASIS_LABEL[p.basis]}
  </span>
)

const Poster = ({ src, className }: { src: string; className: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" loading="lazy" decoding="async" width={1280} height={720} className={`object-cover ${className}`} />
)

export function Portfolio() {
  const lead = PORTFOLIO.lead
  return (
    <section id="work" className="scroll-mt-20 border-y border-line bg-surface">
      <div className={`${wrap} ${sectionY}`}>
        <SectionHead eyebrow={PORTFOLIO.eyebrow} title={PORTFOLIO.title} intro={PORTFOLIO.intro} />

        <article data-project={lead.name} className="mt-12 grid overflow-hidden rounded-2xl border border-line bg-bg lg:grid-cols-[1.5fr_1fr]">
          <Poster src={lead.poster} className="aspect-video h-full w-full" />
          <div className="flex flex-col justify-center gap-4 p-6 md:p-9">
            <Label p={lead} />
            <h3 className="text-3xl font-semibold tracking-tight">{lead.name}</h3>
            <p className="leading-relaxed text-muted">{lead.shows}</p>
            <p className="border-t border-line pt-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink/80">{lead.relates} · {lead.year}</p>
          </div>
        </article>

        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO.items.map((p) => (
            <li key={p.name} data-project={p.name} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-bg">
              <Poster src={p.poster} className="aspect-video w-full border-b border-line" />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                  <Label p={p} />
                </div>
                <p className="flex-1 text-sm leading-relaxed text-muted">{p.shows}</p>
                <p className="border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/80">{p.relates} · {p.year}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/#work" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:text-accent hover:underline">
          See the full work page
          <ArrowIcon size={14} />
        </Link>
      </div>
    </section>
  )
}
