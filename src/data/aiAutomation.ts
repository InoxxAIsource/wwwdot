/*
  Content for /ai-automation, the paid-traffic landing page.

  Rules this copy follows:
  - No testimonials, client names, metrics, revenue or business outcomes.
  - No security certifications or availability promises.
  - Example workflows are illustrations and are labelled as such.
  - Portfolio items are capability demonstrations, not described as paid client
    work. FactoryOS is deliberately absent until its status is confirmed.
  - Nothing about crypto, DeFi or trading.
*/

export const PAGE = {
  title: 'AI Automation & Custom AI Agent Development for Businesses',
  description:
    'Custom AI agents, intelligent automation and connected software systems engineered around the way your business operates. Custom projects typically start around $3,000.',
  path: '/ai-automation',
}

export const HERO = {
  eyebrow: 'AI automation and custom AI agent development',
  headline: ['Your business has workflows.', 'We engineer the intelligence.'],
  sub: 'Custom AI agents, intelligent automation and connected software systems engineered around the way your business operates.',
  note: 'Custom projects typically start around $3,000. We aim to respond within one business day.',
}

/* The hero panel: a static illustration of one workflow run. */
export const HERO_RUN = {
  title: 'Inbound enquiry triage',
  rows: [
    { stage: 'Business tools', text: 'Enquiry arrives in the shared inbox', state: 'done' },
    { stage: 'AI intelligence', text: 'Request read; budget and urgency extracted', state: 'done' },
    { stage: 'Rules and permissions', text: 'Routed to the account owner; no pricing sent', state: 'done' },
    { stage: 'Human approval', text: 'Draft reply waiting for sign-off', state: 'active' },
    { stage: 'Automated actions', text: 'CRM update and weekly report queued', state: 'pending' },
  ],
} as const

export const PROBLEMS = {
  eyebrow: 'The cost of manual work',
  title: 'Where your team’s hours go',
  intro:
    'Most operations teams are not short of effort. They are short of connections between the systems they already use.',
  items: [
    { title: 'Repetitive admin', text: 'The same steps, every day, by the same people.' },
    { title: 'Manual data entry', text: 'Details retyped from emails and PDFs into other systems.' },
    { title: 'Lead follow-up', text: 'Enquiries wait until someone notices them.' },
    { title: 'Support workload', text: 'The same questions answered by hand, crowding out the hard ones.' },
    { title: 'Reporting', text: 'Weekly reports assembled from five exports and a spreadsheet.' },
    { title: 'Document processing', text: 'Invoices, forms and contracts read line by line.' },
    { title: 'CRM updates', text: 'The CRM is only as current as someone’s memory.' },
    { title: 'Research and analysis', text: 'Hours spent gathering what a system could assemble.' },
    { title: 'Disconnected tools', text: 'Each system holds one part of the picture.' },
    { title: 'Copy and paste between systems', text: 'People acting as the integration layer.' },
  ],
  closing:
    'None of this needs a bigger team. It needs a system that does the routine work and hands people the decisions.',
}

export const CAPABILITIES = {
  eyebrow: 'What we build',
  title: 'Systems that do the work, inside limits you set',
  intro:
    'Each system is scoped to a real process, connected to the tools you already use, and built so a person can see what it did and why.',
  featured: [
    {
      icon: 'Bot',
      title: 'AI agents',
      text: 'Software that reads a request, uses your tools and completes a defined task. Its actions are limited by rules enforced outside the model, so a prompt cannot talk it past them.',
      use: ['Triage and route inbound requests', 'Prepare responses for review', 'Carry out multi-step tasks across systems'],
    },
    {
      icon: 'Workflow',
      title: 'Workflow automation',
      text: 'Triggered, multi-step processes with conditions, API calls and approval gates on anything that is hard to undo.',
      use: ['Event or schedule triggers', 'Conditional logic and retries', 'Approval before irreversible steps'],
    },
  ],
  standard: [
    { icon: 'MessageSquare', title: 'Internal AI copilots', text: 'Assistants for your own team, grounded in company data and limited by role.' },
    { icon: 'Search', title: 'Research and intelligence systems', text: 'Gather, compare and summarise sources into structured, cited reports.' },
    { icon: 'BookOpen', title: 'Knowledge assistants (RAG)', text: 'Answers drawn from your documents, with the source shown rather than recalled from memory.' },
  ],
  compact: [
    { icon: 'Filter', title: 'Lead qualification agents', text: 'Capture and score enquiries against your criteria, then route them.' },
    { icon: 'FileText', title: 'Document processing', text: 'Extract fields from invoices, forms and emails into your systems, with checks.' },
    { icon: 'BarChart3', title: 'Reporting and decision support', text: 'Scheduled reports and dashboards assembled from live systems.' },
    { icon: 'LayoutDashboard', title: 'Custom SaaS and internal tools', text: 'Complete products and admin systems with AI built in, when a script is no longer enough.' },
  ],
}

