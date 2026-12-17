/*
  Rules behind the Business Software Studio: seven fictional companies, one
  engine. An action is checked for permission, then for the business rule, then
  applied, and every other system it would update is listed. Nothing leaves the
  browser.
*/
export type Layout = 'queue' | 'worklist' | 'board' | 'schedule' | 'console' | 'stock' | 'catalogue'
export type Rec = {
  id: string
  title: string
  note: string
  stage: number
  value?: number
  time?: string
  qty?: number
  reorder?: number
  docs?: boolean
  disputed?: boolean
  hour?: number
  driver?: string
  idChecked?: boolean
  dnc?: boolean
  captions?: boolean
  rights?: boolean
}
export type Event = { system: string; text: string }
export type Action = {
  id: string
  label: string
  perm: string
  from: number[]
  to?: number
  when?: (r: Rec) => boolean
  rule?: (r: Rec, role: string) => string | null
  patch?: (r: Rec) => Partial<Rec>
  events: (r: Rec) => Event[]
}
export type Industry = {
  id: string
  tab: string
  company: string
  layout: Layout
  noun: string
  stages: string[]
  roles: string[]
  perms: { id: string; label: string; roles: string[] }[]
  systems: string[]
  records: Rec[]
  actions: Action[]
}

export const money = (n: number) => '$' + n.toLocaleString('en-US')
const ev = (system: string, text: string): Event => ({ system, text })
export const APPROVAL_LIMIT = 10000

