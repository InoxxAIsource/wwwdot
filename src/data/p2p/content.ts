/*
  Copy for /services/p2p-platforms. No price, date, volume, fee, regulatory
  status or security guarantee is stated. The site has no public P2P case
  study that is used here, so related work is limited to market interfaces and
  says so.
*/
import type { ServiceContent } from '@/components/service/Common'
import { ENGAGEMENT_INTRO, modelsFor, ownershipFor } from '@/data/service/shared'

export const PAGE = {
  path: '/services/p2p-platforms',
  title: 'P2P Exchange Development Company',
  h1: 'P2P Platform Development',
  description: 'P2P platform development: order matching, escrow, merchant dashboards, dispute management, verification, transaction monitoring and admin controls.',
}
export const HERO = {
  headline: ['Peer-to-peer trading', 'people can trust.'] as [string, string],
  sub: 'Order matching, escrow, verification and dispute handling built as one system, so strangers can trade and your team can see what is happening.',
  primary: 'Discuss your platform',
  secondary: 'Open the Trade Desk',
}
export const CONTENT: ServiceContent = {
  page: PAGE,
  audience: {
    eyebrow: 'Who this is for',
    title: 'For teams where trust is the product.',
    items: [
      { who: 'Exchange founders', v: 'You are launching a peer-to-peer market and need matching, escrow and support tooling together.' },
      { who: 'Fintech and payments companies', v: 'You want to add peer-to-peer trading to an existing customer base.' },
      { who: 'Regional operators', v: 'You serve local payment methods and need merchant tools that fit how people there actually pay.' },
      { who: 'Teams with a live platform', v: 'Disputes, support load or fraud are growing faster than your tooling.' },
    ],
  },
  principles: {
    title: 'A P2P platform wins on fewer bad trades.',
    items: [
      { say: 'Escrow first, interface second.', why: 'Funds are held under defined rules before anyone is asked to pay. The trade screen is built around that state.' },
      { say: 'Disputes are a feature.', why: 'Evidence, time limits and clear outcomes are designed in, so support can resolve cases without guesswork.' },
      { say: 'Limits follow verification.', why: 'What a user may do depends on how far they are verified, so risk is bounded by design.' },
      { say: 'Operators see everything.', why: 'Monitoring, review queues and audit trails let your team act on patterns, not anecdotes.' },
    ],
  },
  coverage: {
    eyebrow: 'What we build',
    title: 'The trade, and everything around it.',
    groups: [
      { name: 'Trading', does: 'How trades are found and held.', items: [
        { k: 'P2P exchanges', v: 'Listings, offers and trade flows for the assets and payment methods you support.' },
        { k: 'Order matching', v: 'Rules for ranking and matching offers by price, limits, payment method and reputation.' },
        { k: 'Escrow', v: 'Funds held under explicit states: locked, marked paid, released or returned.' },
      ] },
      { name: 'Trust', does: 'How risk is kept small.', items: [
        { k: 'Verification', v: 'Tiered identity checks through providers you choose, with limits that follow the tier.' },
        { k: 'Dispute management', v: 'Evidence upload, time limits, moderator tools and recorded decisions.' },
        { k: 'Transaction monitoring', v: 'Rules and review queues for unusual amounts, speed and behaviour. Decisions stay with your compliance team.' },
      ] },
      { name: 'Operations', does: 'How the business runs it.', items: [
        { k: 'Merchant dashboards', v: 'Offers, balances, trade history and performance for professional traders.' },
        { k: 'Administrative controls', v: 'Roles, permissions, limits, pause switches and an audit trail of every admin action.' },
        { k: 'Support and reporting', v: 'Case tools and exports your finance and compliance teams can use.' },
      ] },
    ],
  },
  scope: {
    eyebrow: 'Commitments and limits',
    title: 'What we build, and what is not ours to promise.',
    intro: 'Peer-to-peer platforms sit in regulated territory in many places. The boundaries matter.',
    keepTitle: 'What we commit to',
    keep: ['Escrow and dispute states that are tested for every transition', 'Limits and permissions enforced by the system, not only the interface', 'Audit trails for trades, disputes and admin actions', 'Documentation your operations and compliance teams can review'],
    waitTitle: 'What we do not promise',
    wait: ['That the platform removes fraud or loss, or that no trade will go wrong', 'Regulatory approval, or that a model is permitted in any country', 'Trading volume, users or revenue', 'Legal, tax or compliance advice'],
  },
  stack: {
    file: 'p2p.stack',
    intro: 'The usual starting set. Identity, payment and custody providers are chosen with you.',
    rows: [
      { key: 'interface', parts: [['TypeScript', 'typescript'], ['React'], ['Next.js']] },
      { key: 'services', parts: [['Node.js'], ['Python', 'python'], ['PostgreSQL'], ['Redis']] },
      { key: 'realtime', parts: [['WebSocket'], ['Docker']] },
      { key: 'providers', parts: [['Identity verification'], ['Payment rails'], ['Alerting']] },
    ],
  },
  method: {
    eyebrow: 'Development methodology',
    title: 'Model the trade, then build around it.',
    intro: 'Steps three and four repeat. Escrow and dispute transitions are tested before the interface around them is polished.',
    loop: [2, 3],
    steps: [
      { k: 'Discover', we: 'Map trade types, payment methods, user tiers, disputes and the rules your operators and counsel require.', you: 'Share the rules and who handles which decisions.' },
      { k: 'Design the states', we: 'Define every state a trade can be in and every allowed move between them, including failures and timeouts.', you: 'Confirm outcomes for each case.' },
      { k: 'Build and test', we: 'Build in small releases to a preview, with tests for each state change and abuse case.', you: 'Run trades as buyer, seller and moderator.' },
      { k: 'Review', we: 'Internal review each cycle and a security review before real money is involved.', you: 'Have your compliance adviser check how the rules were implemented.' },
      { k: 'Controlled launch', we: 'Release with conservative limits, monitoring and a rehearsed way to pause.', you: 'Set initial limits and admin roles.' },
      { k: 'Operate and tune', we: 'Watch disputes and flags, adjust rules and support new payment methods.', you: 'Decide policy changes.' },
    ],
  },
  engagement: { eyebrow: 'Engagement models', title: 'Three ways to work together, none with a price list.', intro: ENGAGEMENT_INTRO, models: modelsFor('The rules and trade flows are already defined.', 'You are still learning which markets and methods matter.', 'The platform is live and needs steady improvement.') },
  ownership: { eyebrow: 'Ownership', title: 'Ownership, set out in writing.', items: ownershipFor({ k: 'Funds and custody', v: 'Where custody is needed, it sits with regulated providers you select and contract with. Holding your users’ funds is not part of our service.' }) },
  work: {
    eyebrow: 'Related work',
    title: 'Public projects from our work page.',
    intro: 'We have no public P2P platform case study to show here, and do not present these as one. They show live market interfaces and on-chain settlement. No volumes, funds or client outcomes are claimed.',
    items: [
      { name: 'HYPE Terminal', year: '2026', poster: '/posters/terminal.jpg', problem: 'A live trading interface', shows: 'Depth-of-book, funding, liquidation distance and open positions on one screen, streaming without a reload.', tech: ['React', 'WebSocket', 'Web3'] },
      { name: 'PREDIKT', year: '2025', poster: '/posters/predikt.jpg', problem: 'Markets with on-chain settlement', shows: 'A prediction market where positions settle on-chain and the odds are the order book read back to you.', tech: ['Solidity', 'React', 'The Graph'] },
    ],
  },
  faq: [
    { q: 'Is a P2P platform legal where I operate?', a: 'That depends on your country, assets and model, and we cannot advise on it. Take advice from qualified legal professionals before you build or launch.' },
    { q: 'Do you build crypto, fiat or both?', a: 'We build the trade, escrow and operations software for the assets and payment methods you define. Regulated custody and payment services come from providers you choose.' },
    { q: 'How are disputes handled?', a: 'The system records evidence, enforces time limits and gives moderators defined outcomes. The Trade Desk above shows the idea with made-up data.' },
    { q: 'Can you stop fraud?', a: 'We build monitoring, limits and review queues that reduce risk. No system can promise to prevent all fraud.' },
    { q: 'Do you handle identity verification?', a: 'We integrate with verification providers you select. Decisions and responsibility remain with you and those providers.' },
    { q: 'Do you hold funds or keys?', a: 'No. Custody sits with providers you contract.' },
    { q: 'What does it cost and how long does it take?', a: 'There is no price list and we do not quote dates before scope is known. A written scope and figure follow discovery.' },
    { q: 'Can you improve an existing platform?', a: 'Yes. We start by reviewing the current flows, disputes and data, then agree what to change first.' },
  ],
  related: ['payments-finance-automation', 'marketplace-development', 'blockchain-development'],
}
export const FAQ_ITEMS = CONTENT.faq