export const STAGES = [
  'Business tools',
  'AI intelligence',
  'Rules and permissions',
  'Human approval',
  'Automated actions and reporting',
] as const

export type WorkflowExample = {
  id: string
  industry: string
  scenario: string
  stages: [string, string, string, string, string]
  output: { title: string; lines: string[] }
}

export const WORKFLOW = {
  eyebrow: 'How it works',
  title: 'Your tools stay. An intelligence layer joins them.',
  intro:
    'We build around the systems you already run. The AI reads and decides within rules, people approve what matters, and the result lands back in your tools.',
  disclaimer: 'Illustrative example workflows. They show the pattern, not a client deployment.',
  examples: [
    {
      id: 'logistics',
      industry: 'Logistics',
      scenario: 'Booking requests and shipment documents',
      stages: [
        'Shared inbox, TMS, carrier documents',
        'Reads emails and documents; extracts shipment details',
        'Checks against rate sheets; flags weight or charge mismatches',
        'Dispatcher approves exceptions and rate changes',
        'Updates the TMS, drafts the customer status email, compiles the exceptions report',
      ],
      output: {
        title: 'Daily exceptions report',
        lines: [
          'Shipments with weight or charge mismatches, awaiting dispatcher review',
          'Customer status updates sent after approval',
          'Queries escalated to a person',
        ],
      },
    },
    {
      id: 'real-estate',
      industry: 'Real estate',
      scenario: 'Portal and website enquiries',
      stages: [
        'Listing portals, website forms, CRM, calendar',
        'Reads each enquiry; picks out budget, area and timeline',
        'Assigns by agent territory; never states prices or terms',
        'Agent approves the outbound message',
        'Updates the CRM, proposes viewing slots, compiles the pipeline report',
      ],
      output: {
        title: 'Weekly pipeline report',
        lines: [
          'New enquiries by source and agent',
          'Enquiries waiting for a reply',
          'Viewings proposed and confirmed',
        ],
      },
    },
    {
      id: 'insurance',
      industry: 'Insurance',
      scenario: 'Claim file preparation',
      stages: [
        'Claim forms, policy system, email attachments',
        'Summarises documents and checks the file for completeness',
        'Reads policy data; routes by claim type and role',
        'An adjuster makes every coverage decision',
        'Requests missing documents, updates the claim file, keeps an audit trail',
      ],
      output: {
        title: 'Claims readiness summary',
        lines: [
          'Files complete and ready for review',
          'Files waiting on missing documents',
          'Decisions recorded with who made them and when',
        ],
      },
    },
    {
      id: 'recruitment',
      industry: 'Recruitment',
      scenario: 'Candidate screening',
      stages: [
        'Applicant tracking system, inbox, job boards',
        'Parses CVs against criteria the recruiter defines',
        'Applies the criteria as written; no automated rejections',
        'Recruiter approves shortlists and outreach',
        'Updates candidate records, sends approved messages, compiles the pipeline report',
      ],
      output: {
        title: 'Role pipeline report',
        lines: [
          'Candidates shortlisted for each role, with the reasons',
          'Outreach awaiting approval',
          'Roles with no suitable candidates yet',
        ],
      },
    },
    {
      id: 'operations',
      industry: 'Business operations',
      scenario: 'Invoices and internal requests',
      stages: [
        'Accounting software, spreadsheets, internal chat',
        'Reads invoices and requests; matches them to orders',
        'Applies spend limits and role permissions',
        'A manager approves anything above the limit',
        'Posts approved entries, notifies the owner, compiles the weekly operations report',
      ],
      output: {
        title: 'Weekly operations report',
        lines: [
          'Items processed without intervention',
          'Items held for approval, with the reason',
          'Mismatches between invoices and orders',
        ],
      },
    },
  ] as WorkflowExample[],
}

export const INTEGRATIONS = {
  eyebrow: 'Integrations',
  title: 'Connected to the systems you already run',
  intro:
    'We do not ask you to replace your CRM or move your data. The system connects to what exists.',
  groups: [
    { name: 'Communication', items: ['Email', 'WhatsApp Business API', 'Slack', 'Microsoft Teams'] },
    { name: 'Business systems', items: ['CRM', 'ERP and accounting', 'Helpdesk', 'Applicant tracking'] },
    { name: 'Data', items: ['SQL and NoSQL databases', 'Spreadsheets', 'File storage', 'Data warehouses'] },
    { name: 'Platforms and APIs', items: ['REST and GraphQL APIs', 'Webhooks', 'Message queues', 'MCP servers'] },
    { name: 'Productivity', items: ['Google Workspace', 'Microsoft 365', 'Calendars', 'Document stores'] },
    { name: 'Payments', items: ['Stripe', 'Razorpay', 'PayPal', 'Subscription billing'] },
    { name: 'Custom', items: ['Internal dashboards', 'Legacy backends', 'Third-party SaaS APIs', 'Bespoke systems'] },
  ],
  note: 'These are examples, not a list of partners. Whether a system can be connected depends on the API or export it offers, and we confirm that in discovery.',
}

