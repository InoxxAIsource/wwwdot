import type { CSSProperties, ReactNode } from 'react'
import { AlertTriangle, Check, Clock, Mail, Phone, ShieldCheck, UserRound } from 'lucide-react'

/*
  Six original interface compositions for the flagship agents.

  Everything shown is fictional sample data, drawn with plain HTML, CSS and
  inline SVG. No brand logos, no real people or companies, no images, no network
  calls and no microphone. They are illustrations of how an agent could present
  its work, not screenshots of a shipped product.
*/

const frame = 'rounded-xl border border-ink/15 bg-surface'
const mono = 'font-mono text-[10px] uppercase tracking-[0.18em]'

function Label({ children }: { children: ReactNode }) {
  return <p className={`${mono} text-ink/70`}>{children}</p>
}

function Chip({
  children,
  tone = 'plain',
}: {
  children: ReactNode
  tone?: 'plain' | 'accent' | 'good' | 'warn'
}) {
  const tones = {
    plain: 'border-ink/20 text-ink/80',
    accent: 'border-accent/50 bg-accent-soft text-accent',
    good: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300',
    warn: 'border-accent bg-accent text-bg',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

function Kv({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-ink/10 py-2 first:border-t-0">
      <dt className="text-xs text-ink/70">{k}</dt>
      <dd className="text-right text-xs text-ink">{v}</dd>
    </div>
  )
}

function Caption({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">{children}</p>
}

/* ------------------------------------------------------------------ WhatsApp */

function Bubble({
  who,
  children,
  time,
}: {
  who: 'customer' | 'agent'
  children: ReactNode
  time: string
}) {
  const agent = who === 'agent'
  return (
    <div className={`flex ${agent ? 'justify-start' : 'justify-end'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug ${
          agent
            ? 'rounded-bl-md border border-ink/15 bg-raised text-ink'
            : 'rounded-br-md bg-accent-soft text-ink ring-1 ring-accent/30'
        }`}
      >
        {children}
        <span className="mt-1 block text-right text-[10px] text-ink/60">{time}</span>
      </div>
    </div>
  )
}

export function WhatsAppComposition() {
  return (
    <div role="group" aria-label="Illustrative WhatsApp agent interface with sample data">
      <div className="grid gap-5 lg:grid-cols-12">
        <div className={`${frame} mx-auto w-full max-w-[380px] overflow-hidden lg:col-span-5`}>
          <div className="flex items-center gap-3 border-b border-ink/10 bg-raised px-4 py-3">
            <span className="grid size-9 place-items-center rounded-full bg-accent-soft font-mono text-xs text-accent ring-1 ring-accent/40">
              SC
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight">Sample Clinic</p>
              <p className="text-[11px] text-ink/70">Business account · AI assistant</p>
            </div>
          </div>
          <div className="grid gap-2.5 bg-bg/60 px-3 py-4">
            <Bubble who="customer" time="10:02">
              Hi, do you have a slot for a teeth cleaning this week?
            </Bubble>
            <Bubble who="agent" time="10:02">
              Hello, I’m Sample Clinic’s AI assistant. Yes, I can help. Are you a new or existing
              patient?
            </Bubble>
            <Bubble who="customer" time="10:03">
              New patient. Thursday morning if possible.
            </Bubble>
            <Bubble who="agent" time="10:03">
              Thursday 10:30 is free with Dr Lee. Shall I book it?
              <span className="mt-2 flex flex-wrap gap-1.5">
                <Chip tone="accent">Book 10:30</Chip>
                <Chip>Other times</Chip>
              </span>
            </Bubble>
            <Bubble who="customer" time="10:04">
              Yes please. Will my insurance cover it?
            </Bubble>
            <Bubble who="agent" time="10:04">
              You’re booked for Thursday 10:30. I can’t confirm insurance cover, so I’ve passed that
              question to our team and a colleague will reply here.
            </Bubble>
            <div className="mt-1 flex items-center justify-center gap-2 rounded-lg border border-accent/40 bg-accent-soft px-3 py-2 text-xs text-accent">
              <UserRound size={14} aria-hidden="true" /> Handed over to a person
            </div>
            <div aria-hidden="true" className="typing flex gap-1 pl-1">
              <span /> <span /> <span />
            </div>
          </div>
        </div>

        <div className="grid content-start gap-4 lg:col-span-7">
          <div className={`${frame} p-4`}>
            <Label>Agent activity</Label>
            <ol className="mt-3 grid gap-2.5 text-[13px]">
              {[
                ['Enquiry detected', 'Booking request, new patient'],
                ['Lead qualified', 'New patient · cleaning · Thursday morning'],
                ['Calendar checked', 'Thursday 10:30 free with Dr Lee'],
                ['Appointment booked', 'Thursday 10:30, confirmation sent'],
                ['Handover to a person', 'Insurance question needs staff'],
              ].map(([t, d], i) => (
                <li key={t} className="pulse-seq flex gap-3" style={{ ['--i' as string]: i } as CSSProperties}>
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${
                      i === 4 ? 'border-accent bg-accent text-bg' : 'border-accent/50 bg-accent-soft text-accent'
                    }`}
                  >
                    {i === 4 ? <UserRound size={11} /> : <Check size={11} strokeWidth={2.4} />}
                  </span>
                  <span>
                    <span className="block font-medium">{t}</span>
                    <span className="block text-ink/70">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className={`${frame} p-4`}>
            <div className="flex items-center justify-between gap-3">
              <Label>CRM record created</Label>
              <Chip tone="good">Saved</Chip>
            </div>
            <dl className="mt-2">
              <Kv k="Contact" v="New patient (sample)" />
              <Kv k="Source" v="WhatsApp" />
              <Kv k="Interest" v="Teeth cleaning" />
              <Kv k="Preferred time" v="Thursday morning" />
              <Kv k="Appointment" v="Thursday 10:30 · Dr Lee" />
              <Kv k="Open question" v="Insurance cover → staff" />
            </dl>
          </div>
        </div>
      </div>
      <Caption>Illustrative interface · sample data · not a shipped product</Caption>
    </div>
  )
}

/* --------------------------------------------------------------------- Sales */

function LeadCard({ name, role, score, active = false }: { name: string; role: string; score: number; active?: boolean }) {
  return (
    <div
      className={`rounded-lg border p-2.5 text-xs ${
        active ? 'border-accent bg-accent-soft' : 'border-ink/15 bg-raised'
      }`}
    >
      <p className="font-medium text-ink">{name}</p>
      <p className="text-ink/70">{role}</p>
      <p className="mt-1.5 flex items-center gap-1.5 text-ink/70">
        <span aria-hidden="true" className="h-1 flex-1 overflow-hidden rounded-full bg-ink/15">
          <span className="block h-full rounded-full bg-accent" style={{ width: `${score}%` }} />
        </span>
        Fit {score}
      </p>
    </div>
  )
}

export function SalesComposition() {
  const cols: Array<[string, Array<[string, string, number, boolean?]>]> = [
    ['New', [['Orbit Supplies', 'Head of Operations', 58]]],
    ['Researched', [['Harbourline Freight', 'Sales Director', 82, true], ['Northgate Foods', 'Procurement lead', 64]]],
    ['Contacted', [['Maple & Co', 'Founder', 71]]],
    ['Meeting', [['Quayside Labs', 'COO', 77]]],
  ]
  return (
    <div role="group" aria-label="Illustrative AI sales agent interface with sample data">
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="grid content-start gap-4 lg:col-span-6">
        <div className={`${frame} p-4`}>
          <Label>Pipeline · sample leads</Label>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {cols.map(([title, leads]) => (
              <div key={title} className="grid content-start gap-2">
                <p className="text-[11px] font-medium text-ink/75">
                  {title} <span className="text-ink/50">{leads.length}</span>
                </p>
                {leads.map(([n, r, s, a]) => (
                  <LeadCard key={n} name={n} role={r} score={s} active={a} />
                ))}
              </div>
            ))}
          </div>
        </div>
<div className={`${frame} p-4`}>
            <Label>CRM activity</Label>
            <ul className="mt-2 grid gap-1.5 text-xs text-ink/80">
              <li>Brief created and linked to the account</li>
              <li>Score recorded with its reasons</li>
              <li>Draft prepared, not sent</li>
              <li>Meeting slots held tentatively</li>
            </ul>
          </div>
        </div>

        <div className="grid content-start gap-4 lg:col-span-6">
          <div className={`${frame} p-4`}>
            <div className="flex items-center justify-between gap-3">
              <Label>Lead brief · Harbourline Freight</Label>
              <Chip tone="accent">Sample score: fit 82</Chip>
            </div>
            <ul className="mt-3 grid gap-2 text-[13px]">
              {[
                ['Regional freight forwarder, handles import bookings by email', 'Company website'],
                ['Existing contact opened the pricing page last week', 'CRM history'],
                ['Hiring two dispatch coordinators', 'Public job listing'],
              ].map(([t, s]) => (
                <li key={t} className="flex items-start justify-between gap-3">
                  <span className="text-ink">{t}</span>
                  <Chip>{s}</Chip>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid gap-1.5 text-[11px] text-ink/75" aria-label="Score breakdown, illustrative">
              {[['Industry fit', 90], ['Company size', 75], ['Recent activity', 80]].map(([k, v]) => (
                <div key={k as string} className="flex items-center gap-2">
                  <span className="w-28 shrink-0">{k}</span>
                  <span aria-hidden="true" className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/15">
                    <span className="block h-full rounded-full bg-accent/80" style={{ width: `${v}%` }} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={`${frame} p-4`}>
            <div className="flex items-center justify-between gap-3">
              <Label>Follow-up draft</Label>
              <Chip tone="warn">
                <Clock size={11} aria-hidden="true" /> Awaiting rep approval
              </Chip>
            </div>
            <div className="mt-3 rounded-lg border border-ink/15 bg-bg/60 p-3 text-[13px] leading-relaxed">
              <p className="text-ink/70">Subject: Quick question on import bookings</p>
              <p className="mt-1.5 text-ink">
                Hi Sam, I saw your team is growing the dispatch desk. Teams like yours often spend
                time retyping booking emails into the TMS. Would a 20-minute call on Thursday help?
              </p>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Chip tone="accent">Approve and send</Chip>
              <Chip>Edit</Chip>
              <Chip>Reject</Chip>
              <span className="ml-auto text-[11px] text-ink/70">Proposed: Thu 11:00 or 15:00</span>
            </div>
          </div>

          
        </div>
      </div>
      <Caption>Illustrative interface · sample data · not a shipped product</Caption>
    </div>
  )
}

/* --------------------------------------------------------------------- Voice */

const WAVE = [5, 9, 14, 8, 18, 24, 12, 20, 28, 16, 10, 22, 30, 18, 9, 14, 26, 20, 11, 7, 15, 23, 12, 8, 17, 21, 10, 6]

export function VoiceComposition() {
  return (
    <div role="group" aria-label="Illustrative AI voice agent interface with sample data">
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="grid content-start gap-4 lg:col-span-7">
        <div className={`${frame} p-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-accent-soft text-accent ring-1 ring-accent/40">
                <Phone size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold leading-tight">Incoming call · Sample Salon</p>
                <p className="text-[11px] text-ink/70">00:41 · AI assistant answering (sample)</p>
              </div>
            </div>
            <Chip tone="accent">Live (sample)</Chip>
          </div>

          <div aria-hidden="true" className="mt-4 flex h-16 items-center justify-center gap-[3px] rounded-lg border border-ink/10 bg-bg/60 px-3">
            {WAVE.map((h, i) => (
              <span
                key={i}
                className="wave-bar block w-[3px] rounded-full bg-accent/80"
                style={{ height: `${h + 8}px`, ['--d' as string]: i * 47 } as CSSProperties}
              />
            ))}
          </div>

          <div className="mt-4 grid gap-2.5 text-[13px] leading-snug">
            {[
              ['agent', 'Hello, you’ve reached Sample Salon. I’m an AI assistant. How can I help?'],
              ['caller', 'I’d like to book a haircut for Friday afternoon.'],
              ['agent', 'Friday 15:00 is free. Shall I book that, and what name should I use?'],
              ['caller', 'Yes please, it’s for Maya.'],
              ['agent', 'Booked: Maya, Friday 15:00. I’ll text a confirmation. Anything else?'],
            ].map(([who, text], i) => (
              <p key={i} className={who === 'agent' ? '' : 'pl-6 text-ink/90'}>
                <span className={`${mono} mr-2 ${who === 'agent' ? 'text-accent' : 'text-ink/60'}`}>
                  {who === 'agent' ? 'Agent' : 'Caller'}
                </span>
                {text}
              </p>
            ))}
          </div>
          <Caption>Sample transcript · no microphone or voice service is used here</Caption>
        </div>
<div className={`${frame} p-4`}>
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-accent" aria-hidden="true" />
              <Label>Hand over to staff when</Label>
            </div>
            <ul className="mt-2 grid gap-1.5 text-xs text-ink/80">
              <li>The caller asks for a person</li>
              <li>A complaint or an urgent matter is mentioned</li>
              <li>The request is outside the listed intents</li>
            </ul>
            <p className="mt-3 text-[11px] text-ink/70">
              The agent discloses that it is an AI assistant at the start of every call.
            </p>
          </div>
        </div>

        <div className="grid content-start gap-4 lg:col-span-5">
          <div className={`${frame} p-4`}>
            <Label>Understanding</Label>
            <dl className="mt-2">
              <Kv k="Intent" v={<Chip tone="accent">Book appointment</Chip>} />
              <Kv k="Service" v="Haircut" />
              <Kv k="Preferred time" v="Friday afternoon" />
              <Kv k="Slot checked" v="Friday 15:00 free" />
              <Kv k="Result" v={<Chip tone="good">Booked</Chip>} />
            </dl>
          </div>
          <div className={`${frame} p-4`}>
            <Label>Call summary</Label>
            <p className="mt-2 text-[13px] leading-relaxed text-ink">
              New booking for Maya, haircut, Friday 15:00. Confirmation text sent. No follow-up
              needed.
            </p>
          </div>
          
        </div>
      </div>
      <Caption>Illustrative interface · sample data · not a shipped product</Caption>
    </div>
  )
}

/* ------------------------------------------------------------------- Support */

export function SupportComposition() {
  const tickets: Array<[string, string, string, boolean?]> = [
    ['Where is my order 1042?', 'Order status', 'Resolved by agent', true],
    ['Can I return the blue jacket?', 'Returns', 'Resolved by agent'],
    ['My parcel arrived damaged', 'Complaint', 'Escalated to a person'],
    ['Question about my invoice', 'Billing', 'Waiting for staff'],
  ]
  return (
    <div role="group" aria-label="Illustrative AI customer support agent interface with sample data">
      <div className="grid gap-5 lg:grid-cols-12">
        <div className={`${frame} p-4 lg:col-span-4`}>
          <Label>Support inbox · sample</Label>
          <ul className="mt-3 grid gap-2">
            {tickets.map(([t, c, s, a]) => (
              <li
                key={t}
                className={`rounded-lg border p-2.5 text-xs ${a ? 'border-accent bg-accent-soft' : 'border-ink/15 bg-raised'}`}
              >
                <p className="font-medium text-ink">{t}</p>
                <p className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <Chip>{c}</Chip>
                  <span className={s.startsWith('Escalated') ? 'text-accent' : 'text-ink/70'}>{s}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid content-start gap-4 lg:col-span-8">
          <div className={`${frame} p-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label>Ticket · Where is my order 1042?</Label>
              <Chip>Classified: order status</Chip>
            </div>
            <p className="mt-3 rounded-lg border border-ink/15 bg-bg/60 p-3 text-[13px] text-ink">
              Hi, I ordered a week ago and haven’t had any update. Where is order 1042?
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[
                ['Shipping policy · delivery times', 'Standard delivery is 3 to 5 working days.'],
                ['Order system · order 1042', 'Dispatched Tuesday; carrier shows out for delivery.'],
              ].map(([src, text]) => (
                <div key={src} className="rounded-lg border border-ink/15 bg-raised p-2.5 text-xs">
                  <p className={`${mono} text-accent`}>Retrieved · {src}</p>
                  <p className="mt-1 text-ink/85">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-accent/30 bg-accent-soft p-3 text-[13px]">
              <p className="text-ink">
                Hi, order 1042 was dispatched on Tuesday and is out for delivery today. Here is the
                tracking link. Let me know if it hasn’t arrived by tonight.
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-accent">
                <Check size={13} aria-hidden="true" /> Resolved by agent · source cited
              </p>
            </div>
          </div>

          <div className={`${frame} p-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Label>Ticket · My parcel arrived damaged</Label>
              <Chip tone="warn">
                <UserRound size={11} aria-hidden="true" /> Escalated to a person
              </Chip>
            </div>
            <dl className="mt-2">
              <Kv k="Why escalated" v="Complaint and a possible refund" />
              <Kv k="Context attached" v="Order, delivery photo, history" />
              <Kv k="Suggested reply" v="Apology and replacement options" />
              <Kv k="Decision" v="Refund or replacement needs staff approval" />
            </dl>
          </div>
        </div>
      </div>
      <Caption>Illustrative interface · sample data · not a shipped product</Caption>
    </div>
  )
}

/* ------------------------------------------------------------------- Browser */

export function BrowserComposition() {
  const rows: Array<[string, string, string, boolean?]> = [
    ['INV-2031', '12 Sep', '1,240.00', true],
    ['INV-2044', '19 Sep', '860.50', true],
    ['INV-2050', '27 Sep', '2,115.00'],
    ['INV-2063', '03 Oct', '540.00'],
  ]
  return (
    <div role="group" aria-label="Illustrative AI browser agent interface with sample data">
      <div className="grid gap-5 lg:grid-cols-12">
        <div className={`${frame} overflow-hidden lg:col-span-7`}>
          <div className="flex items-center gap-3 border-b border-ink/10 bg-raised px-3 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-ink/25" />
              <span className="size-2.5 rounded-full bg-ink/25" />
              <span className="size-2.5 rounded-full bg-ink/25" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-md border border-ink/15 bg-bg/70 px-3 py-1 font-mono text-[11px] text-ink/80">
              portal.example.com/orders
            </span>
            <Chip tone="accent">Sandboxed</Chip>
          </div>
          <div className="relative p-4">
            <p className="text-sm font-semibold">Supplier portal · Orders</p>
            <p className="text-[11px] text-ink/70">Task: collect Q3 invoice details (authorised, sample)</p>
            <table className="mt-3 w-full text-left text-xs">
              <thead>
                <tr className={`${mono} text-ink/60`}>
                  <th className="py-1.5 font-normal">Invoice</th>
                  <th className="py-1.5 font-normal">Date</th>
                  <th className="py-1.5 text-right font-normal">Amount</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([n, d, a, hi]) => (
                  <tr key={n} className="border-t border-ink/10">
                    <td className="py-2 text-ink">{n}</td>
                    <td className="py-2 text-ink/80">{d}</td>
                    <td className={`py-2 text-right ${hi ? 'text-accent' : 'text-ink/80'}`}>
                      <span className={hi ? 'rounded bg-accent-soft px-1.5 py-0.5' : ''}>{a}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <span
              aria-hidden="true"
              className="cursor-sim pointer-events-none absolute left-6 top-[7.2rem] size-3 rounded-full border-2 border-accent bg-accent/30"
            />
            <p className="mt-3 text-[11px] text-ink/70">Highlighted values are being extracted.</p>
          </div>
        </div>

        <div className="grid content-start gap-4 lg:col-span-5">
          <div className={`${frame} p-4`}>
            <Label>Task steps</Label>
            <ol className="mt-3 grid gap-2.5 text-[13px]">
              {[
                ['Signed in with a scoped account', 'done'],
                ['Opened Orders, applied the Q3 filter', 'done'],
                ['Extracted invoice number, date, amount', 'done'],
                ['Validated totals against purchase orders', 'done'],
                ['Submit report to finance system', 'wait'],
              ].map(([t, s]) => (
                <li key={t} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${
                      s === 'wait' ? 'border-accent bg-accent text-bg' : 'border-accent/50 bg-accent-soft text-accent'
                    }`}
                  >
                    {s === 'wait' ? <AlertTriangle size={11} /> : <Check size={11} strokeWidth={2.4} />}
                  </span>
                  <span className={s === 'wait' ? 'font-medium text-ink' : 'text-ink/90'}>{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-accent/40 bg-accent-soft p-3">
              <span className="text-xs text-ink">Approval needed before submitting</span>
              <span className="ml-auto flex gap-1.5">
                <Chip tone="accent">Approve</Chip>
                <Chip>Reject</Chip>
              </span>
            </div>
          </div>
          <div className={`${frame} p-4`}>
            <Label>Execution history</Label>
            <ul className="mt-2 grid gap-1.5 font-mono text-[11px] text-ink/80">
              <li>10:04:12 · opened login page</li>
              <li>10:04:15 · signed in (scoped account)</li>
              <li>10:04:21 · filter applied, 4 rows read</li>
              <li>10:04:27 · totals match purchase orders</li>
              <li>10:04:28 · paused for approval, screenshot saved</li>
            </ul>
          </div>
        </div>
      </div>
      <Caption>Illustrative interface · sample data · not a shipped product</Caption>
    </div>
  )
}

/* ----------------------------------------------------------------- Assistant */

export function AssistantComposition() {
  return (
    <div role="group" aria-label="Illustrative business assistant interface with sample data">
      <div className="grid gap-5 lg:grid-cols-12">
        <div className={`${frame} self-start p-4 lg:col-span-4`}>
          <div className="flex items-center gap-2">
            <Mail size={14} className="text-accent" aria-hidden="true" />
            <Label>Email triage · sample</Label>
          </div>
          <ul className="mt-3 grid gap-2 text-xs">
            {[
              ['Ms Chen', 'Contract renewal question', 'Needs reply', 'accent'],
              ['Finance', 'Supplier invoice for approval', 'Approval', 'warn'],
              ['Team lead', 'Weekly planning notes', 'FYI', 'plain'],
              ['Newsletter', 'Industry digest', 'Low priority', 'plain'],
            ].map(([from, subj, tag, tone]) => (
              <li key={subj} className="rounded-lg border border-ink/15 bg-raised p-2.5">
                <p className="flex items-center justify-between gap-2">
                  <span className="font-medium text-ink">{from}</span>
                  <Chip tone={tone as 'accent' | 'warn' | 'plain'}>{tag}</Chip>
                </p>
                <p className="mt-1 text-ink/75">{subj}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] text-ink/70">2 reply drafts ready for review</p>
        </div>

        <div className={`${frame} self-start p-4 lg:col-span-4`}>
          <Label>Calendar · today</Label>
          <ul className="mt-3 grid gap-2 text-xs">
            {[
              ['09:00', 'Team stand-up', false],
              ['10:30', 'Supplier call', false],
              ['11:00', 'Budget review', true],
              ['13:00', 'Lunch with partner', false],
            ].map(([t, e, c]) => (
              <li
                key={e as string}
                className={`flex items-center gap-3 rounded-lg border p-2.5 ${c ? 'border-accent bg-accent-soft' : 'border-ink/15 bg-raised'}`}
              >
                <span className="w-11 font-mono text-ink/70">{t}</span>
                <span className="text-ink">{e}</span>
                {c && <AlertTriangle size={13} className="ml-auto text-accent" aria-hidden="true" />}
              </li>
            ))}
          </ul>
          <p className="mt-3 rounded-lg border border-ink/15 bg-bg/60 p-2.5 text-[11px] text-ink/80">
            Clash: supplier call runs into the budget review. Proposed: move the review to 11:30.
          </p>
        </div>

        <div className="grid content-start gap-4 lg:col-span-4">
          <div className={`${frame} p-4`}>
            <Label>Morning briefing</Label>
            <p className="mt-2 text-[13px] leading-relaxed text-ink">
              Three things need you today: one contract question, one invoice approval and a calendar
              clash. Everything else can wait until Thursday.
            </p>
          </div>
          <div className={`${frame} p-4`}>
            <Label>Tasks and pending approvals</Label>
            <ul className="mt-3 grid gap-2 text-xs">
              {[
                ['Approve supplier invoice (draft prepared)', true],
                ['Send reply to Ms Chen (draft ready)', true],
                ['Move budget review to 11:30', true],
                ['Book Thursday travel', false],
              ].map(([t, p]) => (
                <li key={t as string} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`size-3.5 shrink-0 rounded border ${p ? 'border-accent' : 'border-ink/30'}`}
                  />
                  <span className="text-ink">{t}</span>
                  {p && <Chip tone="accent">Approve</Chip>}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${frame} flex items-center justify-between gap-3 p-4`}>
            <div>
              <Label>Weekly report</Label>
              <p className="mt-1 text-xs text-ink/80">Meetings, decisions and open items</p>
            </div>
            <Chip tone="good">Ready</Chip>
          </div>
        </div>
      </div>
      <Caption>Illustrative interface · sample data · not a shipped product</Caption>
    </div>
  )
}

export const COMPOSITIONS = {
  whatsapp: WhatsAppComposition,
  sales: SalesComposition,
  voice: VoiceComposition,
  support: SupportComposition,
  browser: BrowserComposition,
  assistant: AssistantComposition,
} as const
