import { HERO, PAGE } from '@/data/p2p/content'
import { HeroText } from '@/components/service/Common'

/* Hero: a merchant offer list beside a trade in escrow. Made-up merchants and numbers. Server rendered. */
const OFFERS = [['Merchant Gamma', '0.99', '100 to 5,000', 'Bank', '99%'], ['Merchant Alpha', '1.00', '50 to 2,000', 'Bank, Wallet', '98%'], ['Merchant Beta', '1.01', '20 to 800', 'Bank, Card', '96%']] as const
const STEPS = [['Order placed', true], ['Escrow locked', true], ['Payment marked', true], ['Seller confirms', false], ['Released', false]] as const

export function P2pHero() {
  return (
    <HeroText h1={PAGE.h1} headline={HERO.headline} sub={HERO.sub} primary={HERO.primary} secondary={HERO.secondary}>
      <figure className="mt-14 min-w-0">
        <div role="img" aria-label="An example peer-to-peer trading screen: a list of three merchant offers and a trade in escrow awaiting the seller's confirmation, with made-up data.">
          <div aria-hidden="true" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="bg-surface p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Buy SYN-USDT · offers</p>
              <ul className="mt-3 text-[13px]">
                {OFFERS.map(([n, p, l, m, r], i) => (
                  <li key={n} className={`grid grid-cols-[minmax(0,1.6fr)_3rem_minmax(0,1.3fr)_minmax(0,1fr)_2.5rem] items-center gap-2 border-t border-line py-2.5 ${i === 0 ? 'text-ink' : 'text-muted'}`}>
                    <span className="font-semibold text-ink">{n}</span><span className="font-mono">{p}</span><span className="font-mono text-[12px]">{l}</span><span className="text-[12px]">{m}</span><span className="text-right font-mono text-[12px]">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bg p-4 md:p-5">
              <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted"><span>Trade #2041</span><span className="text-accent">Escrow active</span></p>
              <ol className="mt-3 space-y-2">
                {STEPS.map(([n, ok]) => <li key={n} className={`flex items-center gap-3 text-[13px] ${ok ? '' : 'text-muted'}`}><span className={`grid size-5 place-items-center rounded-full border text-[11px] ${ok ? 'border-accent bg-accent/15 text-accent' : 'border-line'}`}>{ok ? '✓' : ''}</span>{n}</li>)}
              </ol>
              <p className="mt-4 rounded-lg border border-line px-3 py-2 text-[12px] text-muted">Dispute window open · moderator on call</p>
            </div>
          </div>
        </div>
        <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Example trading screen · illustration with made-up data</figcaption>
      </figure>
    </HeroText>
  )
}
