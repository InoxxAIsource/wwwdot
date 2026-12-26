/*
  Copy for /services/marketplace-development. No price, commission rate,
  revenue, conversion figure or delivery date is stated as a fact; the studio
  uses clearly labelled example numbers.
*/
import type { ServiceContent } from '@/components/service/Common'
import { ENGAGEMENT_INTRO, modelsFor, ownershipFor } from '@/data/service/shared'

export const PAGE = {
  path: '/services/marketplace-development',
  title: 'Marketplace Development Company',
  h1: 'Marketplace Development',
  description: 'Marketplace development: B2B, B2C, multi-vendor, service and digital product marketplaces with vendor onboarding, commissions, settlements, reviews and admin.',
}
export const HERO = {
  headline: ['Marketplaces buyers use', 'and sellers stay on.'] as [string, string],
  sub: 'Listings, orders, payouts and administration designed together, so both sides can transact and your team can run the business.',
  primary: 'Plan your marketplace',
  secondary: 'Open the Marketplace Planner',
}
export const CONTENT: ServiceContent = {
  page: PAGE,
  audience: {
    eyebrow: 'Who this is for',
    title: 'For people connecting buyers and sellers.',
    items: [
      { who: 'Founders launching a marketplace', v: 'You need a first version that proves both sides will show up and transact.' },
      { who: 'Retailers and brands', v: 'You want to open your catalogue to third-party vendors alongside your own products.' },
      { who: 'Service and booking businesses', v: 'Providers, availability and payments need to work as one flow.' },
      { who: 'Existing marketplaces', v: 'Vendor onboarding, payouts or admin work are holding back growth.' },
    ],
  },
  principles: {
    title: 'A marketplace has two customers.',
    items: [
      { say: 'Sellers are onboarded, not just listed.', why: 'Verification, catalogue tools and clear rules get good supply live quickly and keep it.' },
      { say: 'Money movement is explicit.', why: 'Commissions, refunds and payouts follow written rules, and every statement can be traced to its orders.' },
      { say: 'Trust is designed in.', why: 'Reviews, dispute paths and moderation protect buyers and honest sellers alike.' },
      { say: 'Admins are users too.', why: 'Moderation queues, settings and reports let a small team run the platform without engineers.' },
    ],
  },
  coverage: {
    eyebrow: 'What we build',
    title: 'Every model, from catalogue to payout.',
    groups: [
      { name: 'Models', does: 'What kind of marketplace.', items: [
        { k: 'B2C marketplaces', v: 'Consumer storefronts with search, carts and checkout across many sellers.' },
        { k: 'B2B marketplaces', v: 'Account-based buying with quotes, bulk pricing, approvals and invoicing.' },
        { k: 'Multi-vendor ecommerce', v: 'Shared catalogue and checkout with per-vendor orders, shipping and returns.' },
        { k: 'Service and booking platforms', v: 'Provider profiles, availability, bookings, deposits and cancellations.' },
        { k: 'Digital product marketplaces', v: 'Licences, downloads and access control for software, media and templates.' },
      ] },
      { name: 'Supply side', does: 'Getting sellers live and paid.', items: [
        { k: 'Vendor onboarding', v: 'Applications, verification, agreements and catalogue setup with review steps.' },
        { k: 'Commissions', v: 'Rules by category, vendor or plan, applied automatically to every order.' },
        { k: 'Settlements', v: 'Payout schedules, holds, adjustments and statements through providers you choose.' },
      ] },
      { name: 'Trust and control', does: 'Keeping it healthy.', items: [
        { k: 'Reviews', v: 'Ratings and written reviews from verified orders, with moderation.' },
        { k: 'Administration', v: 'Roles, moderation queues, disputes, content rules and reporting.' },
        { k: 'Search and discovery', v: 'Filters, ranking and recommendations tuned to your catalogue.' },
      ] },
    ],
  },
  scope: {
    eyebrow: 'Commitments and limits',
    title: 'What we build, and what is not ours to promise.',
    intro: 'A marketplace succeeds on demand and supply. We build the platform; we cannot create either.',
    keepTitle: 'What we commit to',
    keep: ['A first release scoped to prove one side, then the other', 'Commission and payout rules tested against written examples', 'Moderation and admin tools your team can use without engineers', 'Documentation and data you own'],
    waitTitle: 'What we do not promise',
    wait: ['Buyers, sellers, sales or revenue', 'Conversion rates or search ranking outcomes', 'Tax, licensing or regulatory compliance for your marketplace', 'Delivery dates before the scope is known'],
  },
  stack: {
    file: 'marketplace.stack',
    intro: 'The usual starting set, swapped where your team, catalogue or markets call for something else.',
    rows: [
      { key: 'design', parts: [['Figma', 'figma']] },
      { key: 'interface', parts: [['TypeScript', 'typescript'], ['React'], ['Next.js'], ['Expo', 'expo']] },
      { key: 'services', parts: [['Node.js'], ['Python', 'python'], ['PostgreSQL'], ['Supabase', 'supabase']] },
      { key: 'location', parts: [['Mapbox', 'mapbox']] },
      { key: 'payments', parts: [['Stripe'], ['Razorpay']] },
    ],
  },
  method: {
    eyebrow: 'Development methodology',
    title: 'Prove one side, then add the other.',
    intro: 'Steps three and four repeat. We launch the smallest version that tests whether sellers and buyers will transact.',
    loop: [2, 3],
    steps: [
      { k: 'Frame the market', we: 'Define who sells, who buys, what they exchange and the first segment to serve.', you: 'Share what you know about both sides.' },
      { k: 'Design the model', we: 'Set out listings, orders, commissions, payouts and moderation rules, with examples.', you: 'Confirm commercial rules.' },
      { k: 'Build and test', we: 'Build in small releases to a preview, with tests on order and payout calculations.', you: 'Use it as buyer, seller and admin.' },
      { k: 'Review', we: 'Internal review and security checks before real money moves.', you: 'Have your finance and legal advisers review the money flows.' },
      { k: 'Seed and launch', we: 'Release to a first group of sellers and buyers with monitoring and support tools.', you: 'Recruit the first sellers and set policy.' },
      { k: 'Learn and extend', we: 'Review behaviour with you, then add the next features.', you: 'Choose priorities.' },
    ],
  },
  engagement: { eyebrow: 'Engagement models', title: 'Three ways to work together, none with a price list.', intro: ENGAGEMENT_INTRO, models: modelsFor('The marketplace model and rules are clear.', 'You want to prove one side before building the rest.', 'The marketplace is live and growing.') },
  ownership: { eyebrow: 'Ownership', title: 'Ownership, set out in writing.', items: ownershipFor({ k: 'Your data and payouts', v: 'Seller, buyer and order data stay in your database. Payouts run through provider accounts in your name.' }) },
  work: {
    eyebrow: 'Related work',
    title: 'Public projects from our work page.',
    intro: 'We have no public multi-vendor marketplace case study to show, and do not present these as one. They show commerce and market interfaces. No sales or client outcomes are claimed.',
    items: [
      { name: 'VIVID', year: '2025', poster: '/posters/vivid.jpg', problem: 'Fashion ecommerce', shows: 'Full-bleed campaign photography, colourway switching that recolours the frame in place and product pages built to be scrolled.', tech: ['Next.js', 'Shopify', 'GSAP'] },
      { name: 'PREDIKT', year: '2025', poster: '/posters/predikt.jpg', problem: 'A two-sided market interface', shows: 'A prediction market where positions settle on-chain and the odds are the order book read back to you.', tech: ['Solidity', 'React', 'The Graph'] },
    ],
  },
  faq: [
    { q: 'Where should a marketplace start?', a: 'Usually with one side and one segment, so you learn whether people transact before building everything. The Marketplace Planner above shows how the model changes the first release.' },
    { q: 'Can sellers be paid automatically?', a: 'Yes, through payment providers that support marketplace payouts. Availability, rules and fees depend on the provider and your countries.' },
    { q: 'Can you build B2B features such as quotes and approvals?', a: 'Yes. B2B marketplaces usually add accounts, bulk pricing, approvals and invoicing to the basic flow.' },
    { q: 'Can you build mobile apps too?', a: 'Yes, once the web version has shown what users need. We usually start with one platform.' },
    { q: 'Will this get us buyers and sellers?', a: 'No platform can promise that. We build the product and its moderation and onboarding tools; attracting both sides is your work.' },
    { q: 'Who handles tax and licensing?', a: 'You do, with qualified advisers. Requirements vary by country, product and model.' },
    { q: 'Can you migrate an existing marketplace?', a: 'Yes. We start by reviewing the data and flows, then agree what to move and what to rebuild.' },
    { q: 'What does it cost and how long does it take?', a: 'There is no price list and we do not quote dates before scope is known. A written scope and figure follow discovery.' },
  ],
  related: ['payments-finance-automation', 'mvp-development', 'full-stack-development'],
}
export const FAQ_ITEMS = CONTENT.faq
