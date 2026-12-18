import { HERO, PAGE } from '@/data/rwa/content'
import { HeroText } from '@/components/service/Common'

/*
  Hero: how an asset becomes a governed token. Asset, legal entity, token with
  its rules, then holders and records. Made-up example, no real asset.
  Server rendered.
*/
const CHAIN = [
  ['Asset', 'Harbour Court Unit 12', 'Example property, not real'],
  ['Legal entity', 'Holding company', 'Defined by counsel'],
  ['Token', '1,000 units', 'Rules checked on every transfer'],
  ['Holders', '3 verified', 'Cap table kept in sync'],
] as const
const RULES = ['Verified identity', 'Permitted jurisdiction', 'Lock-up respected', 'Holder limits met']

export function RwaHero() {
  return (
    <HeroText h1={PAGE.h1} headline={HERO.headline} sub={HERO.sub} primary={HERO.primary} secondary={HERO.secondary}>
      <figure className="mt-14 min-w-0">
        <div role="img" aria-label="An example asset passing from a property to a legal entity, a token with four transfer rules, and verified holders, using made-up data.">
          <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-line bg-surface">
            <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
              {CHAIN.map(([k, t, d], i) => (
                <li key={k} className="relative bg-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">0{i + 1} · {k}</p>
                  <p className="mt-2 text-[17px] font-semibold tracking-tight">{t}</p>
                  <p className="mt-1 text-[12.5px] text-muted">{d}</p>
                </li>
              ))}
            </ol>
            <div className="border-t border-line bg-bg px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">A transfer is allowed only if</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {RULES.map((r) => <li key={r} className="rounded-full border border-accent/50 bg-accent/10 px-3 py-1 text-[12px]"><span className="mr-1.5 text-accent">✓</span>{r}</li>)}
              </ul>
            </div>
          </div>
        </div>
        <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Example asset structure · illustration with made-up data · not legal or investment advice</figcaption>
      </figure>
    </HeroText>
  )
}
