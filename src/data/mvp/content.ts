/*
  Copy for /services/mvp-development.

  Positioning: getting a first version of a product in front of real users with
  the least waste. No price, delivery date, delivery guarantee, funding outcome
  or client result is stated anywhere on this page.
*/
export const PAGE = {
  path: '/services/mvp-development',
  title: 'MVP Development Company for Startups',
  h1: 'MVP Development for Startups',
  description: 'MVP development for founders: validation, prototypes, SaaS, AI, mobile and marketplace MVPs, investor demos and foundations that survive success.',
}

export const HERO = {
  headline: ['From idea to a', 'working product.'],
  sub: 'We help founders test the riskiest assumption first, build only what that test needs and keep the foundations ready if it works.',
  primary: 'Plan your MVP',
  secondary: 'Open the Launch Studio',
}

export const AUDIENCE = {
  eyebrow: 'Who this is for',
  title: 'Built for people launching something new.',
  items: [
    { who: 'Startup founders', v: 'You have an idea or early traction and need a product real users can try.' },
    { who: 'Non-technical founders', v: 'You do not need to specify technology. We turn the idea into scope and explain each decision in plain language.' },
    { who: 'Entrepreneurs', v: 'You are testing a new line of business and want evidence before committing a larger budget.' },
    { who: 'Businesses launching a digital product', v: 'A new product inside an existing company, with its own users, owner and success measure.' },
  ],
}

export const OUTCOMES = {
  eyebrow: 'Why start small',
  title: 'An MVP is a question you can afford to ask.',
  items: [
    { say: 'Test the idea, not the feature list.', why: 'We start from the riskiest assumption and build only what is needed to find out whether it holds.' },
    { say: 'Spending follows evidence.', why: 'Each stage ends with something you can put in front of users or investors, so the next decision is better informed.' },
    { say: 'Nothing is built twice.', why: 'Prototype work and production code are kept apart, and the production code starts on foundations you can keep.' },
    { say: 'You stay in control.', why: 'You see working software as it grows, have the code and account terms in writing, and can change direction between stages.' },
  ],
}

export const SERVICES = {
  eyebrow: 'What we build',
  title: 'From the first question to the first thousand users.',
  groups: [
    {
      name: 'Learn',
      does: 'Before you spend on code.',
      items: [
        { k: 'Idea validation and product discovery', v: 'Interviews, a written problem statement, the riskiest assumptions and what would prove each one wrong.' },
        { k: 'Rapid prototyping', v: 'Clickable prototypes you can put in front of users before engineering starts.' },
        { k: 'Proof of concept development', v: 'A narrow working slice that answers one technical question, such as whether a model, data source or integration can do the job.' },
      ],
    },
    {
      name: 'Build',
      does: 'The smallest product that tests the idea.',
      items: [
        { k: 'SaaS MVPs', v: 'Accounts, one core workflow, billing when you are ready to charge, and an admin view.' },
        { k: 'AI-powered MVPs', v: 'Assistants, extraction, classification and generation built with test cases and fallbacks, so the demo survives real inputs.' },
        { k: 'Mobile and web MVPs', v: 'One product on the platform your users already use, with a path to the others.' },
        { k: 'Marketplace MVPs', v: 'Two sides and one transaction: listings, search, messaging and payments, often with one side seeded by hand.' },
        { k: 'Third-party API integrations', v: 'Payments, email, maps, identity and data providers connected with retries and clear error states.' },
      ],
    },
    {
      name: 'Launch',
      does: 'Ready for real users.',
      items: [
        { k: 'Production-ready architecture', v: 'Typed code, a sound data model, tests on the critical path and a repeatable release, so success does not force a rewrite.' },
        { k: 'Investor demonstration products', v: 'A polished, reliable path through the product with sample data, and a plain statement of what is real and what is simulated.' },
        { k: 'Launch, feedback and scaling', v: 'Release to first users, measure what they do, collect feedback and decide what to build, cut or scale next.' },
      ],
    },
  ],
}

export const SCOPE = {
  eyebrow: 'Deciding what is in',
  title: 'Most of a first version’s value is in what it leaves out.',
  intro: 'These are typical, not rules. Every product is argued case by case during discovery.',
  keep: [
    'The one workflow that tests your idea',
    'Sign-in and protection of user data',
    'Payments, only if willingness to pay is what you are testing',
    'Measurement, so the next decision uses evidence',
  ],
  wait: [
    'Several user roles and complex permissions',
    'Custom analytics dashboards',
    'Settings and preferences for every taste',
    'Native apps for every platform at once',
    'Automating what can be done by hand at first',
    'Multiple languages and currencies',
  ],
}

export const METHOD = {
  eyebrow: 'Development methodology',
  title: 'Short loops, written decisions, working software.',
  intro: 'Steps three to five repeat. After each loop you decide whether to continue, change direction or stop.',
  steps: [
    { k: 'Frame', we: 'Turn the idea into a one-page brief: user, problem, riskiest assumption and the signal that would show it is true.', you: 'Answer questions and share any research or sketches.' },
    { k: 'Prototype', we: 'Design a clickable prototype of the core flow and test it with people from your target group.', you: 'Join the sessions if you like and react to what they say.' },
    { k: 'Build in increments', we: 'Build in small releases to a preview address, with tests and review, and demonstrate them at an agreed cadence.', you: 'Use it, and reorder priorities as you learn.' },
    { k: 'Release', we: 'Deploy with monitoring, backups and a way back. Submit to app stores where relevant.', you: 'Invite your first users.' },
    { k: 'Learn', we: 'Measure usage, gather feedback and review it with you.', you: 'Decide: continue, change direction or stop.' },
    { k: 'Scale what works', we: 'Harden, tune performance and add the next features, or hand over to your own team with documentation.', you: 'Choose who carries it forward.' },
  ],
}

