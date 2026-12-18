import { HERO, PAGE } from '@/data/dao/content'
import { HeroText } from '@/components/service/Common'

/* Hero: a proposal with vote bars and a quorum marker, beside the execution checklist. Made-up proposal and numbers. Server rendered. */
export function DaoHero() {
  return (
    <HeroText h1={PAGE.h1} headline={HERO.headline} sub={HERO.sub} primary={HERO.primary} secondary={HERO.secondary}>
      <figure className="mt-14 min-w-0">
        <div role="img" aria-label="An example governance proposal: a funding request with For 62 percent, Against 28 percent and Abstain 10 percent, quorum reached, and a three-of-five signer execution checklist, with made-up data.">
          <div aria-hidden="true" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="bg-surface p-4 md:p-5">
              <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted"><span>Proposal 17 · Community grants round</span><span className="text-accent">Voting</span></p>
              <p className="mt-3 text-[15px] font-semibold">Fund a grants round from the treasury</p>
              <p className="mt-1 text-[12.5px] text-muted">Spend 50 of 1,000 · quorum 30% · approval majority</p>
              <div className="relative mt-4 flex h-3 overflow-hidden rounded-full"><span className="bg-accent" style={{ width: '62%' }} /><span className="bg-ink/50" style={{ width: '28%' }} /><span className="bg-ink/15" style={{ width: '10%' }} /></div>
              <p className="mt-2 flex justify-between font-mono text-[11px] text-muted"><span>For 62%</span><span>Against 28%</span><span>Abstain 10%</span></p>
              <div className="relative mt-4 h-1.5 rounded-full bg-ink/10"><span className="block h-full w-[68%] rounded-full bg-accent/60" /><span className="absolute inset-y-[-4px] left-[30%] w-px bg-ink/60" /></div>
              <p className="mt-1.5 font-mono text-[11px] text-muted">Turnout 68% · quorum 30% reached</p>
            </div>
            <div className="bg-bg p-4 md:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Execution · 3 of 5 signers</p>
              <ul className="mt-3 space-y-2 text-[13px]">
                {[['Signer 1', true], ['Signer 2', true], ['Signer 3', false], ['Signer 4', false], ['Signer 5', false]].map(([n, ok]) => <li key={String(n)} className={`flex items-center gap-3 ${ok ? '' : 'text-muted'}`}><span className={`grid size-5 place-items-center rounded-full border text-[11px] ${ok ? 'border-accent bg-accent/15 text-accent' : 'border-line'}`}>{ok ? '✓' : ''}</span>{String(n)}</li>)}
              </ul>
              <p className="mt-4 rounded-lg border border-line px-3 py-2 text-[12px] text-muted">Waiting for one more signature</p>
            </div>
          </div>
        </div>
        <figcaption className="mt-3 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Example governance screen · illustration with made-up data</figcaption>
      </figure>
    </HeroText>
  )
}