export const INDUSTRIES: Industry[] = [
  {
    id: 'insurance', tab: 'Insurance', company: 'Northgate Insurance', layout: 'queue', noun: 'claim',
    stages: ['Received', 'Assessed', 'Approved', 'Paid'],
    roles: ['Claims handler', 'Claims manager', 'Finance'],
    perms: [
      { id: 'assess', label: 'Request documents and assess', roles: ['Claims handler', 'Claims manager'] },
      { id: 'approve', label: 'Approve claims', roles: ['Claims handler', 'Claims manager'] },
      { id: 'pay', label: 'Release payment', roles: ['Finance'] },
    ],
    systems: ['Policy records', 'Documents', 'Customer email', 'Accounting'],
    records: [
      { id: 'CLM-1042', title: 'Water damage, shop unit', note: 'Policy active. Photos received, invoice missing.', stage: 0, value: 6400, docs: false },
      { id: 'CLM-1043', title: 'Vehicle collision', note: 'All documents in. Above handler limit.', stage: 1, value: 18200, docs: true },
      { id: 'CLM-1044', title: 'Stolen equipment', note: 'Police reference attached.', stage: 0, value: 3100, docs: true },
    ],
    actions: [
      { id: 'docs', label: 'Request invoice', perm: 'assess', from: [0], when: (r) => !r.docs, patch: () => ({ docs: true }), events: () => [ev('Customer email', 'Document request sent'), ev('Documents', 'Invoice filed against claim')] },
      { id: 'assess', label: 'Assess', perm: 'assess', from: [0], to: 1, rule: (r) => (r.docs ? null : 'Assessment needs the invoice. Request it first.'), events: () => [ev('Policy records', 'Cover and excess checked')] },
      { id: 'approve', label: 'Approve', perm: 'approve', from: [1], to: 2, rule: (r, role) => (r.value! > APPROVAL_LIMIT && role !== 'Claims manager' ? `Above the ${money(APPROVAL_LIMIT)} handler limit. A claims manager must approve.` : null), events: (r) => [ev('Customer email', 'Decision letter queued'), ev('Accounting', `Liability of ${money(r.value!)} recorded`)] },
      { id: 'pay', label: 'Release payment', perm: 'pay', from: [2], to: 3, events: (r) => [ev('Accounting', `Payment of ${money(r.value!)} posted`), ev('Policy records', 'Claim history updated')] },
    ],
  },
  {
    id: 'collections', tab: 'Debt collection', company: 'Ledgerline Recoveries', layout: 'worklist', noun: 'account',
    stages: ['To contact', 'Contacted', 'Promise to pay', 'Settled'],
    roles: ['Collector', 'Supervisor'],
    perms: [
      { id: 'contact', label: 'Contact and log outcomes', roles: ['Collector', 'Supervisor'] },
      { id: 'dispute', label: 'Resolve disputes', roles: ['Supervisor'] },
      { id: 'payment', label: 'Record payments', roles: ['Collector', 'Supervisor'] },
    ],
    systems: ['Dialer', 'SMS and email', 'Payments', 'Client reporting'],
    records: [
      { id: 'AC-7781', title: 'Retail account', note: 'Local time 14:00. No dispute.', stage: 0, value: 1280, hour: 14 },
      { id: 'AC-7782', title: 'Utility account', note: 'Debtor disputes the amount.', stage: 0, value: 940, hour: 11, disputed: true },
      { id: 'AC-7783', title: 'Finance account', note: 'Local time 22:00 for this debtor.', stage: 0, value: 4300, hour: 22 },
    ],
    actions: [
      { id: 'contact', label: 'Contact', perm: 'contact', from: [0], to: 1, rule: (r) => (r.disputed ? 'Contact is paused while the account is disputed.' : r.hour! < 8 || r.hour! >= 21 ? 'Outside the permitted 08:00 to 21:00 contact window (sample rule).' : null), events: () => [ev('Dialer', 'Call logged with outcome'), ev('SMS and email', 'Written follow-up queued')] },
      { id: 'resolve', label: 'Resolve dispute', perm: 'dispute', from: [0, 1], when: (r) => Boolean(r.disputed), patch: () => ({ disputed: false }), events: () => [ev('Client reporting', 'Dispute outcome shared with the creditor')] },
      { id: 'promise', label: 'Log promise to pay', perm: 'contact', from: [1], to: 2, events: (r) => [ev('Payments', `Payment link for ${money(r.value!)} created`), ev('SMS and email', 'Reminder scheduled')] },
      { id: 'paid', label: 'Record payment', perm: 'payment', from: [2], to: 3, events: (r) => [ev('Payments', `${money(r.value!)} received`), ev('Client reporting', 'Recovery added to the creditor statement')] },
    ],
  },
  {
    id: 'logistics', tab: 'Logistics', company: 'Coastline Freight', layout: 'board', noun: 'job',
    stages: ['Booked', 'Assigned', 'On route', 'Delivered'],
    roles: ['Dispatcher', 'Driver'],
    perms: [
      { id: 'assign', label: 'Assign and dispatch', roles: ['Dispatcher'] },
      { id: 'deliver', label: 'Confirm delivery', roles: ['Driver'] },
    ],
    systems: ['Maps', 'Customer tracking', 'Warehouse', 'Accounting'],
    records: [
      { id: 'JOB-311', title: 'Pallets to Riverside', note: '6 pallets, morning slot', stage: 0, value: 420 },
      { id: 'JOB-312', title: 'Cold chain, two drops', note: 'Temperature logged', stage: 1, value: 690, driver: 'Sam' },
      { id: 'JOB-313', title: 'Parts to Hill Works', note: 'Signature required', stage: 2, value: 210, driver: 'Ana' },
    ],
    actions: [
      { id: 'assign', label: 'Assign driver', perm: 'assign', from: [0], to: 1, patch: () => ({ driver: 'Lee' }), events: () => [ev('Maps', 'Route and arrival time calculated')] },
      { id: 'dispatch', label: 'Dispatch', perm: 'assign', from: [1], to: 2, events: () => [ev('Customer tracking', 'Tracking link sent'), ev('Warehouse', 'Load released from the bay')] },
      { id: 'deliver', label: 'Confirm delivery', perm: 'deliver', from: [2], to: 3, events: (r) => [ev('Customer tracking', 'Proof of delivery attached'), ev('Accounting', `Invoice of ${money(r.value!)} raised`)] },
    ],
  },
  {
    id: 'healthcare', tab: 'Healthcare', company: 'Elm Street Clinic', layout: 'schedule', noun: 'appointment',
    stages: ['Booked', 'Checked in', 'In consultation', 'Completed'],
    roles: ['Reception', 'Clinician'],
    perms: [
      { id: 'checkin', label: 'Book and check in', roles: ['Reception', 'Clinician'] },
      { id: 'clinical', label: 'Open clinical notes and consult', roles: ['Clinician'] },
    ],
    systems: ['Reminders', 'Patient record', 'Laboratory', 'Billing'],
    records: [
      { id: 'APT-1', title: 'Patient A · follow-up', note: 'Sample patient', stage: 2, time: '09:00' },
      { id: 'APT-2', title: 'Patient B · new visit', note: 'Sample patient', stage: 1, time: '09:30' },
      { id: 'APT-3', title: 'Patient C · review', note: 'Sample patient', stage: 0, time: '10:15' },
      { id: 'APT-4', title: 'Patient D · follow-up', note: 'Sample patient', stage: 0, time: '11:00' },
    ],
    actions: [
      { id: 'checkin', label: 'Check in', perm: 'checkin', from: [0], to: 1, events: () => [ev('Reminders', 'Pending reminder cancelled')] },
      { id: 'consult', label: 'Start consultation', perm: 'clinical', from: [1], to: 2, events: () => [ev('Patient record', 'Access logged with user and time')] },
      { id: 'notes', label: 'Open notes', perm: 'clinical', from: [1, 2, 3], events: () => [ev('Patient record', 'Notes viewed; access logged')] },
      { id: 'complete', label: 'Complete', perm: 'clinical', from: [2], to: 3, events: () => [ev('Laboratory', 'Test request sent'), ev('Billing', 'Visit added to the invoice run')] },
    ],
  },
  {
    id: 'realestate', tab: 'Real estate', company: 'Harbourview Estates', layout: 'board', noun: 'enquiry',
    stages: ['Enquiry', 'Viewing', 'Offer', 'Leased'],
    roles: ['Agent', 'Branch manager'],
    perms: [
      { id: 'manage', label: 'Arrange viewings and offers', roles: ['Agent', 'Branch manager'] },
      { id: 'sign', label: 'Issue leases', roles: ['Branch manager'] },
    ],
    systems: ['Property portals', 'Calendar', 'Identity checks', 'E-signature'],
    records: [
      { id: 'ENQ-55', title: '2-bed, Dock Road', note: 'From a portal listing', stage: 0, value: 1650 },
      { id: 'ENQ-56', title: 'Office suite, Mill Lane', note: 'Second viewing done', stage: 1, value: 3200 },
      { id: 'ENQ-57', title: '1-bed, Park Row', note: 'Offer accepted, ID pending', stage: 2, value: 1100, idChecked: false },
    ],
    actions: [
      { id: 'view', label: 'Book viewing', perm: 'manage', from: [0], to: 1, events: () => [ev('Calendar', 'Viewing booked for agent and applicant')] },
      { id: 'offer', label: 'Record offer', perm: 'manage', from: [1], to: 2, events: () => [ev('Property portals', 'Listing marked under offer')] },
      { id: 'id', label: 'Run ID check', perm: 'manage', from: [2], when: (r) => !r.idChecked, patch: () => ({ idChecked: true }), events: () => [ev('Identity checks', 'Check passed (simulated)')] },
      { id: 'lease', label: 'Issue lease', perm: 'sign', from: [2], to: 3, rule: (r) => (r.idChecked ? null : 'A lease cannot be issued before the identity check.'), events: () => [ev('E-signature', 'Lease sent for signature'), ev('Property portals', 'Listing withdrawn')] },
    ],
  },
  {
    id: 'callcentre', tab: 'Call centre', company: 'Brightline Support', layout: 'console', noun: 'call',
    stages: ['Queued', 'On call', 'Wrap-up', 'Closed'],
    roles: ['Agent', 'Team lead'],
    perms: [
      { id: 'call', label: 'Dial and log outcomes', roles: ['Agent', 'Team lead'] },
      { id: 'dnc', label: 'Edit the do-not-call list', roles: ['Team lead'] },
    ],
    systems: ['Telephony', 'CRM', 'Recordings', 'Callbacks'],
    records: [
      { id: 'CALL-1', title: 'R. Mensah', note: 'Asked about upgrading last week.', stage: 0 },
      { id: 'CALL-2', title: 'J. Ortiz', note: 'On the do-not-call list.', stage: 0, dnc: true },
      { id: 'CALL-3', title: 'P. Nair', note: 'Requested a callback this morning.', stage: 0 },
    ],
    actions: [
      { id: 'dial', label: 'Dial', perm: 'call', from: [0], to: 1, rule: (r) => (r.dnc ? 'Number is on the do-not-call list. The dialer will not place the call.' : null), events: () => [ev('Telephony', 'Call connected (simulated)'), ev('CRM', 'Customer history opened for the agent')] },
      { id: 'end', label: 'End call', perm: 'call', from: [1], to: 2, events: () => [ev('Recordings', 'Recording filed under the customer')] },
      { id: 'sale', label: 'Log: interested', perm: 'call', from: [2], to: 3, events: () => [ev('CRM', 'Opportunity created for sales')] },
      { id: 'later', label: 'Log: call back', perm: 'call', from: [2], to: 3, events: () => [ev('Callbacks', 'Callback scheduled with the same agent')] },
      { id: 'block', label: 'Add to do-not-call', perm: 'dnc', from: [0, 2, 3], when: (r) => !r.dnc, patch: () => ({ dnc: true }), events: () => [ev('Telephony', 'Number blocked for all campaigns')] },
    ],
  },
  {
    id: 'erp', tab: 'ERP and accounts', company: 'Tallyfield Supplies', layout: 'stock', noun: 'item',
    stages: ['In stock', 'PO raised', 'PO approved'],
    roles: ['Buyer', 'Finance', 'Warehouse'],
    perms: [
      { id: 'order', label: 'Raise purchase orders', roles: ['Buyer'] },
      { id: 'approve', label: 'Approve spending', roles: ['Finance'] },
      { id: 'receive', label: 'Receive goods', roles: ['Warehouse'] },
    ],
    systems: ['Purchasing', 'Supplier email', 'Warehouse', 'General ledger'],
    records: [
      { id: 'SKU-10', title: 'Steel brackets', note: 'Below reorder point', stage: 0, qty: 40, reorder: 100, value: 900 },
      { id: 'SKU-11', title: 'Sealant, 300 ml', note: 'Healthy stock', stage: 0, qty: 260, reorder: 120, value: 640 },
      { id: 'SKU-12', title: 'Safety gloves', note: 'Order waiting for approval', stage: 1, qty: 30, reorder: 80, value: 450 },
    ],
    actions: [
      { id: 'po', label: 'Raise PO', perm: 'order', from: [0], to: 1, rule: (r) => (r.qty! >= r.reorder! ? 'Stock is above the reorder point; no order is needed.' : null), events: (r) => [ev('Purchasing', `Purchase order for ${money(r.value!)} drafted`)] },
      { id: 'approve', label: 'Approve PO', perm: 'approve', from: [1], to: 2, events: () => [ev('Supplier email', 'Order sent to the supplier')] },
      { id: 'receive', label: 'Receive goods', perm: 'receive', from: [2], to: 0, patch: (r) => ({ qty: r.qty! + 200 }), events: (r) => [ev('Warehouse', '200 units added to stock'), ev('General ledger', `Debit Inventory ${money(r.value!)}`), ev('General ledger', `Credit Accounts payable ${money(r.value!)}`)] },
    ],
  },
  {
    id: 'ott', tab: 'OTT', company: 'Lantern Streaming', layout: 'catalogue', noun: 'title',
    stages: ['Draft', 'In review', 'Live'],
    roles: ['Editor', 'Publisher'],
    perms: [
      { id: 'edit', label: 'Prepare titles', roles: ['Editor', 'Publisher'] },
      { id: 'publish', label: 'Publish and withdraw', roles: ['Publisher'] },
    ],
    systems: ['Video delivery', 'Subscriptions', 'App catalogues', 'Viewer notifications'],
    records: [
      { id: 'T-01', title: 'The Long Tide', note: 'Drama · sample title', stage: 0, captions: false, rights: true },
      { id: 'T-02', title: 'Night Market', note: 'Series · sample title', stage: 1, captions: true, rights: true },
      { id: 'T-03', title: 'Glass Harbour', note: 'Film · rights window closed', stage: 1, captions: true, rights: false },
    ],
    actions: [
      { id: 'captions', label: 'Add captions', perm: 'edit', from: [0, 1], when: (r) => !r.captions, patch: () => ({ captions: true }), events: () => [ev('Video delivery', 'Caption track attached')] },
      { id: 'submit', label: 'Submit', perm: 'edit', from: [0], to: 1, events: () => [ev('Video delivery', 'Renditions prepared')] },
      { id: 'publish', label: 'Publish', perm: 'publish', from: [1], to: 2, rule: (r) => (!r.rights ? 'No current rights window for this title.' : !r.captions ? 'Captions are required before publishing.' : null), events: () => [ev('Subscriptions', 'Playback allowed for entitled plans'), ev('App catalogues', 'Listing updated on web, mobile and TV'), ev('Viewer notifications', 'Followers notified')] },
      { id: 'withdraw', label: 'Withdraw', perm: 'publish', from: [2], to: 1, events: () => [ev('Subscriptions', 'Playback stopped'), ev('App catalogues', 'Listing removed')] },
    ],
  },
]

