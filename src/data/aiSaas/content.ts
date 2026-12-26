/*
  Copy for /services/ai-saas-development.

  Rules: no client names, outcomes or revenue figures; no price for our work
  (none has been supplied for this page); delivery ranges are the ones already
  published on this URL; portfolio lines describe only what the public project
  pages show and never claim tenancy, billing or scale for them.
*/
export const PAGE = {
  path: '/services/ai-saas-development',
  title: 'AI SaaS Development Company',
  h1: 'AI SaaS Development',
  description: 'Custom AI SaaS development: multi-tenant architecture, subscription billing, roles, dashboards and AI features, from MVP to production and scale.',
}

export const HERO = {
  headline: ['Software your customers', 'pay for every month.'],
  sub: 'We design and engineer AI SaaS products end to end: the product people log in to, and the platform underneath that isolates each customer, bills them and knows what each one costs to serve.',
  primary: 'Plan your SaaS product',
  secondary: 'Try the Product Studio',
  points: ['Multi-tenant from the first schema', 'Billing and roles built in', 'AI cost tracked per customer'],
}

export const BENEFITS = {
  eyebrow: 'Why SaaS',
  title: 'What a well-built product changes for the business.',
  items: [
    { k: 'Revenue that renews', v: 'Subscriptions replace one-off project income. Renewal depends on the product staying useful, so usage is visible from the start.' },
    { k: 'One build, many customers', v: 'A shared platform means an improvement ships once and every account receives it, without a separate deployment per client.' },
    { k: 'Onboarding without a meeting', v: 'Sign-up, workspace creation, invitations and payment run by themselves, so a new customer does not wait for your team.' },
    { k: 'Margins you can see', v: 'AI features have a running cost. Metering it per customer shows which plans make money before the invoice from a model provider does.' },
    { k: 'A path to larger buyers', v: 'Roles, audit history, single sign-on and data separation are what procurement asks for. Designing for them early avoids a rebuild.' },
  ],
}

export const BUILD = {
  eyebrow: 'What we build',
  title: 'The product, and everything it stands on.',
  intro: 'Most of a SaaS product is not the headline feature. These are the parts we design and engineer.',
  columns: [
    {
      name: 'Products',
      items: [
        { k: 'Custom SaaS development', v: 'A product shaped around your market and pricing, rather than a template with your logo on it.' },
        { k: 'AI-powered SaaS', v: 'Summaries, drafting, search, classification and forecasting inside the workflow, with limits and review where the output matters.' },
        { k: 'Vertical SaaS', v: 'Software for one industry: its records, its vocabulary, its approval steps and the systems it already uses.' },
        { k: 'Enterprise platforms', v: 'Several teams and business units, delegated administration, audit history and integration with internal systems.' },
      ],
    },
    {
      name: 'Foundations',
      items: [
        { k: 'Multi-tenant architecture', v: 'Every query, file, job and cache entry scoped to a customer, with the isolation model chosen for your compliance needs.' },
        { k: 'Authentication', v: 'Email, social and passkey sign-in, two-factor, single sign-on for business customers and safe session handling.' },
        { k: 'Role-based access control', v: 'Roles and permissions checked on the server, not just hidden in the interface.' },
        { k: 'Subscription billing', v: 'Plans, seats, trials, usage charges, upgrades with proration, invoices and failed-payment handling.' },
      ],
    },
    {
      name: 'Surfaces',
      items: [
        { k: 'Dashboards and analytics', v: 'The numbers a customer acts on, with filters, exports and honest empty and loading states.' },
        { k: 'CRM and pipelines', v: 'Contacts, deals, stages, ownership and activity, built into the product or connected to the CRM you use.' },
        { k: 'APIs and webhooks', v: 'A versioned API, keys per customer, rate limits and events other systems can subscribe to.' },
        { k: 'Integrations', v: 'Payments, email, calendars, messaging, accounting and data imports, with retries and reconciliation.' },
      ],
    },
  ],
}

export const TENANCY = {
  eyebrow: 'Architecture',
  title: 'Decide how customers are separated before you write the second table.',
  intro: 'Changing the tenancy model later means moving live customer data. We settle it during architecture, against your compliance, scale and cost requirements.',
  models: [
    {
      id: 'shared',
      name: 'Shared database',
      how: 'All customers share tables. Every row carries a tenant ID, enforced by database row-level security as well as by the application.',
      fits: 'Self-serve products with many small accounts.',
      isolation: 2,
      cost: 1,
      effort: 1,
      watch: 'A missed filter is a data leak, so isolation is tested, not assumed.',
    },
    {
      id: 'schema',
      name: 'Schema per tenant',
      how: 'One database, a separate schema for each customer. Data is separated by structure; migrations run once per schema.',
      fits: 'Business customers who ask how their data is separated.',
      isolation: 3,
      cost: 2,
      effort: 2,
      watch: 'Migrations slow down as the number of schemas grows.',
    },
    {
      id: 'database',
      name: 'Database per tenant',
      how: 'Each customer has their own database, which can sit in a chosen region and be backed up or deleted on its own.',
      fits: 'Regulated or large enterprise accounts.',
      isolation: 4,
      cost: 4,
      effort: 3,
      watch: 'Provisioning, monitoring and upgrades must be automated from the start.',
    },
  ],
  path: {
    title: 'What every request passes through',
    steps: [
      { k: 'Identity', v: 'Who is this?' },
      { k: 'Tenant', v: 'Which customer’s data?' },
      { k: 'Permission', v: 'May this role do it?' },
      { k: 'Plan', v: 'Is it within their limits?' },
      { k: 'Service', v: 'Do the work, call the model.' },
      { k: 'Meter and audit', v: 'Record usage and who did what.' },
    ],
  },
}

