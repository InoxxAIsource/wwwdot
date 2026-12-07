/*
  Content for /services/mobile-app-development (Phase 1).

  Claims rules (checked in tests/review):
  - CollectionOS is our own paid commercial project. It may be named; the
    client stays anonymous. No commercial amounts, client identity, screens or
    customer data. Text only until anonymised screenshots are approved.
  - Mobile delivery we can evidence: Android with React Native and Expo
    (CollectionOS). No claim of native Kotlin or native iOS delivery.
  - Other proof is web work and is labelled "Shipped on the web".
  - Store approval is decided by Google and Apple; we assist with release.
  - Ownership and support are "under the agreed terms" / "as agreed".
  - Nothing crypto-related is featured on this page.
  - Every app shown in the hero is fictional and labelled illustrative.
*/

export const PAGE = {
  title: 'Mobile App Development Services: Android, iOS and Cross-Platform',
  description:
    'Android, iOS and cross-platform apps engineered with the backend, AI features and admin dashboards behind them, from discovery to store release. Typically from $3,000.',
  path: '/services/mobile-app-development',
  serviceName: 'Mobile application development',
}

/* Approved wording, verbatim. */
export const PRICE_LINE =
  'Custom mobile app projects typically start from $3,000, depending on features, platforms, integrations and complexity.'
export const PRICE_NOTE = 'Smaller projects and uncertain budgets are welcome. The full scope determines the final quote.'

export const HERO = {
  keyword: 'Mobile App Development',
  display: 'More than an app.',
  displayAccent: 'A complete digital business.',
  lede: 'Android and iOS applications, engineered together with the backend, intelligent features and management systems your business runs on.',
  points: ['Android and iOS', 'Backend and APIs', 'Admin dashboards', 'AI features'],
}

/* 2. Platforms band: when we choose each route. */
export const PLATFORMS = {
  eyebrow: 'Android, iOS or both',
  title: 'The platform follows your users, not our habits.',
  items: [
    {
      name: 'Android',
      when: 'Your users are mostly on Android, or the app runs on company devices in the field.',
      note: 'Our shipped enterprise Android work is built with React Native and Expo.',
    },
    {
      name: 'iOS',
      when: 'Your customers are concentrated on iPhone, or a premium consumer experience comes first.',
      note: 'Planned around Apple’s review guidelines and current SDK requirements from the first sprint.',
    },
    {
      name: 'Cross-platform',
      when: 'You need Android and iOS from one codebase, one team and one release rhythm.',
      note: 'Our default for most products: React Native with Expo and EAS builds.',
    },
    {
      name: 'Native',
      when: 'The app depends on deep device features, heavy graphics or platform-only APIs.',
      note: 'Native modules or fully native builds are scoped where they are justified.',
    },
  ],
}

/* 3. What we build: an honest editorial index. */
export type Basis = 'shipped' | 'web' | 'potential'
export const BASIS_LABEL: Record<Basis, string> = {
  shipped: 'Shipped',
  web: 'Shipped on the web',
  potential: 'We can build',
}
export const BASIS_LEGEND: { basis: Basis; text: string }[] = [
  { basis: 'shipped', text: 'A mobile product we have delivered (CollectionOS).' },
  { basis: 'web', text: 'We have shipped this kind of product on the web.' },
  { basis: 'potential', text: 'Within our engineering scope; not presented as a delivery.' },
]

export type Category = { name: string; basis: Basis; evidence?: string }
export const BUILD = {
  eyebrow: 'What we build',
  title: 'Seventeen kinds of app, labelled honestly.',
  intro:
    'Each category says what we have actually shipped and what we can build. The labels matter more to us than a longer list.',
  groups: [
    {
      name: 'Platforms',
      items: [
        { name: 'Android application development', basis: 'shipped', evidence: 'CollectionOS' },
        { name: 'Cross-platform applications', basis: 'shipped', evidence: 'React Native, Expo' },
        { name: 'iOS application development', basis: 'potential' },
        { name: 'Native application development', basis: 'potential' },
      ],
    },
    {
      name: 'Business and industry',
      items: [
        { name: 'Enterprise and workforce apps', basis: 'shipped', evidence: 'CollectionOS' },
        { name: 'Logistics and field operations', basis: 'shipped', evidence: 'CollectionOS' },
        { name: 'E-commerce applications', basis: 'web', evidence: 'AUREN, VIVID' },
        { name: 'Real estate and hospitality', basis: 'web', evidence: 'AURA' },
        { name: 'Fintech and payment apps', basis: 'potential' },
        { name: 'Marketplace platforms', basis: 'potential' },
        { name: 'On-demand booking and delivery', basis: 'potential' },
        { name: 'OTT and streaming apps', basis: 'potential' },
        { name: 'Healthcare applications', basis: 'potential' },
        { name: 'Education and learning', basis: 'potential' },
      ],
    },
    {
      name: 'Products',
      items: [
        { name: 'Custom business applications', basis: 'shipped', evidence: 'CollectionOS' },
        { name: 'AI-powered mobile apps', basis: 'web', evidence: 'ORCHESTRA, GeoIQ, YAP' },
        { name: 'Mobile SaaS products', basis: 'web', evidence: 'ORCHESTRA, GeoIQ' },
      ],
    },
  ] as { name: string; items: Category[] }[],
  footnote: 'Healthcare and fintech work runs through licensed providers where regulation requires it. No compliance certification is claimed.',
}

