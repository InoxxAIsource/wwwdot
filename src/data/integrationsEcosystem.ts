/*
  Integration ecosystem for /ai-automation.

  Each name carries one of three bases, and nothing else is claimed:

  portfolio       appears in our own public case studies or public demos
                  (ORCHESTRA, GeoIQ, VIVID, the Sales Engineer demo).
  infrastructure  technology we have development and infrastructure experience
                  with. This is NOT a claim of a specific previous AI-agent
                  integration for any client.
  potential       something we can connect to, depending on the API or export
                  it offers and on the scope of the project.

  Names are used only to say what can be connected. No official partnership,
  certification or endorsement is claimed. Official logos are used only for
  brands in brandAssets.ts, whose owners publish them for use; every other name
  is a typographic tile (see docs/brand-asset-inventory.md for the reasons).
*/

export type Basis = 'portfolio' | 'infrastructure' | 'potential'

export type EcosystemItem = {
  name: string
  basis: Basis
  what?: string
  /* Role label: model developer, inference provider, hosting, local tooling */
  kind?: string
  /* Key in brandAssets.ts. Without one the item is a typographic name tile. */
  brand?: string
}

export type EcosystemGroup = {
  id: string
  name: string
  short: string
  note: string
  items: EcosystemItem[]
}

import { MODEL_DEVELOPERS, MODEL_DISCLAIMER, MODEL_HOSTING, type ModelItem } from './modelEcosystem'

const fromModel = (m: ModelItem): EcosystemItem => ({ name: m.name, basis: m.basis, what: m.family, kind: m.kind, brand: m.brand })

export const BASIS_LABEL: Record<Basis, string> = {
  portfolio: 'Portfolio',
  infrastructure: 'Infrastructure',
  potential: 'Potential',
}

export const BASIS_LEGEND: { basis: Basis; text: string }[] = [
  { basis: 'portfolio', text: 'Demonstrated in our public portfolio projects.' },
  {
    basis: 'infrastructure',
    text: 'Development and infrastructure experience. Not a claim of a specific previous AI-agent integration.',
  },
  { basis: 'potential', text: 'A potential client integration, depending on API access and project scope.' },
]

const p = (name: string, what?: string): EcosystemItem => ({ name, basis: 'portfolio', what })
const i = (name: string, what?: string): EcosystemItem => ({ name, basis: 'infrastructure', what })
const o = (name: string, what?: string): EcosystemItem => ({ name, basis: 'potential', what })

export const ECOSYSTEM = {
  eyebrow: 'Integrations',
  title: 'Connected to the systems you already run',
  intro:
    'An agent is only as useful as the systems it can reach. Choose a category to see what we can connect to. We build around your tools; we do not ask you to replace them.',
  legend: `${MODEL_DISCLAIMER} Names describe what can be used, and official logos appear only where the owner publishes them for use. Everything else is set as a name.`,
  groups: [
    {
      id: 'models',
      name: 'AI models and intelligence',
      short: 'AI models',
      note: 'Provider-neutral by design: models can be routed, compared and swapped.',
      items: MODEL_DEVELOPERS.map(fromModel),
    },
    {
      id: 'hosting',
      name: 'Model hosting and inference infrastructure',
      short: 'Model hosting',
      note: 'Where models run: managed cloud hosting, inference providers, a gateway across many models, or locally for data that must stay in-house.',
      items: MODEL_HOSTING.map(fromModel),
    },
    {
      id: 'messaging',
      name: 'Communication and messaging',
      short: 'Messaging',
      note: 'WhatsApp is reached through an approved messaging provider, with opt-in and templates handled as the platform requires.',
      items: [
        o('WhatsApp Business Platform', 'Via a messaging provider'),
        o('Slack'),
        o('Microsoft Teams'),
        o('Telegram'),
        o('SMS gateways'),
        o('Website chat'),
      ],
    },
    {
      id: 'crm',
      name: 'Sales and CRM',
      short: 'Sales and CRM',
      note: 'Writes are limited to the fields and objects you approve.',
      items: [
        o('Salesforce'),
        o('HubSpot'),
        o('Zoho CRM'),
        o('Pipedrive'),
        o('Freshsales'),
        o('Zendesk'),
        o('Freshdesk'),
        o('Intercom'),
      ],
    },
    {
      id: 'telephony',
      name: 'Voice and telephony',
      short: 'Voice and telephony',
      note: 'Voice agents depend on your telephony provider’s API, your numbers and the call-consent rules in your countries.',
      items: [
        o('Twilio'),
        o('Vonage'),
        o('Telnyx'),
        o('Plivo'),
        o('SIP and PBX systems'),
        o('Call recording and transcripts'),
      ],
    },
    {
      id: 'email-productivity',
      name: 'Email and productivity',
      short: 'Email and productivity',
      note: 'Access is granted per mailbox and calendar, and sending can require approval.',
      items: [
        o('Google Workspace', 'Gmail, Calendar, Drive'),
        o('Microsoft 365', 'Outlook, Calendar, SharePoint'),
        o('Shared mailboxes'),
        o('Scheduling tools'),
        o('Notion'),
        o('Spreadsheets'),
      ],
    },
    {
      id: 'ecommerce',
      name: 'E-commerce',
      short: 'E-commerce',
      note: 'Catalogue, stock and order data are read live from your platform.',
      items: [
        p('Shopify'),
        o('WooCommerce'),
        o('BigCommerce'),
        o('Adobe Commerce'),
        o('Stripe'),
        o('Razorpay'),
        o('PayPal'),
        o('Shipping and carrier APIs'),
      ],
    },
    {
      id: 'data-cloud',
      name: 'Databases and cloud infrastructure',
      short: 'Data and cloud',
      note: 'Row-level access and read-only roles where the work allows. Deployed where you need it, including your own cloud account.',
      items: [
        p('PostgreSQL'),
        p('Supabase'),
        p('Vector memory', 'Embeddings and retrieval'),
        i('Redis', 'Caching, queues, rate limiting'),
        i('AWS'),
        i('Vercel'),
        o('MySQL'),
        o('MongoDB'),
        o('Google Cloud'),
        o('Microsoft Azure'),
        o('Data warehouses'),
        o('Docker and Kubernetes'),
      ],
    },
    {
      id: 'browser',
      name: 'Browser automation',
      short: 'Browser automation',
      note: 'For systems with no usable API. Run in a sandbox, with scoped access, approval checkpoints and a recorded history.',
      items: [
        o('Playwright'),
        o('Puppeteer'),
        o('Selenium'),
        o('Headless Chrome'),
        o('Sandboxed remote browsers'),
        o('Screenshot and DOM capture'),
      ],
    },
    {
      id: 'apis-mcp',
      name: 'APIs and MCP',
      short: 'APIs and MCP',
      note: 'MCP servers expose your tools to agents with permissions, limits and an audit log. Internal and legacy systems are connected through adapters.',
      items: [
        p('MCP servers', 'Model Context Protocol'),
        o('REST APIs'),
        o('GraphQL'),
        o('Webhooks'),
        o('OAuth and API keys'),
        o('Message queues'),
        o('ERP and accounting software'),
        o('Internal and legacy systems'),
      ],
    },
  ] as EcosystemGroup[],
}
