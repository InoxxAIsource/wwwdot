/*
  Commercial service pages.

  Five were chosen on the intersection of commercial intent and evidence we
  actually hold. Every page is backed by shipped products from data/featured.ts
  — that proof is the differentiator, since most agency service pages are
  generic copy with nothing behind them. A page with no real work behind it
  would be a thin doorway, so it is not here.

  Deliberately NOT built yet: tokenization/RWA, P2P, marketplace, DAO and
  payments. They are real capabilities, but each is backed by one project or
  none, and five strong pages beat nine weak ones.

  Routes render at /services/<slug>, with /services as the hub.
*/
import { CONTENT as DAO_C, HERO as DAO_H } from './dao/content'
import { CONTENT as MKT_C, HERO as MKT_H } from './market/content'
import { CONTENT as PAY_C, HERO as PAY_H } from './pay/content'
import { CONTENT as P2P_C, HERO as P2P_H } from './p2p/content'
import { CONTENT as RWA_C, HERO as RWA_H } from './rwa/content'
import { CONTENT as DEFI_C, HERO as DEFI_H } from './defi/content'
import { CONTENT as CHAIN_C, HERO as CHAIN_H } from './chain/content'
import { FAQ_ITEMS as MVP_FAQS, HERO as MVP_HERO, METHOD as MVP_METHOD, PAGE as MVP_PAGE, SERVICES as MVP_SERVICES } from './mvp/content'
import { FAQ_ITEMS as FULL_FAQS, HERO as FULL_HERO, PAGE as FULL_PAGE, PROCESS as FULL_PROCESS, SERVICES as FULL_SERVICES } from './fullStack/content'

import { COVERAGE as CUSTOM_COVERAGE, FAQ_ITEMS as CUSTOM_FAQS, HERO as CUSTOM_HERO, PAGE as CUSTOM_PAGE, PROCESS as CUSTOM_PROCESS } from './customSoftware/content'
import { FAQ_ITEMS, HERO, PAGE } from './agentDev/content'
import { FAQ_ITEMS as AI_FAQ, HERO as AI_HERO, PAGE as AI_PAGE } from './aiDev/content'
import { FAQ_ITEMS as MOBILE_FAQ, HERO as MOBILE_HERO, PAGE as MOBILE_PAGE } from './mobileDev/content'

