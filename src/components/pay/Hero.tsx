import { HERO, PAGE } from '@/data/pay/content'
import { HeroText } from '@/components/service/Common'

/* Hero: a payments list with statuses beside a reconciliation summary. Made-up customers and amounts. Server rendered. */
const ROWS = [['Order 1042', 'Card', '120.00 USD', 'Captured'], ['Order 1043', 'Bank', '89.50 EUR', 'Captured'], ['Order 1044', 'Card', '640.00 GBP', 'In review'], ['Order 1045', 'Wallet', '35.00 USD', 'Refunded'], ['Renewal 311', 'Card', '49.00 USD', 'Retry day 3']] as const

export function PayHero() {
  return (
    <HeroText h1={PAGE.h1} headline={HERO.headline} sub={HERO.sub} primary={HERO.primary} secondary={HERO.secondary}>
      <figure className="mt-14 min-w-0">
        <div role="img" aria-label="An example payments dashboard: five payments with statuses captured, in review, refunded and retrying, and a reconciliation summary showing one unmatched item, with made-up data.">
          <div aria-hidden="true" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="bg-surface p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Payments · today</p>
              <ul className="mt-3 text-[13px]">
                {ROWS.map(([o, m, a, st]) => (
                  <li key={o} className="grid grid-cols-[minmax(0,1.3fr)_3.5rem_minmax(0,1.2fr)_minmax(0,1.1fr)] items-center gap-2 border-t border-line py-2.5">
                    <span className="font-semibold">{o}</span><span className="text-muted">{m}</span><span className="font-mono text-[12px]">{a}</span><span className={`text-right text-[12px] ${st === 'Captured' ? 'text-muted' : 'text-accent'}`}>{st}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-bg p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Reconciliation</p>
              <dl className="mt-3 space-y-2 text-[13px]">
                <div className="flex justify-between"><dt className="text-muted">Ledger entries</dt><dd className="font-mono">214</dd></div>
                <div className="flex justify-between"><dt className="text-muted">Matched to provider</dt><dd className="font-mono">213</dd></div>
                <div className="flex justify-between"><dt className="text-accent">Needs attention</dt><dd className="font-mono text-accent">1</dd></div>
              </dl>
              <p className="mt-4 rounded-lg border border-accent/50 bg-accent/10 px-3 py-2 text-[12px]">Refund 1045 falls in the next settlement batch.</p>
            </div>
          </div>
        </div>
        <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Example payments dashboard · illustration with made-up data</figcaption>
      </figure>
    </HeroText>
  )
}