export const DELIVERY = {
  eyebrow: 'From MVP to scale',
  title: 'Ship the smallest product someone will pay for, then harden what works.',
  stages: [
    { name: 'Discovery', time: 'Before any code', work: 'Buyer, job to be done, pricing idea, riskiest assumption and what the first release leaves out.', out: 'Scope, architecture outline and a fixed figure.' },
    { name: 'Design', time: 'Before build', work: 'Core flows as a clickable prototype, data model, tenancy and permission matrix.', out: 'Prototype and technical plan you can challenge.' },
    { name: 'MVP', time: 'Typically 4–8 weeks', work: 'Sign-up, workspaces, the one workflow that matters, billing and basic administration.', out: 'A product real customers can use and pay for.' },
    { name: 'Production', time: 'Full platform: typically 2–4 months', work: 'Roles, audit history, integrations, monitoring, backups, load and security checks, deployment pipeline.', out: 'A service you can operate and support.' },
    { name: 'Scale', time: 'Ongoing', work: 'Queues, caching, query tuning, per-tenant limits, cost controls on model calls and features driven by usage data.', out: 'Growth without a rewrite.' },
  ],
}

export const WORK = {
  eyebrow: 'Selected work',
  title: 'Products with accounts of their own questions to answer.',
  intro: 'Public projects from our work page. Each shows product engineering relevant to SaaS; we do not state their tenancy, billing or usage figures.',
  items: [
    { name: 'GeoIQ', year: '2025', kind: 'SaaS analytics product', poster: '/posters/geoiq.jpg', shows: 'Probes AI models, scores brand visibility against competitors and traces which sources the answers come from.', relevant: 'An AI result turned into a score a marketer can act on.', tech: 'React · PostgreSQL · OpenAI' },
    { name: 'ORCHESTRA', year: '2026', kind: 'AI platform', poster: '/posters/orchestr.jpg', shows: 'GPT, Claude, Gemini, Grok and DeepSeek behind one routing layer, with MCP servers and vector memory.', relevant: 'Model choice as configuration, which is how AI running cost stays adjustable.', tech: 'Next.js · MCP · OpenAI' },
    { name: 'ORCHESTRA Console', year: '2026', kind: 'Operator console', poster: '/posters/ai-orchestra.jpg', shows: 'Reasoning traces, token throughput and memory pressure on one live screen.', relevant: 'The administration and monitoring surface a running AI product needs.', tech: 'React · WebSocket · D3.js' },
    { name: 'QuantOS', year: '2026', kind: 'Research platform', poster: '/posters/quantos.jpg', shows: 'Visual strategy building, backtesting against a decade of tick history and an AI engine that reads results.', relevant: 'A dense professional workspace in the browser.', tech: 'React · WebSocket · Python' },
  ],
}

export const FAQ_ITEMS = [
  { q: 'How much does it cost to build an AI SaaS platform?', a: 'Cost follows scope: the number of roles, integrations, billing rules and how much the AI features have to do. We fix scope and figure after a discovery call, before work begins.' },
  { q: 'How long does an AI SaaS MVP take?', a: 'As a rough guide, not a guarantee, an AI SaaS MVP runs 4 to 8 weeks and a full platform 2 to 4 months. Regulated data, enterprise single sign-on or many integrations add time.' },
  { q: 'What is multi-tenant architecture?', a: 'One running product serves many customers, each of whom sees only their own data. It can be done with shared tables, a schema per customer or a database per customer, and the choice affects cost, isolation and how you upgrade.' },
  { q: 'Which billing models can you implement?', a: 'Flat subscriptions, per-seat, tiered, usage or credit based, and combinations of these, with trials, proration, invoices, taxes handled by the payment provider and recovery of failed payments.' },
  { q: 'How do you handle AI costs in a SaaS product?', a: 'Model usage is metered per customer from the start. Plan limits, caching, shorter context and routing simple work to cheaper models keep cost within what each plan charges.' },
  { q: 'Can you add AI features to our existing SaaS?', a: 'Yes. We look at your data model, permissions and billing first, so a new AI feature respects tenant boundaries and has a cost limit.' },
  { q: 'Can you take over an existing codebase?', a: 'Often, after a review of the code, data model and deployment. We tell you what can be kept and what should be replaced before quoting.' },
  { q: 'Do we own the code?', a: 'Code ownership, handover and documentation are set out in the written agreement for each project. Afterwards you can take it in-house or continue with us.' },
]

export const PROVES = 'Sample product, sample data. Plans and prices inside the Studio belong to the fictional product, not to our services. Nothing is stored or sent.'