/* 4. Proof: CollectionOS, text only. */
export const PROOF = {
  eyebrow: 'Proof',
  title: 'CollectionOS: field operations software for an enterprise client.',
  kicker: 'Commercial enterprise software · developed by wwwdot.dev',
  body: 'An Android field collector app connected to web management dashboards and a multi-tenant backend. Field teams record attendance with biometrics and work with live location; supervisors see who is where and what has been collected, with role-based access at every level of the organisation.',
  confidentiality: 'Built for an enterprise client whose name is withheld. Screens are not shown to protect client confidentiality.',
  capabilities: [
    'Android field collector app',
    'GPS and location tracking',
    'Biometric attendance',
    'Field operations',
    'Employee and workforce management',
    'Role-based access control',
    'Multi-tenant architecture',
    'Web management dashboards',
    'Backend APIs and reporting',
  ],
  stack: ['React Native', 'Expo', 'Expo EAS', 'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'AWS', 'Vercel', 'Google Maps'],
  web: {
    label: 'Also shipped on the web',
    items: [
      { name: 'FactoryOS', what: 'Real-time operations dashboards' },
      { name: 'ORCHESTRA Console', what: 'Live control consoles' },
      { name: 'AUREN and VIVID', what: 'Premium commerce front ends' },
      { name: 'ORCHESTRA, GeoIQ, YAP', what: 'AI features in production interfaces' },
    ],
  },
}

/* 5. How we work. */
export const PROCESS = {
  eyebrow: 'How we work',
  title: 'From first conversation to the store, and after.',
  steps: [
    { name: 'Discover', body: 'Goals, users, platforms and the systems the app must talk to.', get: 'Written scope, estimate and release plan' },
    { name: 'Design', body: 'Flows, interface design and a clickable prototype before any code.', get: 'A prototype you can try on a phone' },
    { name: 'Build', body: 'App, backend and admin dashboard in short iterations.', get: 'Test builds on your devices each iteration' },
    { name: 'Test', body: 'Real devices, offline and failure states, edge cases, performance.', get: 'Test notes and a fix list' },
    { name: 'Release', body: 'Store listings, privacy details and submission, prepared with you.', get: 'Release assistance for Google Play and the App Store' },
    { name: 'Support', body: 'Monitoring, OS and store requirement updates, new features.', get: 'Support as agreed' },
  ],
  terms: [
    {
      title: 'Store approval',
      text: 'We prepare and submit to Google Play and the App Store with you. Approval is decided by Google and Apple.',
    },
    {
      title: 'Ownership',
      text: 'Code, designs and project accounts are transferred under the agreed terms. We recommend publishing under your own developer accounts.',
    },
    {
      title: 'Engagement',
      text: 'Fixed-scope or phased, agreed in writing before the build starts.',
    },
  ],
}

/* 6. FAQ (matches the FAQPage schema). */
export const FAQ_ITEMS = [
  {
    q: 'How much does mobile app development cost?',
    a: `${PRICE_LINE} ${PRICE_NOTE} After a short discovery we send a written scope and estimate, so you know the cost before the build starts.`,
  },
  {
    q: 'Should we build for Android, iOS or both?',
    a: 'It depends on where your users are. Most products launch on both from one cross-platform codebase; internal field apps often start on Android because they run on company devices. We recommend a route during discovery.',
  },
  {
    q: 'Do you build native or cross-platform apps?',
    a: 'Our default is cross-platform with React Native and Expo, which is how our shipped Android work is built. Where an app needs deep device access or platform-only APIs, we scope native modules or a native build for that part.',
  },
  {
    q: 'Do you also build the backend and admin dashboard?',
    a: 'Yes. Most apps need an API, a database, authentication and a dashboard for the people running the business. We build them together with the app, typically with Next.js, TypeScript, Supabase or PostgreSQL, hosted on AWS or Vercel.',
  },
  {
    q: 'Can you publish the app to Google Play and the App Store?',
    a: 'We prepare store listings, privacy details and builds, and submit with you, planning for current requirements such as Google Play target API levels and Apple SDK versions. Approval is decided by Google and Apple, so it cannot be guaranteed by any developer.',
  },
  {
    q: 'Can you add AI features to a mobile app?',
    a: 'Yes: assistants, search, summarisation, document and image understanding, and agents that act through your systems with controls. For deeper agent work, see our AI Agent Development service.',
  },
  {
    q: 'Who owns the code and the app?',
    a: 'Code, designs and project accounts are transferred under the agreed terms. We recommend that the app is published under your own Google Play and Apple developer accounts.',
  },
  {
    q: 'Do you support the app after launch?',
    a: 'Yes, as agreed: monitoring, fixes, operating-system and store requirement updates, and new features in planned releases.',
  },
  {
    q: 'Can you take over or improve an existing app?',
    a: 'Yes. We start with a review of the code, architecture and release setup, then recommend whether to continue, refactor or rebuild parts of it.',
  },
]

/* 7. Brief builder options (local UI only; no analytics, no submission). */
export const BRIEF = {
  eyebrow: 'Optional',
  title: 'Sketch your app in four choices.',
  intro: 'Pick what applies and add it to your message. You can edit everything before sending.',
  categories: [
    'Enterprise or workforce',
    'E-commerce',
    'Streaming',
    'AI assistant',
    'Marketplace or booking',
    'Fintech',
    'Healthcare',
    'Education',
    'Something else',
  ],
  platforms: ['Android', 'iOS', 'Android and iOS', 'Not sure yet'],
  capabilities: [
    'Backend and APIs',
    'Admin dashboard',
    'AI features',
    'Payments',
    'GPS and maps',
    'Push notifications',
    'Offline support',
    'Streaming',
    'Authentication',
    'Deployment and store release',
  ],
  stages: ['Just an idea', 'Designs ready', 'Existing app to improve', 'Rebuild or take over'],
}
