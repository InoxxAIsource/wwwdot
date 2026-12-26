/*
  Copy for /services/full-stack-development.

  Positioning: the engineering itself and the whole path of a product. Business
  systems by industry belong to Custom Software; subscription products belong to
  AI SaaS. No prices, delivery promises, performance figures or client claims.
*/
export const PAGE = {
  path: '/services/full-stack-development',
  title: 'Full-Stack Development Company',
  h1: 'Full-Stack Development',
  description: 'End-to-end software engineering: web applications, APIs, databases, real-time features, cloud delivery, security, modernisation and ongoing care.',
}

export const HERO = {
  headline: ['One team for', 'every layer.'],
  sub: 'We engineer web products from the button a user presses to the database row it changes and the pipeline that ships it, so nothing is lost between a front-end team, a back-end team and an infrastructure team.',
  primary: 'Discuss your build',
  secondary: 'Open the Engineering Studio',
}

export const OUTCOMES = {
  eyebrow: 'Why one team',
  title: 'Most defects live between the layers.',
  items: [
    { say: 'Decisions stay coherent.', why: 'The people who model the data also design the screen that reads it, so the two do not drift apart.' },
    { say: 'Problems are traced, not passed on.', why: 'A slow page is followed through browser, API and query by one team, without a handover in between.' },
    { say: 'Releases become routine.', why: 'Tests and deployment are built with the first feature, so shipping a change is not an event.' },
    { say: 'You can take it over.', why: 'One codebase, typed interfaces and written decisions make it readable to your own engineers.' },
  ],
}

export const SERVICES = {
  eyebrow: 'Engineering services',
  title: 'What we engineer, layer by layer.',
  layers: [
    {
      name: 'Interface',
      does: 'What people touch.',
      items: [
        { k: 'Full-stack web application development', v: 'Complete applications from data model to deployed interface.' },
        { k: 'Frontend engineering', v: 'Accessible, responsive React and Next.js interfaces with loading, empty and error states designed.' },
        { k: 'Progressive web applications', v: 'Installable web apps with offline support and notifications where the browser allows them.' },
      ],
    },
    {
      name: 'Server',
      does: 'What enforces the rules.',
      items: [
        { k: 'Backend engineering', v: 'Business logic, background jobs and scheduled work in Node.js or Python.' },
        { k: 'API development and integrations', v: 'Versioned REST APIs and webhooks, with retries and idempotency so a repeated request is harmless.' },
        { k: 'Real-time applications', v: 'Live dashboards, chat, presence and collaboration over WebSockets or server-sent events.' },
        { k: 'Payment integrations', v: 'Checkout, subscriptions, refunds and signed webhooks through established payment providers, so card data stays with them.' },
      ],
    },
    {
      name: 'Data and security',
      does: 'What must never be wrong.',
      items: [
        { k: 'Database architecture', v: 'PostgreSQL schemas, constraints, indexes, migrations and backup and restore.' },
        { k: 'Authentication and security', v: 'Sessions, social and single sign-on, role checks on the server, input validation, rate limits and secret handling.' },
      ],
    },
    {
      name: 'Platform and care',
      does: 'What keeps it running.',
      items: [
        { k: 'Cloud-native development', v: 'Containers, serverless functions, managed services and infrastructure described in code.' },
        { k: 'Microservices and scalable architecture', v: 'Services split where scale or team boundaries justify it, with queues and caching.' },
        { k: 'DevOps and CI/CD', v: 'Automated checks, preview environments, staged releases, monitoring and rollback.' },
        { k: 'Legacy system modernisation', v: 'Old systems replaced one part at a time while the business keeps using them.' },
        { k: 'Performance engineering and maintenance', v: 'Measure first, then fix queries, payloads and rendering; keep dependencies patched.' },
      ],
    },
  ],
  elsewhere: [
    { text: 'Need a CRM, ERP or industry system around your operations?', label: 'Custom Software Development', href: '/services/custom-software-development' },
    { text: 'Building a subscription product with AI features?', label: 'AI SaaS Development', href: '/services/ai-saas-development' },
  ],
}

