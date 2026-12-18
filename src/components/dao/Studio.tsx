'use client'

import { useMemo, useReducer, type ReactNode } from 'react'
import { MEMBERS, REQUIRED_SIGNERS, SIGNERS, SPEND_CAP, TREASURY, initialState, reduce, tally, type MemberId, type Vote } from '@/data/dao/studio'
import { UseBrief } from '@/components/service/UseBrief'

/* Governance Simulator: made-up members vote on a made-up spend, with delegation, quorum, thresholds and multisig execution. */
const Cap = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>
const box = 'rounded-xl border border-line bg-bg p-4'
const sel = 'rounded-lg border border-line bg-bg px-2 py-1.5 text-[12.5px]'
const VOTES: [Vote, string][] = [['for', 'For'], ['against', 'Against'], ['abstain', 'Abstain']]

function Slider({ id, label, min, max, step, value, onChange, unit }: { id: string; label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void; unit: string }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="flex justify-between text-[13px]"><span className="font-semibold">{label}</span><output htmlFor={id} className="font-mono text-muted">{value}{unit}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[hsl(28_100%_55%)]" />
    </div>
  )
}

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const t = useMemo(() => tally(s), [s])
  const canExecute = t.passed && !s.executed && t.signers >= REQUIRED_SIGNERS
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-raised/60 px-4 py-3 md:px-5">
        <p className="text-[13px] font-semibold">Governance Simulator</p>
        <p data-synthetic className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Synthetic members and treasury · no real wallet, token or vote</p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="grid content-start gap-5 border-b border-line p-4 md:p-5 lg:border-b-0 lg:border-r">
          <div className="grid gap-4"><Cap>1 · The proposal and its rules</Cap>
            <Slider id="dao-amount" label={`Spend from treasury (of ${TREASURY})`} min={0} max={400} step={10} value={s.amount} onChange={(v) => dispatch({ type: 'amount', v })} unit="" />
            <Slider id="dao-quorum" label="Quorum (share of tokens that must vote)" min={10} max={60} step={5} value={s.quorum} onChange={(v) => dispatch({ type: 'quorum', v })} unit="%" />
            <fieldset className="grid gap-1.5"><legend className="text-[13px] font-semibold">Approval threshold</legend>
              <div className="grid grid-cols-3 gap-1.5">{([50, 60, 66] as const).map((x) => <label key={x} className="flex cursor-pointer items-center justify-center rounded-lg border border-line px-2 py-2 text-[13px] font-semibold has-[:checked]:border-accent/80 has-[:checked]:bg-accent/10 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"><input type="radio" name="dao-th" data-threshold={x} checked={s.threshold === x} onChange={() => dispatch({ type: 'threshold', v: x })} className="sr-only" />{x === 50 ? 'Majority' : `${x}%`}</label>)}</div></fieldset>
            <p data-big className="text-[12px] leading-snug text-muted">{t.big ? `Spends above ${SPEND_CAP * 100}% of the treasury need at least 66% approval, whatever the threshold above.` : `Spends above ${SPEND_CAP * 100}% of the treasury (${TREASURY * SPEND_CAP}) would need at least 66% approval.`}</p>
          </div>
          <div><Cap>2 · Members, delegation and votes</Cap>
            <ul data-members className="mt-2 border-t border-line">
              {MEMBERS.map((m) => {
                const own = s.delegate[m.id] === m.id
                return (
                  <li key={m.id} data-member={m.id} className="grid gap-2 border-b border-line py-2.5 text-[13px]">
                    <div className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">{m.name} <span className="font-mono text-[11px] font-normal text-muted">{m.tokens} tokens · power {t.power[m.id]}</span></span>
                      <label className="flex items-center gap-2 text-[12px] text-muted"><span>Delegates to</span><select aria-label={`${m.name} delegates to`} data-delegate={m.id} value={s.delegate[m.id]} onChange={(e) => dispatch({ type: 'delegate', id: m.id, to: e.target.value as MemberId })} className={sel}>{MEMBERS.map((o) => <option key={o.id} value={o.id}>{o.id === m.id ? 'Myself' : o.name}</option>)}</select></label></div>
                    {own ? <div role="group" aria-label={`${m.name} vote`} className="flex gap-1.5">{VOTES.map(([v, l]) => <button key={v} type="button" aria-pressed={s.votes[m.id] === v} data-vote={`${m.id}-${v}`} onClick={() => dispatch({ type: 'vote', id: m.id, v })} className="cursor-pointer rounded-full border border-line px-3 py-1 text-[12px] font-semibold aria-pressed:border-accent/80 aria-pressed:bg-accent/10">{l}</button>)}</div> : <p className="text-[12px] text-muted">Voting power delegated to {MEMBERS.find((x) => x.id === s.delegate[m.id])!.name}.</p>}
                  </li>
                )
              })}
            </ul>
          </div>
          <button type="button" data-reset onClick={() => dispatch({ type: 'reset' })} className="w-fit cursor-pointer text-[12px] text-muted underline underline-offset-4 hover:text-ink">Reset the simulator</button>
        </div>
        <div className="min-w-0 p-4 md:p-5">
          <div role="status" aria-live="polite" data-status={t.status}><Cap>Proposal status</Cap><p className="mt-1 text-3xl font-semibold tracking-tight">{t.status}</p></div>
          <dl data-tally className="mt-4 grid gap-1.5 text-[13px] sm:grid-cols-2 sm:gap-x-8">
            <div className="flex justify-between"><dt className="text-muted">For / against / abstain</dt><dd data-v="votes" className="font-mono">{t.f} / {t.a} / {t.ab}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Turnout (needs {s.quorum}%)</dt><dd data-v="turnout" className="font-mono">{t.turnout.toFixed(0)}%</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Approval (needs {t.required}%)</dt><dd data-v="approval" className="font-mono">{t.approval.toFixed(0)}%</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Quorum</dt><dd data-v="quorum" className="font-mono">{t.quorumMet ? 'met' : 'not met'}</dd></div>
          </dl>
          <div aria-hidden="true" className="relative mt-3 h-2 overflow-hidden rounded-full bg-ink/10"><div className="h-full bg-accent" style={{ width: `${Math.min(100, t.turnout)}%` }} /><span className="absolute inset-y-0 w-px bg-ink/60" style={{ left: `${s.quorum}%` }} /></div>
          <div className={`${box} mt-5`}>
            <Cap>Execution · {REQUIRED_SIGNERS} of {SIGNERS.length} signers must approve</Cap>
            <div className="mt-2 flex flex-wrap gap-1.5">{SIGNERS.map((n, i) => <button key={n} type="button" aria-pressed={s.signed[i]} data-signer={i} onClick={() => dispatch({ type: 'sign', i })} disabled={s.executed} className="cursor-pointer rounded-full border border-line px-3 py-1.5 text-[12px] font-semibold aria-pressed:border-accent/80 aria-pressed:bg-accent/10 disabled:cursor-default">{n}</button>)}</div>
            <p className="mt-2 text-[12px] text-muted">Signed: <span data-signed>{t.signers}</span> of {REQUIRED_SIGNERS} needed. Signatures reset if the rules or proposal change.</p>
            <button type="button" data-execute onClick={() => dispatch({ type: 'execute' })} disabled={!canExecute} className="mt-3 cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg disabled:cursor-default disabled:bg-ink/10 disabled:text-muted">Execute spend</button>
          </div>
          <div className={`${box} mt-3`}><Cap>Treasury (synthetic)</Cap><p data-treasury className="mt-1 text-2xl font-semibold tracking-tight">{t.treasury} <span className="text-[13px] font-normal text-muted">of {TREASURY}</span></p>
            {s.executed && <p className="mt-1 text-[12px] text-muted">Executed once, under the rules shown. The record is permanent in a real system.</p>}</div>
          <UseBrief brief={t.brief} />
        </div>
      </div>
    </div>
  )
}
