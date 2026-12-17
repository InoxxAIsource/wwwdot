'use client'

import { useReducer, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { AI_CREDITS, DAYS_LEFT, PERMISSIONS, PLANS, PLAN_ORDER, ROLES, STAGES, can, economics, initialState, pipeline, proration, reduce, tenantOf, type Role } from '@/data/aiSaas/studio'

/*
  SaaS Product Studio: one fictional application, six areas, one shared state.
  The strip under it shows the checks each action passed through, so tenant
  scope, roles and plan limits are visible rather than asserted.
*/
const MODULES = [
  { id: 'tenants', name: 'Workspaces' },
  { id: 'billing', name: 'Billing' },
  { id: 'access', name: 'Access' },
  { id: 'ai', name: 'AI assistant' },
  { id: 'analytics', name: 'Analytics' },
  { id: 'admin', name: 'Admin' },
] as const
type ModuleId = (typeof MODULES)[number]['id']
const LAYERS = ['Identity', 'Tenant', 'Permission', 'Plan', 'Service', 'Meter and audit'] as const
const usd = (n: number) => `${n < 0 ? '-' : ''}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`
const act = 'cursor-pointer rounded-lg border border-line px-3 py-2 text-[13px] font-medium text-ink transition-colors hover:border-accent/60'

const Label = ({ children }: { children: ReactNode }) => <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{children}</p>

function Meter({ label, used, limit }: { label: string; used: number; limit: number }) {
  const share = Math.min(1, used / limit)
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[12px]">
        <span className="text-muted">{label}</span>
        <span className="font-mono tabular-nums">{used.toLocaleString('en-US')} / {limit.toLocaleString('en-US')}</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
        <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${share * 100}%`, background: share > 0.85 ? 'hsl(8 72% 62%)' : 'hsl(28 100% 55%)' }} />
      </div>
    </div>
  )
}

export default function Studio() {
  const [s, dispatch] = useReducer(reduce, undefined, initialState)
  const [mod, setMod] = useState<ModuleId>('tenants')
  const [inviteRole, setInviteRole] = useState<Role>('Member')
  const refs = useRef<Partial<Record<ModuleId, HTMLButtonElement | null>>>({})
  const t = tenantOf(s)
  const plan = PLANS[t.plan]
  const eco = economics(t)
  const pipe = pipeline(t)
  const max = Math.max(...pipe.map((p) => p.value), 1)
  const denied = s.trace.find((x) => !x.ok)

  const move = (e: KeyboardEvent, i: number) => {
    const to = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i + 1) % MODULES.length : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i + MODULES.length - 1) % MODULES.length : e.key === 'Home' ? 0 : e.key === 'End' ? MODULES.length - 1 : -1
    if (to < 0) return
    e.preventDefault()
    setMod(MODULES[to].id)
    refs.current[MODULES[to].id]?.focus()
  }

  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_40px_120px_-60px_hsl(28_100%_55%/0.35)]">
      {/* Application chrome: who you are and whose data you are in. */}
      <div className="grid gap-4 border-b border-line bg-raised/60 px-4 py-4 md:grid-cols-[1fr_auto_auto] md:items-end md:px-6">
        <div>
          <Label>Sample product · sample data</Label>
          <p className="mt-1 text-lg font-semibold tracking-tight">Workbench <span className="text-muted">/ {t.name}</span></p>
        </div>
        <label className="grid gap-1.5">
          <Label>Workspace</Label>
          <select id="st-tenant" value={s.tenantId} onChange={(e) => dispatch({ type: 'tenant', id: e.target.value })} className="rounded-lg border border-line bg-bg px-3 py-2 text-[13px] text-ink">
            {s.tenants.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </label>
        <label className="grid gap-1.5">
          <Label>Viewing as</Label>
          <select id="st-role" value={s.role} onChange={(e) => dispatch({ type: 'role', role: e.target.value as Role })} className="rounded-lg border border-line bg-bg px-3 py-2 text-[13px] text-ink">
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
      </div>

      <div className="grid md:grid-cols-[190px_minmax(0,1fr)]">
        <div role="tablist" aria-label="Product areas" className="grid grid-cols-3 gap-1 border-b border-line p-2 md:flex md:flex-col md:border-b-0 md:border-r md:p-3">
          {MODULES.map((m, i) => (
            <button key={m.id} ref={(el) => { refs.current[m.id] = el }} role="tab" id={`st-tab-${m.id}`} aria-selected={mod === m.id} aria-controls="st-panel" tabIndex={mod === m.id ? 0 : -1} onClick={() => setMod(m.id)} onKeyDown={(e) => move(e, i)} className={`cursor-pointer rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${mod === m.id ? 'bg-accent/12 text-ink shadow-[inset_2px_0_0_hsl(28_100%_55%)]' : 'text-muted hover:text-ink'}`}>
              {m.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" id="st-panel" aria-labelledby={`st-tab-${mod}`} className="min-h-[430px] min-w-0 p-4 md:p-6">
          {mod === 'tenants' && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <div>
                <Label>Deals in this workspace</Label>
                <ul className="mt-3 divide-y divide-line border-y border-line" data-deals>
                  {t.deals.map((d) => (
                    <li key={d.id} data-deal={d.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_6rem_7rem_auto]">
                      <span className="text-[14px] font-medium">{d.name}</span>
                      <span className="hidden text-right font-mono text-[12.5px] tabular-nums sm:block">{usd(d.value)}</span>
                      <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-accent sm:block">{STAGES[d.stage]}</span>
                      <button type="button" className={act} onClick={() => dispatch({ type: 'advance', dealId: d.id })}>
                        {d.stage === 2 ? 'Won' : 'Advance'}<span className="sr-only"> {d.name}, currently {STAGES[d.stage]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">Switch workspace above: the list, people, plan and usage all change, because every read is filtered by tenant.</p>
              </div>
              <dl className="grid content-start gap-3 font-mono text-[12px]">
                {[['Tenant ID', t.id], ['Data region', t.region], ['Plan', plan.name], ['People', String(t.members.length)], ['Records', String(t.deals.length)]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-dashed border-line pb-2"><dt className="text-muted">{k}</dt><dd className="text-ink">{v}</dd></div>
                ))}
              </dl>
            </div>
          )}

          {mod === 'billing' && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <div>
                <Label>Plan</Label>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {PLAN_ORDER.map((id) => {
                    const p = PLANS[id]
                    const on = id === t.plan
                    const diff = proration(t.plan, id)
                    return (
                      <li key={id} data-plan={id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3.5">
                        <span className="w-20 text-[15px] font-semibold">{p.name}</span>
                        <span className="font-mono text-[13px]">{usd(p.price)}<span className="text-muted">/mo</span></span>
                        <span className="min-w-0 flex-1 text-[12px] text-muted">{p.seats} seats · {p.credits.toLocaleString('en-US')} AI credits</span>
                        {on ? <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">Current</span> : (
                          <button type="button" className={act} onClick={() => dispatch({ type: 'plan', plan: id })}>
                            {diff > 0 ? `Upgrade, ${usd(diff)} now` : `Downgrade, ${usd(-diff)} credit`}
                          </button>
                        )}
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-3 text-[12px] text-muted">Proration covers the {DAYS_LEFT} of 30 days left in this sample billing period.</p>
              </div>
              <div className="grid content-start gap-4">
                <Meter label="Seats" used={t.members.length} limit={plan.seats} />
                <Meter label="AI credits" used={t.used} limit={plan.credits} />
                <div>
                  <Label>Charges this period</Label>
                  <ul className="mt-2 space-y-1.5 text-[12.5px]" data-charges>
                    {t.charges.map((c, i) => <li key={i} className="flex justify-between gap-3"><span className="text-muted">{c.label}</span><span className="font-mono tabular-nums">{usd(c.amount)}</span></li>)}
                    <li className="flex justify-between gap-3 border-t border-line pt-1.5 font-semibold"><span>Total</span><span className="font-mono tabular-nums" data-total>{usd(Math.round(t.charges.reduce((n, c) => n + c.amount, 0) * 100) / 100)}</span></li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {mod === 'access' && (
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
              <div>
                <Label>People · {t.members.length} of {plan.seats} seats</Label>
                <ul className="mt-3 divide-y divide-line border-y border-line" data-members>
                  {t.members.map((m) => (
                    <li key={m.name} className="flex items-center justify-between gap-3 py-2.5 text-[13.5px]">
                      <span className="flex items-center gap-2.5"><span aria-hidden="true" className="grid size-7 place-items-center rounded-full border border-line font-mono text-[11px]">{m.name[0]}</span>{m.name}</span>
                      <span className="flex items-center gap-3"><span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{m.role}</span>
                        <button type="button" className={`${act} !px-2.5 !py-1 !text-[12px]`} onClick={() => dispatch({ type: 'remove', name: m.name })}>Remove<span className="sr-only"> {m.name}</span></button></span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <label htmlFor="st-invite" className="sr-only">Role for the new person</label>
                  <select id="st-invite" value={inviteRole} onChange={(e) => setInviteRole(e.target.value as Role)} className="rounded-lg border border-line bg-bg px-3 py-2 text-[13px] text-ink">
                    {ROLES.filter((r) => r !== 'Owner').map((r) => <option key={r}>{r}</option>)}
                  </select>
                  <button type="button" className={act} onClick={() => dispatch({ type: 'invite', role: inviteRole })}>Invite</button>
                </div>
              </div>
              <div className="min-w-0">
                <Label>Permission matrix</Label>
                <table className="mt-3 w-full table-fixed text-[11.5px]">
                  <thead><tr className="border-b border-line">
                    <th scope="col" className="w-[44%] pb-2 text-left font-normal text-muted">Permission</th>
                    {ROLES.map((r) => <th key={r} scope="col" className={`pb-2 font-mono text-[9.5px] font-normal uppercase ${r === s.role ? 'text-accent' : 'text-muted'}`}>{r}</th>)}
                  </tr></thead>
                  <tbody>
                    {PERMISSIONS.map((p) => (
                      <tr key={p.id} className="border-b border-line">
                        <th scope="row" className="py-2.5 pr-2 text-left font-normal leading-snug">{p.label}</th>
                        {ROLES.map((r) => (
                          <td key={r} className={`text-center ${r === s.role ? 'bg-accent/[0.07]' : ''}`}>
                            <span aria-hidden="true" className={p.roles.includes(r) ? 'text-ink' : 'text-muted'}>{p.roles.includes(r) ? '●' : '–'}</span>
                            <span className="sr-only">{p.roles.includes(r) ? 'Allowed' : 'Not allowed'}</span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">Actions stay clickable here so you can see the server refuse them. Change “Viewing as” and try.</p>
              </div>
            </div>
          )}

          {mod === 'ai' && (
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <Label>Assistant</Label>
                  <button type="button" role="switch" aria-checked={t.assistant} onClick={() => dispatch({ type: 'assistant' })} className={act}>{t.assistant ? 'On' : 'Off'}<span className="sr-only">, assistant for {t.name}</span></button>
                </div>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {t.deals.map((d) => (
                    <li key={d.id} className="flex items-center justify-between gap-3 py-2.5">
                      <span className="text-[13.5px]">{d.name}</span>
                      <button type="button" className={act} onClick={() => dispatch({ type: 'summarise', dealId: d.id })}>Summarise<span className="sr-only"> {d.name}</span></button>
                    </li>
                  ))}
                </ul>
                <div className="mt-4"><Meter label={`AI credits, ${AI_CREDITS} per summary`} used={t.used} limit={plan.credits} /></div>
              </div>
              <div className="rounded-xl border border-line bg-bg p-4">
                <Label>Result</Label>
                <p className="mt-3 text-[15px] leading-relaxed" data-summary aria-live="polite">{s.summary && s.summary.tenantId === t.id ? s.summary.text : 'Choose a deal. The summary is built only from that record in this workspace.'}</p>
                <p className="mt-4 border-t border-line pt-3 text-[11.5px] leading-relaxed text-muted">The text is assembled from the sample record; no model is called here. A real feature adds the model, prompt tests, review where needed and the same limits.</p>
              </div>
            </div>
          )}

          {mod === 'analytics' && (
            <div>
              <Label>Pipeline by stage · {t.name}</Label>
              <div className="mt-4 grid grid-cols-3 gap-3" role="img" aria-label={pipe.map((p) => `${p.stage} ${usd(p.value)}`).join(', ')}>
                {pipe.map((p) => (
                  <div key={p.stage} data-stage={p.stage} className="flex h-56 flex-col justify-end">
                    <p className="mb-2 font-mono text-[13px] tabular-nums">{usd(p.value)}</p>
                    <div className="rounded-t-md bg-gradient-to-t from-accent/25 to-accent transition-[height] duration-500" style={{ height: `${Math.max(2, (p.value / max) * 70)}%` }} />
                    <p className="border-t border-line pt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{p.stage} · {p.count}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[12px] text-muted">Advance a deal under Workspaces and these totals follow.</p>
            </div>
          )}

          {mod === 'admin' && (
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <div className="min-w-0">
                <Label>Operator view · what each account costs to serve</Label>
                <table className="mt-3 w-full text-[12.5px]">
                  <thead><tr className="border-b border-line text-left text-muted"><th scope="col" className="py-2 font-normal">Workspace</th><th scope="col" className="py-2 text-right font-normal">Plan</th><th scope="col" className="py-2 text-right font-normal">AI cost</th><th scope="col" className="py-2 text-right font-normal">Margin</th></tr></thead>
                  <tbody>
                    {s.tenants.map((x) => {
                      const e = economics(x)
                      return (
                        <tr key={x.id} data-eco={x.id} className={`border-b border-line ${x.id === t.id ? 'bg-accent/[0.07]' : ''}`}>
                          <th scope="row" className="py-2.5 text-left font-medium">{x.name}</th>
                          <td className="text-right font-mono tabular-nums">{usd(e.revenue)}</td>
                          <td className="text-right font-mono tabular-nums">{usd(Math.round(e.cost * 100) / 100)}</td>
                          <td className="text-right font-mono tabular-nums">{Math.round(e.margin * 100)}%</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">Assumed model cost of $0.004 per credit; margin here ignores hosting and support. {t.name}: {Math.round(eco.margin * 100)}%.</p>
              </div>
              <div>
                <Label>Audit history · {t.name}</Label>
                <ol className="mt-3 space-y-2 border-l border-line pl-4 text-[12.5px]" data-audit>
                  {t.audit.map((a, i) => <li key={`${a}-${i}`} className="text-muted">{a}</li>)}
                </ol>
                <button type="button" className={`${act} mt-4`} onClick={() => dispatch({ type: 'reset' })}>Reset sample data</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Request path of the last action. */}
      <div className="border-t border-line bg-bg px-4 py-4 md:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Label>Request path of your last action</Label>
          <p role="status" aria-live="polite" className={`text-[12.5px] ${denied ? 'text-[hsl(8_72%_66%)]' : 'text-muted'}`}>
            {denied ? `Stopped at ${denied.layer.toLowerCase()}: ${denied.text}` : s.trace.length ? s.trace[s.trace.length - 1].text : `You are ${s.role} in ${t.name}. ${can(s.role, 'billing.manage') ? 'Try changing the plan.' : 'Try an action.'}`}
          </p>
        </div>
        <ol className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:grid-cols-6" data-trace>
          {LAYERS.map((l) => {
            const step = s.trace.find((x) => x.layer === l)
            return (
              <li key={l} data-layer={l} data-ok={step ? step.ok : undefined} className="bg-bg p-3">
                <p className={`font-mono text-[10px] uppercase tracking-[0.14em] ${!step ? 'text-muted' : step.ok ? 'text-[hsl(150_40%_58%)]' : 'text-[hsl(8_72%_66%)]'}`}>
                  <span aria-hidden="true">{!step ? '○ ' : step.ok ? '✓ ' : '✕ '}</span>{l}
                </p>
                <p className="mt-1.5 text-[11.5px] leading-snug text-muted">{step?.text ?? 'Not reached'}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