export const INDUSTRIES = {
  eyebrow: 'Use cases by industry',
  title: 'The same pattern, applied to your sector',
  intro: 'Practical examples of where the work tends to sit, and where a person stays in charge.',
  note: 'Illustrative examples of how the approach applies. They are not client deployments.',
  items: [
    { name: 'Logistics and freight', workflow: 'Read booking emails and documents, extract shipment details, update the transport system, draft status replies.', checkpoint: 'A dispatcher approves rate and exception changes.' },
    { name: 'Real estate', workflow: 'Qualify portal enquiries, match them to listings, propose viewing slots, keep the CRM current.', checkpoint: 'An agent approves outbound messages.' },
    { name: 'Recruitment', workflow: 'Parse CVs against the recruiter’s criteria, build shortlists, keep candidate records up to date.', checkpoint: 'A recruiter makes every shortlist and rejection decision.' },
    { name: 'Call centres and BPO', workflow: 'Summarise calls, tag outcomes, draft follow-ups, flag phrases for review.', checkpoint: 'A team lead reviews everything flagged.' },
    { name: 'Insurance', workflow: 'Check claim files for completeness, summarise documents, request what is missing.', checkpoint: 'An adjuster makes every coverage decision.' },
    { name: 'Property management', workflow: 'Triage tenant requests, route them to vendors, track work orders, report to owners.', checkpoint: 'A manager approves spend above a set limit.' },
    { name: 'Ecommerce', workflow: 'Answer order-status queries, reconcile returns, flag stock and listing issues.', checkpoint: 'Staff approve refunds outside policy.' },
    { name: 'Professional services', workflow: 'Triage client requests, prepare documents from templates, chase timesheets and invoices.', checkpoint: 'A partner approves anything sent to a client.' },
  ],
}

export const PROOF = {
  eyebrow: 'Relevant work',
  title: 'Capability demonstrations',
  intro:
    'Systems from the wwwdot.dev portfolio that show the building blocks behind automation: agents that use tools, a layer that connects existing systems, visible reasoning, and research that cites its sources.',
  note: 'Figures shown inside these demonstrations are sample data. Client names and results are not shown.',
  items: [
    {
      slug: 'sales-engineer',
      name: 'Sales Engineer',
      kind: 'Live public demo',
      image: '/proof/sales-engineer.jpg',
      width: 1086,
      height: 547,
      text: 'An agent that qualifies a business problem, retrieves grounded facts, calls tools and designs a concrete system during the conversation. Every stage and tool call appears in an activity panel as it happens.',
      shows: ['Lead qualification', 'Retrieval before answering', 'Tool calls with a visible log'],
      href: '/aiagent',
      cta: 'Try the demo',
      external: true,
    },
    {
      slug: 'orchestra',
      name: 'ORCHESTRA',
      kind: 'Case study',
      image: '/posters/orchestr.jpg',
      width: 960,
      height: 480,
      text: 'Several model providers behind one routing layer, with MCP servers exposing existing company tools and memory held outside any single model.',
      shows: ['Connecting existing systems', 'Model routing', 'Memory outside the model'],
      href: '/work/orchestra',
      cta: 'Read the case study',
    },
    {
      slug: 'orchestra-console',
      name: 'ORCHESTRA Console',
      kind: 'Case study',
      image: '/posters/ai-orchestra.jpg',
      width: 960,
      height: 464,
      text: 'A live view of an agent network where an operator inspects routing, reasoning traces and memory pressure instead of reconstructing failures from logs.',
      shows: ['Inspectable agent decisions', 'Traces on every hop', 'Operator visibility'],
      href: '/work/orchestra-console',
      cta: 'Read the case study',
    },
    {
      slug: 'geoiq',
      name: 'GeoIQ',
      kind: 'Case study',
      image: '/posters/geoiq.jpg',
      width: 960,
      height: 482,
      text: 'Queries AI assistants directly, scores a brand’s visibility against competitors and shows which sources the answers draw on.',
      shows: ['Research and intelligence', 'Scoring against a benchmark', 'Sources surfaced'],
      href: '/work/geoiq',
      cta: 'Read the case study',
    },
  ],
}

