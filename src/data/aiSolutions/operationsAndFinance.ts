import type { Solution } from './types'

/*
  Category 3: business and enterprise operations.
  The five industry workflows from the original demonstration are kept as
  `example` blocks on the solution they illustrate.
*/
export const OPERATIONS: Solution[] = [
  {
    id: 'workflow-automation',
    category: 'operations',
    name: 'Workflow automation',
    short: 'Workflow automation',
    maturity: 'established',
    summary:
      'Triggered, multi-step processes with conditions, API calls, retries and approval gates. AI is used where a step needs reading, judgement or writing, and ordinary code is used everywhere else.',
    problems: [
      'People move information between systems by hand',
      'Processes depend on one person’s knowledge',
      'Exceptions are handled by email and memory',
    ],
    tasks: [
      'Trigger a process from a form, message, file or schedule',
      'Branch on rules and AI classifications',
      'Call internal and third-party APIs',
      'Pause for approval and resume',
    ],
    integrations: [
      'Business systems through APIs and webhooks',
      'Databases and file storage',
      'Email, Slack and Microsoft Teams',
      'Workflow engines and queues',
      'Spreadsheets',
    ],
    businesses: 'Operations teams with repeatable processes that cross several tools.',
    customize: [
      'The process steps, rules and exceptions',
      'Which steps use AI and which use fixed logic',
      'Approvals, notifications and reporting',
    ],
    controls: [
      'Approval gates on steps that are hard to undo',
      'Role-based limits on what each step can change',
    ],
    reliability: [
      'Retries, timeouts and duplicate protection on every external call',
      'A run history, with alerts for stuck or failed processes',
    ],
    stages: [
      'A trigger: a form, a message, a file or a schedule',
      'Classifies the request and extracts what the process needs',
      'Calls the systems each step uses',
      'Rules decide the path; limits per role',
      'Approval at gated steps',
      'Process completed and recorded, exceptions listed',
    ],
  },
  {
    id: 'document-pdf-processing',
    category: 'operations',
    name: 'Document and PDF processing',
    short: 'Document and PDF processing',
    maturity: 'established',
    summary:
      'Reads invoices, forms, contracts and attachments, extracts the fields you need into your systems, checks them against rules and routes exceptions to a person.',
    problems: [
      'Details are retyped from documents into other systems',
      'Errors and omissions are found late',
      'Document backlogs grow at busy times',
    ],
    tasks: [
      'Extract fields from invoices, forms and emails',
      'Classify and split mixed document batches',
      'Check values against orders, policies or reference data',
      'Request missing documents and file the results',
    ],
    integrations: [
      'Email attachments and shared drives',
      'ERP and accounting software',
      'Claims, case or practice systems',
      'Document stores and OCR services',
      'Databases',
    ],
    businesses: 'Finance, insurance, logistics, legal and administration teams with document-heavy work.',
    customize: [
      'Document types, fields and validation rules',
      'Confidence thresholds for automatic filing',
      'Exception queues and reports',
    ],
    controls: [
      'Low-confidence or out-of-rule documents go to a person',
      'Original documents stay unchanged; extracted values are traceable to the page',
    ],
    reliability: [
      'Accuracy is measured on your own sample documents before launch and monitored afterwards',
      'Alerts when a new layout starts producing errors',
    ],
    stages: [
      'Documents arrive by email, upload or shared folder',
      'Reads and classifies each document, extracts fields',
      'Matches against orders, policies and records',
      'Validation rules; confidence thresholds',
      'A person reviews exceptions',
      'Clean data filed; exceptions listed',
    ],
    example: {
      label: 'Insurance',
      scenario: 'Claim file preparation',
      steps: [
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
  },
  {
    id: 'email-automation',
    category: 'operations',
    name: 'Email automation',
    short: 'Email automation',
    maturity: 'established',
    summary:
      'Reads shared inboxes, classifies and routes messages, drafts replies from approved templates and facts, and files attachments and data where they belong.',
    problems: [
      'Shared inboxes are triaged by hand',
      'Requests are lost or answered twice',
      'Attachments and details are copied between systems',
    ],
    tasks: [
      'Classify, prioritise and route incoming email',
      'Draft replies from templates and system data',
      'Extract request details into your tools',
      'Follow up when a reply is overdue',
    ],
    integrations: [
      'Gmail or Microsoft 365 shared mailboxes',
      'Helpdesk and ticketing',
      'CRM',
      'Order and booking systems',
      'Document storage',
    ],
    businesses: 'Operations, sales-support and service teams who work from shared inboxes.',
    customize: [
      'Categories, routing and priority rules',
      'Reply templates and tone',
      'Which messages may be answered automatically',
    ],
    controls: [
      'Drafts wait for approval unless a rule allows automatic replies for a defined category',
      'Messages about complaints, legal or payments always go to a person',
    ],
    reliability: [
      'Loop and duplicate-send protection',
      'Misrouted or overridden messages are tracked and used to tighten the rules',
    ],
    stages: [
      'A message lands in a shared inbox',
      'Classifies intent and extracts details',
      'Reads order, CRM and ticket data',
      'Allowed categories only; templates and limits',
      'A person approves drafts and sensitive replies',
      'Routed, answered or filed, with a record',
    ],
  },
  {
    id: 'recruitment-hr',
    category: 'operations',
    name: 'Recruitment and HR workflows',
    short: 'Recruitment and HR',
    maturity: 'maturing',
    summary:
      'Parses CVs against criteria the recruiter defines, prepares shortlists with the reasons, schedules interviews and keeps candidate records current. People make every hiring decision.',
    problems: [
      'Screening volume exceeds recruiter time',
      'Candidate records are inconsistent',
      'Scheduling takes many messages',
    ],
    tasks: [
      'Parse CVs and match them to written role criteria',
      'Prepare shortlists with reasons for each candidate',
      'Draft outreach and schedule interviews',
      'Answer routine HR policy questions from approved documents',
    ],
    integrations: [
      'Applicant tracking systems',
      'Email and calendars',
      'Job boards',
      'HR information systems',
      'Document storage',
    ],
    businesses: 'Recruiters, agencies and HR teams with high application volume.',
    customize: [
      'Criteria and how they are weighted',
      'Interview stages and communication templates',
      'Retention and data-handling rules',
    ],
    controls: [
      'No automated rejections; a recruiter decides every shortlist and outcome',
      'Criteria are written down and visible, and protected characteristics are excluded from matching',
    ],
    reliability: [
      'Each recommendation shows the evidence from the CV',
      'Match quality is reviewed against recruiter decisions on a sample',
    ],
    stages: [
      'Applications arrive in the tracking system or inbox',
      'Reads CVs and matches them to criteria',
      'Updates candidate records and calendars',
      'Criteria as written; no automated rejections',
      'A recruiter approves shortlists and outreach',
      'Shortlist ready and candidate records current',
    ],
    example: {
      label: 'Recruitment',
      scenario: 'Candidate screening',
      steps: [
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
  },
  {
    id: 'logistics-freight',
    category: 'operations',
    name: 'Logistics and freight automation',
    short: 'Logistics and freight',
    maturity: 'maturing',
    summary:
      'Reads booking emails and shipping documents, extracts shipment details, checks them against rate sheets, updates the transport system and drafts customer status messages. Dispatchers approve exceptions.',
    problems: [
      'Booking details arrive by email and PDF',
      'Status enquiries interrupt dispatchers',
      'Charge and weight mismatches are found late',
    ],
    tasks: [
      'Extract shipment details from emails and documents',
      'Check weights and charges against agreed rates',
      'Update the transport management system',
      'Draft customer status updates',
    ],
    integrations: [
      'Transport management systems',
      'Carrier portals and tracking',
      'Shared inboxes',
      'Accounting software',
      'WhatsApp or email for customer updates',
    ],
    businesses: 'Freight forwarders, brokers and carriers with email-driven operations.',
    customize: [
      'Rate sheets, tolerances and exception rules',
      'Document types and customer-specific formats',
      'Status message templates',
    ],
    controls: [
      'A dispatcher approves rate changes and exceptions',
      'Customer messages about delays or charges can require approval',
    ],
    reliability: [
      'Extraction is tested on your own documents',
      'Mismatches and unreadable documents are queued, never guessed',
    ],
    stages: [
      'A booking request arrives by email or document',
      'Reads documents and extracts shipment details',
      'Checks rate sheets and updates the transport system',
      'Rate and weight tolerances; allowed edits only',
      'A dispatcher approves exceptions and rate changes',
      'Record updated, customer informed, exceptions listed',
    ],
    example: {
      label: 'Logistics',
      scenario: 'Booking requests and shipment documents',
      steps: [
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
  },
  {
    id: 'real-estate',
    category: 'operations',
    name: 'Real estate automation',
    short: 'Real estate',
    maturity: 'maturing',
    summary:
      'Handles portal and website enquiries: qualifies them, matches listings, proposes viewing times and keeps the CRM current. Agents approve what is sent and decide on anything involving price or terms.',
    problems: [
      'Enquiries from many portals need quick replies',
      'Viewings take many messages to schedule',
      'CRM records trail behind conversations',
    ],
    tasks: [
      'Qualify enquiries by budget, area and timeline',
      'Match enquiries to suitable listings',
      'Propose viewing slots and send reminders',
      'Update the CRM and the pipeline report',
    ],
    integrations: [
      'Listing portals and website forms',
      'CRM',
      'Calendars',
      'WhatsApp, email and SMS',
      'Property-management software',
    ],
    businesses: 'Sales and rental agencies and property managers.',
    customize: [
      'Territories, listing rules and assignment',
      'Qualification questions',
      'Message templates and languages',
    ],
    controls: [
      'Agents approve outbound messages, and the agent never states prices or terms',
      'Assignment rules decide who follows up',
    ],
    reliability: [
      'Listing data is read from your system of record, not remembered',
      'Unmatched or unclear enquiries are routed to a person',
    ],
    stages: [
      'An enquiry arrives from a portal, form or message',
      'Reads the request and picks out budget, area and timeline',
      'Searches listings, checks calendars, updates the CRM',
      'Territory rules; no prices or terms',
      'An agent approves the outbound message',
      'Viewing proposed and the pipeline updated',
    ],
    example: {
      label: 'Real estate',
      scenario: 'Portal and website enquiries',
      steps: [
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
  },
  {
    id: 'business-reporting',
    category: 'operations',
    name: 'Business reporting and management intelligence',
    short: 'Reporting and management intelligence',
    maturity: 'established',
    summary:
      'Assembles recurring reports from your systems, explains what changed in plain language and answers management questions from live data. Figures come from the source systems, not from the model.',
    problems: [
      'Reports are assembled from several exports by hand',
      'Managers wait for answers to simple questions',
      'Numbers differ between reports',
    ],
    tasks: [
      'Build scheduled reports from live data',
      'Explain changes and outliers in plain language',
      'Answer ad-hoc questions with the query shown',
      'Distribute reports to the right people',
    ],
    integrations: [
      'Databases and data warehouses',
      'ERP, accounting and CRM systems',
      'Spreadsheets and BI tools',
      'Email and Slack',
      'Document storage',
    ],
    businesses: 'Management, finance and operations teams that report on a regular rhythm.',
    customize: [
      'Metrics, definitions and layouts',
      'Schedules and recipients',
      'Who can ask which questions of which data',
    ],
    controls: [
      'Access follows your existing data permissions',
      'Metric definitions are agreed once and reused, so numbers match',
    ],
    reliability: [
      'Numbers are computed by queries and reconciled to source totals',
      'Reports show data freshness and flag missing or late sources',
    ],
    stages: [
      'A schedule, or a manager’s question',
      'Interprets the question and explains the figures',
      'Runs approved queries on your systems',
      'Permissions respected; fixed metric definitions',
      'An owner signs off reports that go outside the team',
      'Report or answer delivered with its source queries',
    ],
  },
  {
    id: 'procurement-approvals',
    category: 'operations',
    name: 'Procurement and approval workflows',
    short: 'Procurement and approvals',
    maturity: 'maturing',
    summary:
      'Reads requests and invoices, matches them to orders and budgets, routes them to the right approver and posts approved entries. Spend limits and permissions are enforced in code.',
    problems: [
      'Requests wait in inboxes for approval',
      'Invoices and orders are matched by hand',
      'Spend limits are applied inconsistently',
    ],
    tasks: [
      'Capture purchase requests and invoices from email or forms',
      'Match them to purchase orders and budgets',
      'Route to approvers by amount and department',
      'Post approved entries to the accounting system',
    ],
    integrations: [
      'Accounting and ERP software',
      'Email and forms',
      'Slack or Microsoft Teams for approvals',
      'Supplier portals',
      'Document storage',
    ],
    businesses: 'Finance and operations teams with approval chains and supplier invoices.',
    customize: [
      'Approval thresholds and routing',
      'Matching rules and tolerances',
      'Reminders, escalation and reporting',
    ],
    controls: [
      'Approvers are set by rule and every approval is recorded with name and time',
      'The agent cannot approve or pay; it prepares and routes',
    ],
    reliability: [
      'Mismatches are listed with the reason, not silently corrected',
      'Audit trail of every request, match and decision',
    ],
    stages: [
      'A purchase request or invoice arrives',
      'Reads the request and matches it to orders and budgets',
      'Reads accounting data and finds the approver',
      'Spend limits and role permissions',
      'A manager approves anything above the limit',
      'Approved entries posted; the owner and finance notified',
    ],
    example: {
      label: 'Business operations',
      scenario: 'Invoices and internal requests',
      steps: [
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
  },
]

/*
  Category 4: financial operations and research. Deliberately limited to
  finance-function work. No trading, execution, backtesting or return claims.
*/
export const FINANCE: Solution[] = [
  {
    id: 'financial-research-agents',
    category: 'finance',
    name: 'Financial research agents',
    short: 'Financial research agents',
    maturity: 'maturing',
    summary:
      'Gathers filings, reports, news and internal data into structured briefs for analysts, with every figure linked to its source. They support human analysis and do not give investment advice.',
    problems: [
      'Analysts spend time collecting and formatting information',
      'Sources are hard to trace afterwards',
      'Monitoring many companies or suppliers by hand does not scale',
    ],
    tasks: [
      'Collect and summarise public filings and reports',
      'Extract figures into comparable tables',
      'Monitor named entities and sources for changes',
      'Draft briefs with citations for analyst review',
    ],
    integrations: [
      'Public filings and news sources',
      'Licensed data providers',
      'Internal document stores',
      'Spreadsheets and databases',
      'Email or Slack delivery',
    ],
    businesses: 'Finance teams, corporate development, credit and procurement analysts.',
    customize: [
      'Source lists and what counts as reliable',
      'Table and brief formats',
      'Monitoring schedules and alert rules',
    ],
    controls: [
      'An analyst reviews every brief before use',
      'Outputs are research material, not advice, and are labelled that way',
    ],
    reliability: [
      'Every figure carries its source, page and retrieval date',
      'Extractions are spot-checked against the originals',
    ],
    stages: [
      'A research question or monitoring list',
      'Reads filings and sources and extracts figures',
      'Public sources, licensed data and your documents',
      'Approved sources only; unverified items flagged',
      'An analyst reviews before anything is used',
      'Cited brief and comparison tables delivered',
    ],
  },
  {
    id: 'accounting-reconciliation',
    category: 'finance',
    name: 'Accounting and reconciliation automation',
    short: 'Accounting and reconciliation',
    maturity: 'established',
    summary:
      'Matches bank, ledger and invoice data, extracts details from supplier documents, prepares entries and lists the differences for an accountant to resolve.',
    problems: [
      'Reconciliation is repetitive and slow at month end',
      'Supplier invoices are keyed in by hand',
      'Differences are found late',
    ],
    tasks: [
      'Match transactions across bank, ledger and invoices',
      'Extract invoice data and propose coding',
      'Prepare journal entries for review',
      'List and explain unmatched items',
    ],
    integrations: [
      'Accounting software, for example Xero, QuickBooks or Tally',
      'Bank feeds and statements',
      'ERP',
      'Email and document storage',
      'Spreadsheets',
    ],
    businesses: 'Accounting firms and finance teams with high transaction or invoice volume.',
    customize: [
      'Matching rules and tolerances',
      'Chart-of-accounts coding rules',
      'Review queues and month-end reports',
    ],
    controls: [
      'An accountant approves postings, and the agent cannot release payments',
      'Rules for what posts automatically are written down and versioned',
    ],
    reliability: [
      'Totals are reconciled to source statements, and every proposed entry shows its evidence',
      'Unmatched items are listed with reasons rather than forced',
    ],
    stages: [
      'Bank lines, ledger entries and invoices arrive',
      'Matches records and proposes coding',
      'Reads accounting data and supplier documents',
      'Tolerances and coding rules; no payment release',
      'An accountant approves postings and exceptions',
      'Reconciled books and a list of open differences',
    ],
  },
  {
    id: 'finance-reporting-risk',
    category: 'finance',
    name: 'Finance reporting and risk dashboards',
    short: 'Reporting and risk dashboards',
    maturity: 'maturing',
    summary:
      'Consolidates operational finance data into dashboards and alerts: cash position, payables, receivables, spend against budget and policy exceptions. Figures come from your systems, with the calculation shown.',
    problems: [
      'Finance data sits in several systems',
      'Policy exceptions are found after the fact',
      'Leadership asks for numbers that take days to compile',
    ],
    tasks: [
      'Consolidate balances, payables and receivables',
      'Compare spend with budget and flag overruns',
      'Detect policy exceptions and unusual items for review',
      'Explain movements in plain language',
    ],
    integrations: [
      'Accounting and ERP software',
      'Bank and payment data',
      'Spreadsheets and BI tools',
      'Expense and procurement tools',
      'Email and Slack for alerts',
    ],
    businesses: 'Finance leaders and controllers who need timely, traceable numbers.',
    customize: [
      'Metrics, thresholds and dashboards',
      'Policy rules and escalation owners',
      'Report schedules and formats',
    ],
    controls: [
      'Access follows finance permissions, and flags go to a named owner',
      'Alerts inform decisions; they do not trigger payments or transfers',
    ],
    reliability: [
      'Each figure is reproducible from its query and reconciled to source totals',
      'Data freshness is shown, and late or missing feeds raise alerts',
    ],
    stages: [
      'Scheduled refresh of finance data',
      'Explains movements and spots exceptions',
      'Reads accounting, bank and expense data',
      'Read-only access; thresholds and policy rules',
      'The owner reviews flagged items',
      'Dashboard updated and alerts sent to owners',
    ],
  },
]
