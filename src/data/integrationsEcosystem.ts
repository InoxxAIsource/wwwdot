/*
  Integration ecosystem for /ai-automation.

  Everything here is a POTENTIAL integration: whether a system can be connected
  depends on the API or export it offers and on the scope of the project. Names
  are used only to say what we can connect to. No official partnership,
  certification or endorsement is claimed.

  `portfolio: true` marks items that appear in our own public case studies or
  public demonstrations (ORCHESTRA, GeoIQ, VIVID, the Sales Engineer demo). It
  does not mean any particular client uses it.
*/

export type EcosystemItem = { name: string; portfolio?: boolean }

export type EcosystemGroup = {
  id: string
  name: string
  note: string
  items: EcosystemItem[]
}

export const ECOSYSTEM = {
  eyebrow: 'Integrations',
  title: 'Connected to the systems you already run',
  intro:
    'An agent is only as useful as the systems it can reach. Select a group to see what we can connect to. We build around your tools; we do not ask you to replace them.',
  legend:
    'Marked items appear in our public portfolio. Everything else is a potential integration, depending on API access and project scope. Names are used only to describe what can be connected; no partnership or endorsement is implied.',
  groups: [
    {
      id: 'models',
      name: 'AI models',
      note: 'Provider-neutral by design: models can be routed, compared and swapped.',
      items: [
        { name: 'OpenAI', portfolio: true },
        { name: 'Anthropic Claude', portfolio: true },
        { name: 'Google Gemini', portfolio: true },
        { name: 'xAI Grok', portfolio: true },
        { name: 'DeepSeek', portfolio: true },
        { name: 'Mistral' },
        { name: 'Open-weight models' },
        { name: 'Private or self-hosted models' },
      ],
    },
    {
      id: 'messaging',
      name: 'Communication and messaging',
      note: 'WhatsApp is reached through an approved messaging provider, with opt-in and templates handled as the platform requires.',
      items: [
        { name: 'WhatsApp Business Platform (via a messaging provider)' },
        { name: 'Slack' },
        { name: 'Microsoft Teams' },
        { name: 'Telegram' },
        { name: 'SMS gateways' },
        { name: 'Website chat widgets' },
        { name: 'Email (SMTP and APIs)' },
      ],
    },
    {
      id: 'telephony',
      name: 'Telephony',
      note: 'Voice agents depend on your telephony provider’s API, your numbers and the call-consent rules in your countries.',
      items: [
        { name: 'Twilio' },
        { name: 'Vonage' },
        { name: 'Telnyx' },
        { name: 'Plivo' },
        { name: 'SIP trunks and PBX systems' },
        { name: 'Call recording and transcript storage' },
      ],
    },
    {
      id: 'crm',
      name: 'CRM and sales tools',
      note: 'Writes are limited to the fields and objects you approve.',
      items: [
        { name: 'HubSpot' },
        { name: 'Salesforce' },
        { name: 'Zoho CRM' },
        { name: 'Pipedrive' },
        { name: 'Freshsales' },
        { name: 'Helpdesk: Zendesk, Freshdesk, Intercom' },
      ],
    },
    {
      id: 'email-calendar',
      name: 'Email and calendars',
      note: 'Access is granted per mailbox and calendar, and sending can require approval.',
      items: [
        { name: 'Gmail and Google Workspace' },
        { name: 'Microsoft 365 and Outlook' },
        { name: 'Google Calendar' },
        { name: 'Outlook Calendar' },
        { name: 'Scheduling tools' },
        { name: 'Shared mailboxes' },
      ],
    },
    {
      id: 'ecommerce',
      name: 'E-commerce',
      note: 'Catalogue, stock and order data are read live from your platform.',
      items: [
        { name: 'Shopify', portfolio: true },
        { name: 'WooCommerce' },
        { name: 'BigCommerce' },
        { name: 'Adobe Commerce' },
        { name: 'Marketplace seller APIs' },
        { name: 'Payment providers: Stripe, Razorpay, PayPal' },
        { name: 'Shipping and carrier APIs' },
        { name: 'Affiliate network reporting' },
      ],
    },
    {
      id: 'databases',
      name: 'Databases',
      note: 'Row-level access and read-only roles where the work allows.',
      items: [
        { name: 'PostgreSQL', portfolio: true },
        { name: 'Supabase', portfolio: true },
        { name: 'Vector memory', portfolio: true },
        { name: 'MySQL' },
        { name: 'MongoDB' },
        { name: 'Data warehouses' },
        { name: 'Spreadsheets' },
      ],
    },
    {
      id: 'cloud',
      name: 'Cloud infrastructure',
      note: 'Deployed where you need it, including your own cloud account.',
      items: [
        { name: 'Vercel' },
        { name: 'AWS' },
        { name: 'Google Cloud' },
        { name: 'Microsoft Azure' },
        { name: 'Docker and Kubernetes' },
        { name: 'Secrets managers' },
        { name: 'Queues and schedulers' },
      ],
    },
    {
      id: 'apis-mcp',
      name: 'APIs and MCP',
      note: 'MCP servers expose your tools to agents with permissions, limits and an audit log.',
      items: [
        { name: 'MCP servers', portfolio: true },
        { name: 'REST APIs' },
        { name: 'GraphQL APIs' },
        { name: 'Webhooks' },
        { name: 'OAuth and API keys' },
        { name: 'Message queues' },
      ],
    },
    {
      id: 'enterprise',
      name: 'Internal enterprise software',
      note: 'Systems with poor or no APIs are connected through adapters, or through supervised browser agents.',
      items: [
        { name: 'ERP and accounting software' },
        { name: 'HR and applicant tracking systems' },
        { name: 'Ticketing and IT service tools' },
        { name: 'Document management' },
        { name: 'Single sign-on and directories' },
        { name: 'Legacy and bespoke systems' },
      ],
    },
  ] as EcosystemGroup[],
}
