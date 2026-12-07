/*
  Technology ecosystem for /services/mobile-app-development.

  Classification follows the approved plan (section 7) and must match the
  evidence on the page:
    portfolio      used in products we have shipped (on the web)
    infrastructure runs our own builds, hosting and delivery
    potential      an option we would propose; not presented as shipped work
  Android, Kotlin and React Native stay "potential" until CollectionOS evidence
  is approved. A `brand` key renders an approved official mark from the shared
  registry (src/data/brandAssets.ts); every other entry is a typography tile.
  Nothing here implies a partnership, endorsement or certification.
*/
export type TechBasis = 'portfolio' | 'infrastructure' | 'potential'

export type Tech = { name: string; role: string; basis: TechBasis; brand?: string }
export type TechGroup = { id: string; name: string; does: string; items: Tech[] }
/* Rows of the system map, from what users touch down to how it is operated. */
export type TechLayer = { id: string; label: string; groups: TechGroup[] }

export const TECH_BASIS: Record<TechBasis, { label: string; text: string }> = {
  portfolio: { label: 'Portfolio', text: 'Used in products we have shipped, on the web.' },
  infrastructure: { label: 'Infrastructure', text: 'Runs our own builds, hosting and delivery.' },
  potential: { label: 'Potential', text: 'An option we would propose for your app. Not presented as shipped work.' },
}

export const TECH = {
  eyebrow: 'Technology',
  title: 'The engineering ecosystem behind the app.',
  intro:
    'Chosen per project, not by habit. Each tool is labelled by how we know it: shipped in our portfolio, running our own infrastructure, or a proven option we would propose.',
  /* Required notices for marks named in text only (no logo shown). */
  textNotices: ['Redis is a registered trademark of Redis Ltd. Any rights therein are reserved to Redis Ltd.'],
  footnote:
    'Logos identify third-party technologies and are shown unmodified, from each owner’s official brand assets, under their published guidelines. No partnership, endorsement or certification is implied. Technologies without an approved logo are set in type.',
}

export const TECH_LAYERS: TechLayer[] = [
  {
    id: 'experience',
    label: 'Experience',
    groups: [
      {
        id: 'design',
        name: 'Product design',
        does: 'Flows, prototypes and design systems before a line of code.',
        items: [{ name: 'Figma', role: 'Design and prototyping', basis: 'potential', brand: 'figma' }],
      },
      {
        id: 'mobile',
        name: 'Mobile application development',
        does: 'Android, iOS or one shared codebase, chosen by what the app needs.',
        items: [
          { name: 'Android', role: 'Platform', basis: 'potential', brand: 'android' },
          { name: 'iOS', role: 'Platform', basis: 'potential' },
          { name: 'Kotlin®', role: 'Native Android', basis: 'potential', brand: 'kotlin' },
          { name: 'Swift', role: 'Native iOS', basis: 'potential' },
          { name: 'React Native', role: 'Cross-platform', basis: 'potential' },
          { name: 'Expo and EAS', role: 'EAS builds', basis: 'potential', brand: 'expo' },
          { name: 'Flutter', role: 'Cross-platform', basis: 'potential' },
        ],
      },
    ],
  },
  {
    id: 'core',
    label: 'Core',
    groups: [
      {
        id: 'backend',
        name: 'Backend and API development',
        does: 'Roles, business rules and real-time events behind every screen.',
        items: [
          { name: 'Node.js', role: 'API runtime', basis: 'portfolio' },
          { name: 'Next.js', role: 'APIs and admin', basis: 'portfolio' },
          { name: 'WebSocket', role: 'Real-time sync', basis: 'portfolio' },
          { name: 'Docker', role: 'Containers', basis: 'potential' },
        ],
      },
      {
        id: 'data',
        name: 'Databases and cloud infrastructure',
        does: 'Durable records, queues and hosting sized to the product.',
        items: [
          { name: 'PostgreSQL', role: 'Relational data', basis: 'portfolio' },
          { name: 'Supabase', role: 'Database and auth', basis: 'portfolio', brand: 'supabase' },
          { name: 'Redis®', role: 'Cache and queues', basis: 'infrastructure' },
          { name: 'Vercel', role: 'Hosting', basis: 'infrastructure', brand: 'vercel' },
          { name: 'AWS', role: 'Cloud', basis: 'infrastructure' },
          { name: 'Firebase', role: 'Mobile backend', basis: 'potential' },
        ],
      },
      {
        id: 'ai',
        name: 'AI models and intelligence',
        does: 'Assistants, extraction and routing, with cost and guardrails.',
        items: [
          { name: 'OpenAI', role: 'GPT models', basis: 'portfolio', brand: 'openai' },
          { name: 'Claude', role: 'Anthropic models', basis: 'portfolio' },
          { name: 'Gemini', role: 'Google models', basis: 'portfolio' },
        ],
      },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    groups: [
      {
        id: 'payments',
        name: 'Payments and subscriptions',
        does: 'Checkout, wallets and in-app plans.',
        items: [
          { name: 'Stripe', role: 'Payments', basis: 'potential' },
          { name: 'Razorpay', role: 'Payments, India', basis: 'potential' },
          { name: 'RevenueCat', role: 'Subscriptions', basis: 'potential' },
        ],
      },
      {
        id: 'maps',
        name: 'Maps and location services',
        does: 'Maps, routing and geofenced check-ins.',
        items: [
          { name: 'Mapbox', role: 'Maps and routing', basis: 'potential', brand: 'mapbox' },
          { name: 'Google Maps', role: 'Maps and places', basis: 'potential' },
        ],
      },
      {
        id: 'comms',
        name: 'Communication and notifications',
        does: 'Push, SMS and in-app messages that arrive on time.',
        items: [
          { name: 'OneSignal', role: 'Push and in-app', basis: 'potential' },
          { name: 'Twilio', role: 'SMS and voice', basis: 'potential' },
          { name: 'APNs and FCM', role: 'Native push', basis: 'potential' },
        ],
      },
    ],
  },
  {
    id: 'operations',
    label: 'Operations',
    groups: [
      {
        id: 'distribution',
        name: 'Application distribution',
        does: 'Source control, signed builds and store review.',
        items: [
          { name: 'GitHub', role: 'Source and CI', basis: 'infrastructure' },
          { name: 'Google Play', role: 'Store release', basis: 'potential' },
          { name: 'App Store', role: 'Store release', basis: 'potential' },
        ],
      },
      {
        id: 'monitoring',
        name: 'Monitoring and analytics',
        does: 'Crashes, performance and product usage after launch.',
        items: [
          { name: 'Sentry', role: 'Error tracking', basis: 'potential' },
          { name: 'Firebase Crashlytics', role: 'Crash reporting', basis: 'potential' },
        ],
      },
    ],
  },
]
