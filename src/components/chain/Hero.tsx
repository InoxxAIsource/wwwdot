import { HERO, PAGE } from '@/data/chain/content'
import { HeroText } from '@/components/service/Common'

/*
  Hero: the path of one transaction through the layers a blockchain product is
  made of, with a short run of blocks beneath it. Hashes are made up.
  Server rendered, no script.
*/
const LAYERS = [
  ['App', 'Builds the request and shows its state'],
  ['Wallet', 'Signs; the key never leaves it'],
  ['RPC node', 'Accepts the signed transaction'],
  ['Contract', 'Runs the rules and changes state'],
  ['Events', 'Records what happened'],
  ['Indexer', 'Turns events into queryable rows'],
] as const
const BLOCKS = [['#4,120', '0x9e1f…a3', 3], ['#4,121', '0x5c0b…77', 5], ['#4,122', '0xd24a…0e', 2], ['#4,123', '0x71be…c9', 4]] as const

export function ChainHero() {
  return (
    <HeroText h1={PAGE.h1} headline={HERO.headline} sub={HERO.sub} primary={HERO.primary} secondary={HERO.secondary}>
      <figure className="mt-14 min-w-0">
        <div role="img" aria-label="One transaction passing through six layers: app, wallet, RPC node, contract, events and indexer, with four example blocks beneath.">
          <div aria-hidden="true" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <ol className="bg-surface">
              {LAYERS.map(([name, does], i) => (
                <li key={name} className="grid grid-cols-[2.25rem_7rem_minmax(0,1fr)] items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 md:px-5">
                  <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                  <span className="font-mono text-[13px] text-accent">{name}</span>
                  <span className="text-[13px] text-muted">{does}</span>
                </li>
              ))}
            </ol>
            <div className="bg-bg p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Blocks · made-up data</p>
              <ol className="mt-3 space-y-2">
                {BLOCKS.map(([n, h, tx], i) => (
                  <li key={n} className={`rounded-lg border px-3 py-2.5 ${i === 2 ? 'border-accent/70 bg-accent/10' : 'border-line bg-surface'}`}>
                    <div className="flex items-baseline justify-between font-mono text-[12px]"><span>{n}</span><span className="text-muted">{tx} tx</span></div>
                    <div className="mt-1 font-mono text-[11px] text-muted">{h}</div>
                    {i === 2 && <div className="mt-1.5 font-mono text-[11px] text-accent">your transaction is here</div>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">One transaction, six layers · illustration with made-up data</figcaption>
      </figure>
    </HeroText>
  )
}
