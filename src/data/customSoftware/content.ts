/*
  Copy for /services/custom-software-development.

  Rules: no client names, outcomes, certifications or prices; no delivery time
  is quoted because none is published for this service; portfolio lines say
  only what the public project pages show.
*/
export const PAGE = {
  path: '/services/custom-software-development',
  title: 'Custom Software Development Company',
  h1: 'Custom Software Development',
  description: 'Custom CRM, ERP, insurance, collections, logistics, healthcare, real estate, call centre, accounting and OTT software, built around how you work.',
}

export const HERO = {
  headline: ['Your business,', 'running as one system.'],
  sub: 'We design and build the software your company operates on: CRM, ERP and industry platforms that share the same records, follow your rules and connect to the tools you keep.',
  primary: 'Discuss your system',
  secondary: 'Open the Software Studio',
}

export const BENEFITS = {
  eyebrow: 'Why build',
  title: 'What changes when the work lives in one place.',
  rows: [
    { area: 'Customer information', before: 'Kept separately by sales, support and finance, and it disagrees.', after: 'One record, seen by each team according to its role.' },
    { area: 'Handing work over', before: 'By message, spreadsheet and memory.', after: 'The next person gets a task with everything attached.' },
    { area: 'Rules and approvals', before: 'Depend on who happens to be working.', after: 'Limits, approvals and blocks are applied by the system.' },
    { area: 'Knowing where you stand', before: 'A report assembled at month end.', after: 'Live figures, traceable to the records behind them.' },
    { area: 'Growing', before: 'More staff to copy data between tools.', after: 'New branches, products and markets added as configuration where possible.' },
    { area: 'Ownership', before: 'Per-user licences and a roadmap you do not control.', after: 'Code and data terms set in your agreement, changed when your business changes.' },
  ],
}

export const COVERAGE = {
  eyebrow: 'What we build',
  title: 'Business systems, by the job they do.',
  intro: 'Each is designed around your process. Most companies need two or three of these sharing one set of records, not twelve separate products.',
  items: [
    { name: 'Custom CRM', handles: 'Leads, accounts, pipelines, follow-ups, quotes and service history.', connects: 'Email, telephony, website forms, accounting.' },
    { name: 'ERP', handles: 'Purchasing, production, stock, orders, finance and approvals across departments.', connects: 'Suppliers, banks, shipping, existing databases.' },
    { name: 'Insurance software', handles: 'Quotes, policies, renewals, claims, documents and approval limits.', connects: 'Payment providers, document signing, carrier systems.' },
    { name: 'Debt collection', handles: 'Account worklists, contact rules, disputes, promises to pay and settlements.', connects: 'Dialer, SMS and email, payment links, client reporting.' },
    { name: 'Logistics', handles: 'Bookings, dispatch, driver tasks, proof of delivery and billing.', connects: 'Maps, carrier services, warehouse and accounting.' },
    { name: 'Healthcare', handles: 'Scheduling, patient records, clinical workflow and billing with strict access.', connects: 'Labs, reminders, insurers, health data standards.' },
    { name: 'Real estate', handles: 'Listings, enquiries, viewings, offers, leases and maintenance.', connects: 'Property portals, identity checks, e-signature.' },
    { name: 'Call centre and dialer', handles: 'Inbound and outbound queues, agent screen, call outcomes and do-not-call lists.', connects: 'Telephony carriers, CRM, recording storage.' },
    { name: 'Accounting', handles: 'Invoicing, ledgers, receivables, payables, tax settings and reconciliation.', connects: 'Bank feeds, payment providers, your accountant’s tools.' },
    { name: 'Inventory', handles: 'Stock across locations, reorder points, batches, transfers and counts.', connects: 'Barcode devices, online stores, purchasing.' },
    { name: 'OTT platforms', handles: 'Catalogue, rights windows, subscriptions, playback access and publishing.', connects: 'Video hosting and delivery, billing, app stores.' },
    { name: 'Business management', handles: 'The back office for a company that has outgrown spreadsheets: people, jobs, documents, money.', connects: 'Whatever you already use and want to keep.' },
  ],
  note: 'Regulated work such as healthcare, insurance, collections and calling is designed to the rules you operate under. We confirm those with you and your advisers; we do not certify legal compliance.',
}