export type Status = { ok: boolean; text: string }
export type Slice = { role: string; records: Rec[]; log: (Event & { ref: string })[]; status: Status | null }
export type State = Record<string, Slice>
const slice = (i: Industry): Slice => ({ role: i.roles[0], records: i.records, log: [], status: null })
export const initialState = (): State => Object.fromEntries(INDUSTRIES.map((i) => [i.id, slice(i)]))

export type Msg =
  | { type: 'role'; industry: string; role: string }
  | { type: 'act'; industry: string; record: string; action: string }
  | { type: 'reset'; industry: string }

export const industry = (id: string) => INDUSTRIES.find((i) => i.id === id)!
export const can = (i: Industry, role: string, perm: string) => i.perms.find((p) => p.id === perm)!.roles.includes(role)
export const available = (i: Industry, r: Rec) => i.actions.filter((a) => a.from.includes(r.stage) && (!a.when || a.when(r)))

export function reduce(state: State, m: Msg): State {
  const i = industry(m.industry)
  const s = state[i.id]
  const set = (next: Partial<Slice>): State => ({ ...state, [i.id]: { ...s, ...next } })
  if (m.type === 'reset') return set(slice(i))
  if (m.type === 'role') return set({ role: m.role, status: { ok: true, text: `Viewing as ${m.role}.` } })

  const r = s.records.find((x) => x.id === m.record)
  const a = r && available(i, r).find((x) => x.id === m.action)
  if (!r || !a) return set({ status: { ok: false, text: 'That step is not available for this record.' } })
  if (!can(i, s.role, a.perm)) return set({ status: { ok: false, text: `Refused: ${s.role} does not have permission to “${i.perms.find((p) => p.id === a.perm)!.label.toLowerCase()}”.` } })
  const blocked = a.rule?.(r, s.role)
  if (blocked) return set({ status: { ok: false, text: `Blocked: ${blocked}` } })

  const next: Rec = { ...r, ...a.patch?.(r), stage: a.to ?? r.stage }
  const events = a.events(r).map((e) => ({ ...e, ref: r.id }))
  const moved = a.to !== undefined ? ` Now: ${i.stages[a.to]}.` : ''
  return set({
    records: s.records.map((x) => (x.id === r.id ? next : x)),
    log: [...events.reverse(), ...s.log].slice(0, 12),
    status: { ok: true, text: `${a.label}: ${r.id}.${moved} ${events.length} system update${events.length > 1 ? 's' : ''}.` },
  })
}

export const report = (i: Industry, records: Rec[]) =>
  i.stages.map((stage, n) => {
    const at = records.filter((r) => r.stage === n)
    return { stage, count: at.length, value: at.reduce((t, r) => t + (r.value ?? 0), 0) }
  })
