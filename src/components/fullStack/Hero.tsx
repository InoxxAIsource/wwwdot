import { HERO, PAGE } from '@/data/fullStack/content'
import { ArrowIcon, primaryBtn, wrap } from '@/components/automation/ui'
import { WhatsAppButton } from '@/components/WhatsAppButton'

/*
  Hero: one request drawn as a trace across four layers, each shown as the
  thing an engineer actually looks at there: a button, a route handler, a
  table and a deployment. Server rendered, no script, no animation.
*/
const LAYERS = [
  { name: 'Frontend', where: 'Browser', start: 0, width: 16 },
  { name: 'Backend', where: 'API route', start: 16, width: 42 },
  { name: 'Data', where: 'PostgreSQL + cache', start: 58, width: 28 },
  { name: 'Cloud', where: 'Edge and delivery', start: 86, width: 14 },
]

const Art = ({ n }: { n: number }) => {
  if (n === 0)
    return (
      <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-bg px-3 py-2.5">
        <span className="text-[12px]">Standing desk · 1</span>
        <span className="rounded-md bg-accent px-3 py-1.5 text-[11px] font-semibold text-bg">Place order</span>
      </div>
    )
  if (n === 1)
    return (
      <pre className="overflow-hidden rounded-lg border border-line bg-bg px-3 py-2.5 font-mono text-[10.5px] leading-[1.7] text-muted">
        <span className="text-accent">export async function</span> <span className="text-ink">POST</span>(req) {'{\n'}
        {'  '}const user = await requireUser(req){'\n'}
        {'  '}const order = OrderSchema.parse(await req.json()){'\n'}
        {'  '}return Response.json(await create(user, order), {'{ status: 201 }'}){'\n'}
        {'}'}
      </pre>
    )
  if (n === 2)
    return (
      <div className="rounded-lg border border-line bg-bg px-3 py-2 font-mono text-[10.5px]">
        {[['1042', 'paid'], ['1043', 'pending'], ['1044', 'pending']].map(([id, st], i) => (
          <p key={id} className={`flex justify-between py-0.5 ${i === 2 ? 'text-accent' : 'text-muted'}`}><span>order {id}</span><span>{st}</span></p>
        ))}
      </div>
    )
  return (
    <div className="flex items-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-3 font-mono text-[10px]">
      {['build', 'test', 'deploy'].map((x) => <span key={x} className="rounded border border-line px-2 py-1 text-muted">✓ {x}</span>)}
      <span className="ml-auto text-accent">live</span>
    </div>
  )
}

export function FullStackHero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 size-[620px] rounded-full bg-[radial-gradient(circle,hsl(28_100%_55%/0.12),transparent_65%)]" />
      <div className={`relative ${wrap} grid gap-12 pb-16 pt-28 md:pb-24 md:pt-36 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center`}>
        <div>
          <h1 className="font-semibold">
            <span className="block font-mono text-[11px] uppercase tracking-[0.28em] text-accent">{PAGE.h1}</span>
            <span className="sr-only">: </span>
            <span className="mt-5 block text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.05em]">
              {HERO.headline[0]} <span className="text-accent">{HERO.headline[1]}</span>
            </span>
          </h1>
          <p className="mt-6 max-w-[52ch] leading-relaxed text-muted md:text-lg">{HERO.sub}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#enquire" data-cursor="hover" className={primaryBtn}>
              {HERO.primary}
              <ArrowIcon />
            </a>
            <a href="#studio" data-cursor="hover" className="rounded-full border border-line px-5 py-3.5 text-sm font-semibold text-ink hover:border-ink/40 md:px-7 md:py-4">{HERO.secondary}</a>
            <WhatsAppButton placement="hero" />
          </div>
        </div>

        <figure className="min-w-0">
          <div role="img" aria-label="One order request shown crossing four layers: a button in the browser, an API route that checks the user and input, rows in a database, and the delivery pipeline that put the code live.">
            <ol aria-hidden="true">
              {LAYERS.map((l, n) => (
                <li key={l.name} className="grid gap-3 border-t border-line py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-5">
                  <div>
                    <p className="text-[17px] font-semibold tracking-tight">{l.name}</p>
                    <p className="text-[11.5px] text-muted">{l.where}</p>
                  </div>
                  <div className="min-w-0">
                    <div className="relative mb-2.5 h-1.5 rounded-full bg-ink/5">
                      <span className="absolute inset-y-0 rounded-full bg-accent" style={{ left: `${l.start}%`, width: `${l.width}%` }} />
                    </div>
                    <Art n={n} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <figcaption className="border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">One request, every layer · illustration</figcaption>
        </figure>
      </div>
    </section>
  )
}