export const ENGAGEMENT = {
  eyebrow: 'Engagement models',
  title: 'Three ways to work together, none with a price list.',
  intro: 'Cost follows scope. Every figure is given in writing after discovery and before work starts, so there is no moving estimate.',
  models: [
    { name: 'Fixed-scope build', fits: 'The scope is clear after discovery.', how: 'Scope, deliverables and figure are agreed in writing before work starts. Changes are written down and agreed before they are made.', you: 'What is in version one.' },
    { name: 'Staged build', fits: 'You are still learning what to build.', how: 'The work is split into stages. Each is agreed after the last has been demonstrated, so you can change direction or stop between them.', you: 'Whether to continue after each stage.' },
    { name: 'Ongoing team', fits: 'After launch, or for a product that already exists.', how: 'A recurring arrangement for improvements, maintenance and support, with the scope agreed each period.', you: 'What the team works on next.' },
  ],
}

export const OWNERSHIP = {
  eyebrow: 'Source-code ownership',
  title: 'Ownership, set out in writing.',
  items: [
    { k: 'The code', v: 'You receive the repository with its history, and documentation that lets another engineer take over.' },
    { k: 'The accounts', v: 'Domain, hosting, database, payment and app-store accounts are intended to be opened in your name, with access set out in the written agreement.' },
    { k: 'The licences', v: 'Open-source libraries keep their own licences and are listed. Third-party services are billed to you under their own terms.' },
    { k: 'The paperwork', v: 'The assignment of rights is set out in the written agreement before work begins. This page is a description, not a contract.' },
  ],
}

export const WORK = {
  eyebrow: 'Related work',
  title: 'Products we have designed and built.',
  intro: 'Public projects from our work page, shown as related work rather than as MVP case studies. No launch dates, user numbers, funding or client outcomes are claimed.',
  items: [
    { name: 'YAP', year: '2025', poster: '/posters/yap.jpg', problem: 'A whole product behind one input', shows: 'Type one word and get a 3D character that talks, lip-syncs and reacts. The product is a single input box.', tech: ['React', 'Node.js', 'OpenAI'] },
    { name: 'GeoIQ', year: '2025', poster: '/posters/geoiq.jpg', problem: 'A new kind of question', shows: 'Probes AI models directly, scores brand visibility against competitors and shows which sources the answers draw on.', tech: ['React', 'PostgreSQL', 'OpenAI'] },
    { name: 'PREDIKT', year: '2025', poster: '/posters/predikt.jpg', problem: 'An unfamiliar instrument made ordinary', shows: 'A prediction market where positions settle on-chain and the odds are the order book read back to you.', tech: ['Solidity', 'React', 'The Graph'] },
    { name: 'VIVID', year: '2025', poster: '/posters/vivid.jpg', problem: 'A product page that sells attitude', shows: 'Eyewear with campaign photography and colourway switching that recolours the frame in place.', tech: ['Next.js', 'Shopify', 'GSAP'] },
  ],
}

export const FAQ_ITEMS = [
  { q: 'What is an MVP?', a: 'A minimum viable product is the smallest working version of a product that lets real users try the central idea, so you learn whether it is worth building further.' },
  { q: 'How much does an MVP cost?', a: 'There is no price list. Cost follows scope, platforms and integrations. After discovery you receive a written scope and figure before any work begins.' },
  { q: 'How long does an MVP take?', a: 'It depends on scope, platforms and integrations, so we do not quote a date before the scope is known. After discovery we agree a plan and show working software at an agreed cadence. The Launch Studio shows relative size only, never dates.' },
  { q: 'I am not technical. Can I still work with you?', a: 'Yes. We explain choices in plain language, write decisions down and show working software rather than documents, so you can judge progress without reading code.' },
  { q: 'Can you help validate the idea before building?', a: 'Yes. Discovery and prototype testing are designed to find out whether the problem is real before engineering starts. We cannot guarantee that demand exists; the aim is to find out cheaply.' },
  { q: 'Will we have to rewrite it if it works?', a: 'It should not need to be thrown away. Prototype work is kept separate from production code, and the data model, sign-in and release process are chosen to keep working as use grows. Any product still needs refactoring over time.' },
  { q: 'Who owns the code?', a: 'Ownership and the assignment of rights are set out in the written agreement, together with the handover of the repository, documentation and account access.' },
  { q: 'Can you build AI features, a mobile app or a marketplace as an MVP?', a: 'Yes. The Launch Studio above shows how each choice changes the first release. Marketplaces and apps for several platforms carry more scope, which is why we usually start with one side or one platform.' },
  { q: 'Can you prepare a product for investors?', a: 'We can build a demonstration product with a polished, reliable path and a clear note on what is real and what is simulated. We do not raise funds, introduce investors or promise a funding result.' },
  { q: 'What happens after launch?', a: 'We review usage and feedback with you and decide the next step together. You can continue with us, hand over to your own team or stop.' },
]