export const WHY_CUSTOM = {
  eyebrow: 'Custom or off the shelf',
  title: 'Why a custom system, not a generic AI tool',
  intro:
    'General tools are a good place to start. They stop being enough when the work depends on your data, your rules and your sign-off.',
  head: ['Off-the-shelf AI tools, typically', 'A custom system'],
  rows: [
    ['Workflow', 'Follows the tool’s generic flow', 'Built around your process and its exceptions'],
    ['Company data', 'Context pasted in by hand', 'Connected to your systems and documents'],
    ['Integrations', 'A fixed set of connectors', 'Your APIs, databases and internal tools'],
    ['Permissions', 'The same access for everyone', 'Actions and data scoped by role'],
    ['Approvals', 'Rarely built in', 'Human sign-off exactly where you want it'],
    ['Auditability', 'Limited history', 'Inputs, tool calls and outcomes recorded'],
    ['Scale', 'Priced and limited per seat', 'Designed for your volumes'],
    ['Ownership', 'A subscription you rent', 'You receive the source code and documentation'],
  ],
}

export const PROCESS_STEPS = [
  { n: '01', title: 'Discovery', line: 'We define the outcome, the systems involved and what ships first.' },
  { n: '02', title: 'Workflow mapping', line: 'Every step, exception and handover written down before any code.' },
  { n: '03', title: 'Prototype', line: 'A working slice of the workflow you can react to early.' },
  { n: '04', title: 'Build', line: 'Weekly demos of working software, not status reports.' },
  { n: '05', title: 'Integrations', line: 'Connected to your tools with scoped credentials and clear limits.' },
  { n: '06', title: 'Testing', line: 'Edge cases, failures and approval paths exercised on purpose.' },
  { n: '07', title: 'Production deployment', line: 'Launched with monitoring and a rollback path.' },
  { n: '08', title: 'Support', line: 'A support window after launch, then a handover or a retainer.' },
]

export const FIT = {
  eyebrow: 'Project fit',
  title: 'Who this is for',
  intro:
    'Typical custom projects start around $3,000. We scope and quote after a discovery call, and we talk to anyone with a genuine project, whatever the size.',
  good: [
    'A repeated process that costs real hours every week',
    'Systems with an API or export we can connect to',
    'Someone who owns the process and can answer questions',
    'A project budget that typically starts around $3,000',
  ],
  other: [
    'A basic chat widget for a page',
    'A process nobody has defined yet. We can map it first.',
    'Ideas without access to the underlying systems or data',
  ],
  shapes: [
    { title: 'One workflow first', text: 'The usual starting point. One process, built properly, then extended.' },
    { title: 'A connected system', text: 'Several workflows and integrations behind one operations layer.' },
    { title: 'Ongoing support', text: 'A support window after launch, with an optional retainer.' },
  ],
}

export const NEXT = {
  eyebrow: 'What happens next',
  title: 'From enquiry to a written scope',
  steps: [
    { title: 'You send the enquiry', text: 'Tell us what you want to automate. A few sentences is enough.' },
    { title: 'We reply', text: 'We aim to respond within one business day, usually with questions.' },
    { title: 'A short discovery call', text: 'We learn how the process runs today and what it touches.' },
    { title: 'A written scope and quote', text: 'A fixed scope and figure before any work begins.' },
  ],
}

export const FAQ_ITEMS = [
  {
    q: 'How much does a custom AI automation project cost?',
    a: 'Cost follows scope. Typical custom projects start around $3,000. We give a fixed scope and figure after a discovery call, before any work begins.',
  },
  {
    q: 'How long does it take?',
    a: 'It depends on the workflow and the systems involved. We commit to a timeline after discovery and show working software in regular demos, so progress is visible rather than reported.',
  },
  {
    q: 'Can you work with our existing systems?',
    a: 'Usually, yes. We connect through APIs, webhooks, database access or file exports. During discovery we confirm what each system exposes.',
  },
  {
    q: 'Do we need to replace our CRM or other software?',
    a: 'No. The aim is to add an automation layer around what you already run, not to replace it.',
  },
  {
    q: 'Can AI actions require human approval?',
    a: 'Yes. Approval steps are designed per workflow. A person signs off before anything that is hard to undo, and the limits sit in code and policy, outside the model.',
  },
  {
    q: 'Who owns the source code?',
    a: 'You do. Clients receive the full codebase with documentation, and ownership terms are written into the agreement.',
  },
  {
    q: 'Can we start with one workflow?',
    a: 'Yes, and we recommend it. One process built properly teaches more than a large plan, and it can be extended afterwards.',
  },
  {
    q: 'Do you provide ongoing support?',
    a: 'Yes. Projects include a support window after launch, and you can then take the system in-house or continue on a retainer.',
  },
  {
    q: 'What happens to our data?',
    a: 'That depends on the design. Before building, we document which data the system touches, who can access it and which model providers are involved. We sign an NDA before technical discussions if you prefer.',
  },
]
