import { HERO, PAGE } from '@/data/mvp/content'
import { ArrowIcon, primaryBtn, wrap } from '@/components/automation/ui'
import { WhatsAppButton } from '@/components/WhatsAppButton'

/*
  Hero: one made-up product drawn at five stages, from a sentence to a live
  screen. The same idea gets more solid at each step: dashed outlines while it
  is still a question, solid ones once it exists. Server rendered, no script.
*/
const STAGES = ['Idea', 'Validate', 'Prototype', 'Build', 'Launch'] as const

const Art = ({ n }: { n: number }) => {
  if (n === 0)
    return (
      <div className="rounded-lg border border-dashed border-ink/30 bg-bg p-3">
        <p className="text-[12.5px] leading-snug">Freelance tutors chase late payments.</p>
      </div>
    )
  if (n === 1)
    return (
      <ul className="rounded-lg border border-dashed border-ink/30 bg-bg p-3 text-[11.5px] leading-[1.9]">
        {[['Who has this problem?', '✓'], ['Do they pay to fix it?', '✓'], ['What do they use now?', '?']].map(([q, a]) => (
          <li key={q} className="flex justify-between gap-2"><span>{q}</span><span className={a === '✓' ? 'text-accent' : 'text-muted'}>{a}</span></li>
        ))}
      </ul>
    )
  if (n === 2)
    return (
      <div className="rounded-lg border border-dashed border-ink/40 bg-bg p-3">
        <div className="h-2 w-1/2 rounded-sm bg-ink/20" />
        <div className="mt-2.5 space-y-1.5">{[0, 1, 2].map((i) => <div key={i} className="h-3 rounded-sm bg-ink/10" />)}</div>
        <div className="mt-2.5 h-5 w-16 rounded border border-dashed border-ink/40" />
      </div>
    )
  if (n === 3)
    return (
      <div className="rounded-lg border border-line bg-raised p-3">
        <p className="text-[12px] font-semibold">Invoices</p>
        <ul className="mt-2 text-[11px]">
          {[['Maths, term 2', 'Paid'], ['Piano, term 2', 'Due']].map(([x, st]) => (
            <li key={x} className="flex justify-between border-t border-line py-1"><span>{x}</span><span className={st === 'Due' ? 'text-accent' : 'text-muted'}>{st}</span></li>
          ))}
        </ul>
        <span className="mt-2 inline-block rounded bg-accent px-2.5 py-1 text-[10.5px] font-semibold text-bg">Send reminder</span>
      </div>
    )
  return (
    <div className="rounded-lg border border-accent/70 bg-raised p-3">
      <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent"><span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />Live</p>
      <ul className="mt-2 space-y-1.5 text-[11px] text-muted">
        <li>“Add card payments.”</li>
        <li>“Export to PDF.”</li>
      </ul>
    </div>
  )
}

export function MvpHero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 size-[640px] rounded-full bg-[radial-gradient(circle,hsl(28_100%_55%/0.12),transparent_65%)]" />
      <div className={`relative ${wrap} pb-16 pt-28 md:pb-24 md:pt-36`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
          <h1 className="font-semibold">
            <span className="block font-mono text-[11px] uppercase tracking-[0.28em] text-accent">{PAGE.h1}</span>
            <span className="sr-only">: </span>
            <span className="mt-5 block text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.95] tracking-[-0.05em]">
              {HERO.headline[0]} <span className="text-accent">{HERO.headline[1]}</span>
            </span>
          </h1>
          <div>
            <p className="max-w-[48ch] leading-relaxed text-muted md:text-lg">{HERO.sub}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#enquire" data-cursor="hover" className={primaryBtn}>
                {HERO.primary}
                <ArrowIcon />
              </a>
              <a href="#studio" data-cursor="hover" className="rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-ink hover:border-ink/40 md:px-7 md:py-4">{HERO.secondary}</a>
              <WhatsAppButton placement="hero" />
            </div>
          </div>
        </div>

        <figure className="mt-14 min-w-0">
          <div role="img" aria-label="One example product at five stages: a one-sentence idea, three validation questions, a dashed wireframe prototype, a built invoices screen and a live product with feedback from first users.">
            <ol aria-hidden="true" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {STAGES.map((st, n) => (
                <li key={st} className="bg-surface p-4 md:p-5">
                  <div className="flex items-baseline justify-between">
                    <p className="text-[17px] font-semibold tracking-tight">{st}</p>
                    <p className="font-mono text-[10px] text-muted">0{n + 1}</p>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-1 flex-1 rounded-full ${i <= n ? 'bg-accent' : 'bg-ink/10'}`} />)}
                  </div>
                  <div className="mt-4"><Art n={n} /></div>
                </li>
              ))}
            </ol>
          </div>
          <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">An example product from idea to launch · illustration · outlines go from dashed to solid</figcaption>
        </figure>
      </div>
    </section>
  )
}