export type ServicePage = {
  slug: string
  /* <h1> — carries the primary commercial keyword */
  h1: string
  /* <title> — 50-60 chars including the brand suffix added by the template */
  title: string
  /* meta description — 150-160 chars */
  description: string
  /* the query this page exists to answer */
  intent: string
  /* opening paragraph: what this is and who it is for */
  lede: string
  /* what we actually build, concrete deliverables */
  capabilities: string[]
  /* substantive sections. Not filler — each makes a claim a buyer can test. */
  approach: { title: string; body: string }[]
  /* slugs from data/featured.ts used as evidence on this page */
  evidence: string[]
  /* page-specific FAQ, feeds a per-page FAQPage schema */
  faqs: { q: string; a: string }[]
  /* other service slugs to cross-link, for internal link equity */
  related: string[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'ai-development',
    h1: 'AI Development Services',
    title: AI_PAGE.title,
    description: AI_PAGE.description,
    intent: 'Find a company that builds production AI products, not prototypes.',
    lede: AI_HERO.lede,
    capabilities: [
      'Machine learning and predictive analytics',
      'Forecasting, classification and anomaly detection',
      'Computer vision and document intelligence',
      'Natural language processing, semantic search and retrieval',
      'Generative and multimodal AI',
      'Model evaluation, deployment and monitoring',
    ],
    approach: [
      {
        title: 'Evaluation before scale',
        body: 'Every model is compared with a simple baseline and measured on held-out examples from your own data, so quality is a number that moves rather than an impression.',
      },
      {
        title: 'The right-sized model',
        body: 'Most projects start by integrating an existing model. We fine-tune or build a custom system only when the data and the economics justify it.',
      },
      {
        title: 'Monitored after launch',
        body: 'Drift, latency and cost are tracked, with rollback rules and a retraining plan agreed before release.',
      },
    ],
    evidence: ['orchestra', 'orchestra-console', 'geoiq', 'quantos', 'yap'],
    faqs: AI_FAQ.slice(0, 3),
    related: ['ai-agent-development', 'ai-saas-development', 'mvp-development'],
  },

  {
    slug: 'ai-agent-development',
    h1: 'AI Agent Development',
    title: PAGE.title,
    description: PAGE.description,
    intent: 'Hire a team to engineer custom AI agents and agent platforms with real controls.',
    lede: HERO.lede,
    capabilities: [
      'Custom, task-oriented and multi-agent systems',
      'Tool calling, MCP servers and integrations',
      'Memory, context engineering and retrieval',
      'Agent orchestration and multi-model routing',
      'Approval gates, permissions and audit logs',
      'Evaluations, observability and cost controls',
      'Agent platforms, builders and control centres',
    ],
    approach: [
      {
        title: 'Controls sit outside the model',
        body: 'Permissions, limits and approvals are enforced in code and policy, so a prompt cannot argue its way past them.',
      },
      {
        title: 'Traceable by construction',
        body: 'Decisions, tool calls and costs are recorded so a failure can be replayed and explained.',
      },
      {
        title: 'Evaluated on your real cases',
        body: 'Quality is measured with examples from your work and re-run on every change.',
      },
    ],
    evidence: ['orchestra-console', 'orchestra', 'geoiq'],
    faqs: FAQ_ITEMS.slice(0, 3),
    related: ['ai-development', 'ai-saas-development', 'mvp-development'],
  },

  {
    slug: 'ai-saas-development',
    h1: 'AI SaaS Development',
    title: 'AI SaaS Development Company',
    description:
      'We build AI SaaS platforms end to end: multi-tenant architecture, usage-based billing, model cost controls and the dashboards customers actually log in for.',
    intent: 'Find a company to build and ship an AI-powered SaaS product.',
    lede: 'An AI SaaS is two products: the intelligence, and the platform that bills, isolates and scales it. wwwdot.dev builds both, so per-customer model cost is understood before pricing is set rather than after margin disappears.',
    capabilities: [
      'Multi-tenant SaaS architecture',
      'Usage metering and billing integration',
      'Per-tenant model cost tracking',
      'Authentication, roles and permissions',
      'Analytics and reporting dashboards',
      'Admin and back-office tooling',
      'Subscription and credit-based pricing',
    ],
    approach: [
      {
        title: 'Unit economics designed first',
        body: 'AI SaaS margins die when inference cost per customer is discovered after pricing is published. Cost per tenant is instrumented from the first week so a pricing model can be set against real numbers.',
      },
      {
        title: 'Tenancy decided early',
        body: 'Shared, siloed or hybrid tenancy is an architectural decision that is expensive to reverse. It is settled during architecture against your actual compliance and scale requirements, not defaulted.',
      },
      {
        title: 'The dashboard is the product',
        body: 'Customers renew because the interface makes the intelligence legible, not because the model is strong. GeoIQ turns AI-search visibility into a score a marketer can act on; QuantOS turns five models into one market state a trader can read.',
      },
    ],
    evidence: ['geoiq', 'quantos', 'squant', 'meridian'],
    faqs: [
      {
        q: 'How much does it cost to build an AI SaaS platform?',
        a: 'Cost follows scope. An AI SaaS MVP is the most common engagement and is roughly 4 to 8 weeks, and a full platform 2 to 4 months, as estimates rather than guarantees. wwwdot.dev proposes a written scope and figure after a discovery call, before work begins.',
      },
      {
        q: 'How do you handle AI costs in a SaaS product?',
        a: 'Per-tenant inference cost is metered from the start, with caching, context trimming and model tiering applied so cheaper decisions run on cheaper models. That produces a real cost-per-customer figure to set pricing against.',
      },
      {
        q: 'Do we own the code?',
        a: 'Code ownership, handover and documentation are set out in the written agreement for each project. Afterwards you can take it in-house or continue on a retainer.',
      },
    ],
    related: ['ai-development', 'mvp-development', 'ai-agent-development'],
  },

  {
    slug: 'mvp-development',
    h1: 'MVP Development for Startups',
    title: MVP_PAGE.title,
    description: MVP_PAGE.description,
    intent: 'Find a company to build a startup MVP quickly without wasting the code.',
    lede: MVP_HERO.sub,
    capabilities: MVP_SERVICES.groups.flatMap((g) => g.items.map((i) => i.k)),
    approach: MVP_METHOD.steps.slice(0, 3).map((c) => ({ title: c.k, body: c.we })),
    evidence: ['yap', 'geoiq', 'predikt', 'vivid'],
    faqs: MVP_FAQS.slice(0, 3),
    related: ['ai-saas-development', 'ai-development', 'ai-agent-development'],
  },

  {
    slug: 'mobile-app-development',
    h1: 'Mobile App Development',
    title: MOBILE_PAGE.title,
    description: MOBILE_PAGE.description,
    intent: 'Hire a team to build Android and iOS apps together with the backend and admin systems behind them.',
    lede: MOBILE_HERO.lede,
    capabilities: [
      'Android, iOS and cross-platform apps',
      'React Native and Expo development',
      'Backend APIs, databases and authentication',
      'Admin and management dashboards',
      'AI features, payments, maps and notifications',
      'Google Play and App Store release assistance',
    ],
    approach: [
      {
        title: 'The app and the business system together',
        body: 'The app, its backend and the dashboard your team uses are designed and built as one product.',
      },
      {
        title: 'Honest about evidence',
        body: 'Every category on the page says whether we have shipped it, shipped it on the web, or can build it.',
      },
      {
        title: 'Release is part of the job',
        body: 'Store listings, privacy details and submission are prepared with you. Approval is decided by Google and Apple.',
      },
    ],
    evidence: ['factoryos', 'orchestra-console', 'auren'],
    faqs: MOBILE_FAQ.slice(0, 3),
    related: ['mvp-development', 'full-stack-development', 'ai-agent-development'],
  },

  {
    slug: 'blockchain-development',
    h1: 'Blockchain & DeFi Development',
    title: CHAIN_C.page.title,
    description: CHAIN_C.page.description,
    intent: 'Hire a company to build smart contracts or a DeFi protocol safely.',
    lede: CHAIN_H.sub,
    capabilities: CHAIN_C.coverage.groups.flatMap((g) => g.items.map((i) => i.k)),
    approach: CHAIN_C.method.steps.slice(0, 3).map((c) => ({ title: c.k, body: c.we })),
    evidence: ['l1-chain', 'predikt', 'hype-terminal'],
    faqs: CHAIN_C.faq.slice(0, 3),
    related: ['ai-agent-development', 'ai-development', 'mvp-development'],
  },
  {
    slug: 'custom-software-development',
    h1: 'Custom Software Development',
    title: CUSTOM_PAGE.title,
    description: CUSTOM_PAGE.description,
    intent: 'Find a company to build business software around the way your organisation works.',
    lede: CUSTOM_HERO.sub,
    capabilities: CUSTOM_COVERAGE.items.map((i) => i.name),
    approach: CUSTOM_PROCESS.steps.slice(0, 3).map((s) => ({ title: s.name, body: s.we })),
    evidence: ['factoryos', 'geoiq', 'quantos'],
    faqs: CUSTOM_FAQS.slice(0, 3),
    related: ['full-stack-development', 'ai-saas-development', 'mobile-app-development'],
  },
  {
    slug: 'full-stack-development',
    h1: 'Full-Stack Development',
    title: FULL_PAGE.title,
    description: FULL_PAGE.description,
    intent: 'Find a company to build a complete web product end to end.',
    lede: FULL_HERO.sub,
    capabilities: FULL_SERVICES.layers.flatMap((l) => l.items.map((i) => i.k)),
    approach: FULL_PROCESS.commits.slice(0, 3).map((c) => ({ title: c.name, body: c.v })),
    evidence: ['factoryos', 'geoiq', 'yap', 'vivid'],
    faqs: FULL_FAQS.slice(0, 3),
    related: ['ai-saas-development', 'mvp-development', 'ai-development'],
  },

  {
    slug: 'defi-protocol-development',
    h1: 'DeFi Protocol Development',
    title: DEFI_C.page.title,
    description: DEFI_C.page.description,
    intent: 'Hire a company to build a DeFi protocol and its trading interface.',
    lede: DEFI_H.sub,
    capabilities: DEFI_C.coverage.groups.flatMap((g) => g.items.map((i) => i.k)),
    approach: DEFI_C.method.steps.slice(0, 3).map((c) => ({ title: c.k, body: c.we })),
    evidence: ['hype-terminal', 'predikt', 'l1-chain'],
    faqs: DEFI_C.faq.slice(0, 3),
    related: ['blockchain-development', 'p2p-platforms', 'ai-development'],
  },

  {
    slug: 'tokenization-rwa',
    h1: 'Tokenization & RWA Systems',
    title: RWA_C.page.title,
    description: RWA_C.page.description,
    intent: 'Find a company to build a real-world asset tokenization platform.',
    lede: RWA_H.sub,
    capabilities: RWA_C.coverage.groups.flatMap((g) => g.items.map((i) => i.k)),
    approach: RWA_C.method.steps.slice(0, 3).map((c) => ({ title: c.k, body: c.we })),
    evidence: ['l1-chain', 'predikt'],
    faqs: RWA_C.faq.slice(0, 3),
    related: ['blockchain-development', 'defi-protocol-development', 'marketplace-development'],
  },

  {
    slug: 'p2p-platforms',
    h1: 'P2P Platform Development',
    title: P2P_C.page.title,
    description: P2P_C.page.description,
    intent: 'Hire a company to build a peer-to-peer crypto exchange platform.',
    lede: P2P_H.sub,
    capabilities: P2P_C.coverage.groups.flatMap((g) => g.items.map((i) => i.k)),
    approach: P2P_C.method.steps.slice(0, 3).map((c) => ({ title: c.k, body: c.we })),
    evidence: ['hype-terminal', 'predikt'],
    faqs: P2P_C.faq.slice(0, 3),
    related: ['blockchain-development', 'payments-finance-automation', 'defi-protocol-development'],
  },

  {
    slug: 'payments-finance-automation',
    h1: 'Payments & Finance Automation',
    title: PAY_C.page.title,
    description: PAY_C.page.description,
    intent: 'Find a company to build payments and billing infrastructure.',
    lede: PAY_H.sub,
    capabilities: PAY_C.coverage.groups.flatMap((g) => g.items.map((i) => i.k)),
    approach: PAY_C.method.steps.slice(0, 3).map((c) => ({ title: c.k, body: c.we })),
    evidence: ['orchestra-console', 'factoryos'],
    faqs: PAY_C.faq.slice(0, 3),
    related: ['ai-saas-development', 'marketplace-development', 'p2p-platforms'],
  },

  {
    slug: 'marketplace-development',
    h1: 'Marketplace Development',
    title: MKT_C.page.title,
    description: MKT_C.page.description,
    intent: 'Hire a company to build a two-sided marketplace platform.',
    lede: MKT_H.sub,
    capabilities: MKT_C.coverage.groups.flatMap((g) => g.items.map((i) => i.k)),
    approach: MKT_C.method.steps.slice(0, 3).map((c) => ({ title: c.k, body: c.we })),
    evidence: ['vivid', 'predikt'],
    faqs: MKT_C.faq.slice(0, 3),
    related: ['payments-finance-automation', 'full-stack-development', 'tokenization-rwa'],
  },

  {
    slug: 'dao-governance',
    h1: 'DAO & Governance Development',
    title: DAO_C.page.title,
    description: DAO_C.page.description,
    intent: 'Find a company to build DAO governance and treasury systems.',
    lede: DAO_H.sub,
    capabilities: DAO_C.coverage.groups.flatMap((g) => g.items.map((i) => i.k)),
    approach: DAO_C.method.steps.slice(0, 3).map((c) => ({ title: c.k, body: c.we })),
    evidence: ['predikt', 'l1-chain'],
    faqs: DAO_C.faq.slice(0, 3),
    related: ['blockchain-development', 'defi-protocol-development', 'tokenization-rwa'],
  },
]

export const serviceBySlug = (slug: string) => servicePages.find((s) => s.slug === slug)