export const DECIDE = {
  title: 'Build, buy or extend?',
  intro: 'We will tell you when an off-the-shelf product is the better choice.',
  options: [
    { name: 'Buy', when: 'Your process is standard and a mature product already fits it.', cost: 'Fast to start. Licences grow with headcount.' },
    { name: 'Extend', when: 'A product covers most of the work, and a few steps or integrations are your own.', cost: 'Lower build cost. Bounded by the vendor’s limits.' },
    { name: 'Build', when: 'The way you work is the advantage, or no product handles your rules and volumes.', cost: 'Higher first cost. You set the roadmap.' },
  ],
}

export const PROCESS = {
  eyebrow: 'How it runs',
  title: 'Replacing how a company works, without stopping it.',
  steps: [
    { name: 'Discovery', we: 'Walk through the real process with the people who do it, including the exceptions.', you: 'What must improve first, and what can wait.', out: 'Written scope and a fixed figure for the first release.' },
    { name: 'Blueprint', we: 'Data model, roles, integrations, screens and a clickable prototype.', you: 'Whether the prototype matches how your team works.', out: 'A plan you can challenge before code is written.' },
    { name: 'First release', we: 'Build the workflow that matters most, with working software shown regularly.', you: 'Priorities, as you see it working.', out: 'A system a pilot team uses on real work.' },
    { name: 'Migration and rollout', we: 'Move data with checks and counts, run old and new side by side, train users.', you: 'The switch-over date for each team.', out: 'The old tool retired when the figures agree.' },
    { name: 'Run and improve', we: 'Monitoring, backups, fixes and the next modules.', you: 'What the business needs next.', out: 'Documentation and code that another team could take over.' },
  ],
}

export const WORK = {
  eyebrow: 'Selected work',
  title: 'Demonstrations of the hard parts.',
  intro: 'These are public projects from our work page. None is a client’s CRM, ERP or insurance system; they show live operational screens, dense data and product engineering.',
  items: [
    { name: 'FactoryOS', year: '2026', poster: '/posters/factory-os.jpg', shows: 'An operational view coordinating robotic assembly, computer vision and predictive maintenance.', relevant: 'Many live sources on one screen for the people running the floor.' },
    { name: 'ORCHESTRA Console', year: '2026', poster: '/posters/ai-orchestra.jpg', shows: 'A live network an operator watches while work is routed between agents.', relevant: 'Tracing what a system did, and why, as it happens.' },
    { name: 'GeoIQ', year: '2025', poster: '/posters/geoiq.jpg', shows: 'Scores brand visibility in AI search against competitors and traces the sources.', relevant: 'Turning collected data into a figure a manager can act on.' },
    { name: 'QuantOS', year: '2026', poster: '/posters/quantos.jpg', shows: 'Strategy building, backtesting and analysis in one browser workspace.', relevant: 'A professional tool where a lot of detail has to stay readable.' },
  ],
}

export const FAQ_ITEMS = [
  { q: 'How much does custom software cost?', a: 'It depends on the number of workflows, roles, integrations and the data to be moved. After discovery we fix the scope and figure for the first release before building it.' },
  { q: 'How long does a CRM or ERP build take?', a: 'We release in stages so one team can start using it before the whole system is finished. The timeline is agreed after discovery, once the workflows and integrations are known.' },
  { q: 'Can you replace our current system without losing data?', a: 'We map and migrate the data, check record counts and totals, and can run both systems side by side until the figures agree. What can be moved depends on what your current system lets you export.' },
  { q: 'Can it connect to the tools we already use?', a: 'Usually, where they offer an API, webhooks or file exports. We check each integration during discovery and tell you where a vendor limits what is possible.' },
  { q: 'Do you work with companies outside your country?', a: 'Yes, we work remotely. Time-zone overlap, currencies, languages and where data must be stored are agreed at the start.' },
  { q: 'Who owns the software and the data?', a: 'Ownership of the software and data is set out in the written agreement, along with the handover of source code and documentation. We design your data to stay exportable.' },
  { q: 'How do you protect sensitive records?', a: 'Role-based access checked on the server, audit history, encrypted connections, backups and least-privilege access for our own team. Specific regulatory duties are agreed for your sector.' },
  { q: 'What happens after launch?', a: 'We can monitor, maintain and extend it, or hand it to your own team with documentation.' },
]