export const SHAPE = {
  eyebrow: 'Architecture',
  title: 'As simple as it can be, split only where it pays.',
  intro: 'Microservices solve real problems and create others. We choose the shape from your load, team and release needs.',
  options: [
    { name: 'Modular monolith', when: 'Most new products and small teams.', gain: 'One deployment, simple transactions, fast to change.', cost: 'Everything scales and releases together.' },
    { name: 'Services where needed', when: 'One part has very different load, risk or release rhythm.', gain: 'That part scales and fails on its own.', cost: 'Network calls, queues and more to monitor.' },
    { name: 'Microservices', when: 'Several teams that must release independently.', gain: 'Clear ownership and independent scaling.', cost: 'Distributed data and real platform work.' },
  ],
  modern: {
    title: 'Modernising without a rewrite weekend',
    steps: [
      { k: 'Today', old: 100, v: 'The old system does everything. We map what it really does and add tests and monitoring around it.' },
      { k: 'In progress', old: 55, v: 'A router sends one capability at a time to new code. Each move can be reversed.' },
      { k: 'Done', old: 0, v: 'The old system is switched off once its last responsibility has moved and figures agree.' },
    ],
  },
}

export const PROCESS = {
  eyebrow: 'Development process',
  title: 'Shaped like the history of a healthy repository.',
  commits: [
    { ref: 'scope', name: 'Discovery', v: 'Users, load, constraints and existing code. You receive a written scope and a fixed figure for the first release.' },
    { ref: 'design', name: 'Architecture', v: 'Data model, API contract, security model and interface prototype, agreed before the build.' },
    { ref: 'feat', name: 'Build in small releases', v: 'Working software on a preview address every week or so. You steer by using it.' },
    { ref: 'test', name: 'Harden', v: 'Automated tests, access checks, load and accessibility checks, backups restored as a rehearsal.' },
    { ref: 'release', name: 'Launch', v: 'Staged release with monitoring and a rollback ready.' },
    { ref: 'chore', name: 'Maintain', v: 'Updates, incident response, performance work and the next features, or a documented handover.' },
  ],
}

export const WORK = {
  eyebrow: 'Selected work',
  title: 'Four products, four different front-to-back problems.',
  intro: 'Public projects from our work page, described as their pages describe them. No traffic, uptime or client figures are claimed.',
  items: [
    { name: 'GeoIQ', year: '2025', poster: '/posters/geoiq.jpg', problem: 'Model output into a product', shows: 'Probes AI models, scores brand visibility against competitors and shows which sources the answers come from.', tech: ['React', 'PostgreSQL', 'OpenAI'] },
    { name: 'FactoryOS', year: '2026', poster: '/posters/factory-os.jpg', problem: 'Live data on one screen', shows: 'Robotic assembly, computer vision and predictive maintenance coordinated in a single operational view.', tech: ['Next.js', 'IoT', 'Python', 'WebSocket'] },
    { name: 'YAP', year: '2025', poster: '/posters/yap.jpg', problem: 'A long task behind a simple input', shows: 'One typed word becomes a talking, lip-synced 3D character.', tech: ['React', 'Node.js', 'OpenAI'] },
    { name: 'VIVID', year: '2026', poster: '/posters/vivid.jpg', problem: 'Commerce with a designed front end', shows: 'Eyewear product pages with in-place colourway switching and campaign photography.', tech: ['Next.js', 'Shopify', 'GSAP'] },
  ],
}

export const FAQ_ITEMS = [
  { q: 'What does full-stack development include?', a: 'Data modelling, backend and API design, the frontend interface, authentication, deployment and monitoring, with one team responsible for how they fit together.' },
  { q: 'Which technologies do you use?', a: 'Commonly React, Next.js and TypeScript in the browser, Node.js or Python on the server, PostgreSQL for data and Vercel or AWS to run it. The choice is made per project.' },
  { q: 'Can you work with our existing codebase?', a: 'Yes. We start with a review of the code, data model and deployment, then tell you what to keep and what to replace.' },
  { q: 'Do we need microservices?', a: 'Often not at the start. A well-structured single application is cheaper to build and run. We split parts out when load, risk or team boundaries call for it.' },
  { q: 'Can you modernise a legacy system without downtime?', a: 'Usually by replacing it in stages, moving one capability at a time behind a router with a way back. Some database changes still need a planned maintenance window.' },
  { q: 'How do you secure applications?', a: 'Server-side permission checks, validated input, encrypted connections, managed secrets, rate limits, dependency updates and audit logs. Regulatory duties for your sector are agreed separately.' },
  { q: 'Do you provide maintenance after launch?', a: 'Yes. Monitoring, fixes, updates and performance work can continue with us, or we hand over with documentation.' },
  { q: 'Who owns the code?', a: 'Ownership is set out in the written agreement, together with the handover of the repository, documentation and infrastructure access.' },
]
