import { HERO, PAGE } from '@/data/market/content'
import { HeroText } from '@/components/service/Common'

/* Hero: a storefront with several sellers beside a vendor payout summary. Made-up sellers and numbers. Server rendered. */
const ITEMS = [['Ceramic set', 'Studio North', '48.00'], ['Desk lamp', 'Lumen Co.', '72.00'], ['Linen throw', 'Harbour & Co.', '39.00'], ['Print, A3', 'Paper Fox', '25.00']] as const

export function MarketHero() {
  return (
    <HeroText h1={PAGE.h1} headline={HERO.headline} sub={HERO.sub} primary={HERO.primary} secondary={HERO.secondary}>
      <figure className="mt-14 min-w-0">
        <div role="img" aria-label="An example marketplace: a storefront with four products from four sellers and a vendor payout panel with commission, refunds and net payout, using made-up data.">
          <div aria-hidden="true" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="bg-surface p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Storefront · four sellers</p>
              <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {ITEMS.map(([n, v, p]) => (
                  <li key={n} className="rounded-lg border border-line bg-bg p-2.5">
                    <div className="aspect-[4/3] rounded-md bg-ink/10" />
                    <p className="mt-2 text-[12.5px] font-semibold">{n}</p><p className="text-[11px] text-muted">{v}</p><p className="mt-1 font-mono text-[12px]">{p}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bg p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Vendor statement · example</p>
              <dl className="mt-3 space-y-2 text-[13px]">
                <div className="flex justify-between"><dt className="text-muted">Orders</dt><dd className="font-mono">184.00</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Commission</dt><dd className="font-mono">-18.40</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Refunds</dt><dd className="font-mono">-25.00</dd></div>
                <div className="flex justify-between border-t border-line pt-2 font-semibold"><dt>Payout</dt><dd className="font-mono text-accent">140.60</dd></div>
              </dl>
              <p className="mt-4 rounded-lg border border-line px-3 py-2 text-[12px] text-muted">Moderation queue: 2 new listings to review</p>
            </div>
          </div>
        </div>
        <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Example marketplace · illustration with made-up data</figcaption>
      </figure>
    </HeroText>
  )
}
