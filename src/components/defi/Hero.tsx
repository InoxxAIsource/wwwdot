import { HERO, PAGE } from '@/data/defi/content'
import { HeroText } from '@/components/service/Common'

/*
  Hero: a trading-desk style panel with a pool curve, a depth ladder and a
  position's health factor. All numbers are made up. Server rendered.
*/
const ASKS = [['2.012', '41,300'], ['2.008', '28,900'], ['2.004', '17,100']] as const
const BIDS = [['1.996', '19,800'], ['1.992', '31,400'], ['1.988', '44,200']] as const

export function DefiHero() {
  return (
    <HeroText h1={PAGE.h1} headline={HERO.headline} sub={HERO.sub} primary={HERO.primary} secondary={HERO.secondary}>
      <figure className="mt-14 min-w-0">
        <div role="img" aria-label="An example protocol dashboard with a pool curve, a depth ladder and a loan health factor of 1.60, using made-up numbers.">
          <div aria-hidden="true" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
            <div className="bg-surface p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Pool · SYN-A / SYN-B</p>
              <svg viewBox="0 0 240 140" className="mt-3 w-full">
                <path d="M16 18 C 40 90, 100 118, 224 126" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
                <line x1="16" y1="126" x2="224" y2="126" stroke="currentColor" strokeOpacity="0.15" />
                <circle cx="96" cy="108" r="5" className="fill-accent" />
                <text x="106" y="102" fontSize="7" className="fill-current font-mono" opacity="0.7">price 2.00</text>
              </svg>
              <p className="mt-2 font-mono text-[11px] text-muted">k = x · y stays constant</p>
            </div>
            <div className="bg-surface p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Depth</p>
              <ul className="mt-3 space-y-1 font-mono text-[12px]">
                {ASKS.map(([p, q]) => <li key={p} className="grid grid-cols-2"><span className="text-accent">{p}</span><span className="text-right text-muted">{q}</span></li>)}
                <li className="my-1.5 border-y border-line py-1.5 text-center text-[11px] text-muted">spread 0.008</li>
                {BIDS.map(([p, q]) => <li key={p} className="grid grid-cols-2"><span>{p}</span><span className="text-right text-muted">{q}</span></li>)}
              </ul>
            </div>
            <div className="bg-surface p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Loan position</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight">1.60</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Healthy</p>
              <div className="relative mt-4 h-2 rounded-full bg-ink/10"><div className="h-full w-[80%] rounded-full bg-accent" /><span className="absolute inset-y-[-4px] left-1/2 w-px bg-ink/50" /></div>
              <p className="mt-2 flex justify-between font-mono text-[10px] text-muted"><span>0</span><span>1.00 liquidation</span><span>2.00</span></p>
            </div>
          </div>
        </div>
        <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Example protocol dashboard · illustration with made-up numbers</figcaption>
      </figure>
    </HeroText>
  )
}
