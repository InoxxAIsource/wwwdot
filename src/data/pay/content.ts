/*
  Copy for /services/payments-finance-automation. No price, fee, processing
  time, fraud-reduction figure, compliance status or delivery date is stated.
  No payment provider is endorsed and none is used on the page itself.
*/
import type { ServiceContent } from '@/components/service/Common'
import { ENGAGEMENT_INTRO, modelsFor, ownershipFor } from '@/data/service/shared'

export const PAGE = {
  path: '/services/payments-finance-automation',
  title: 'Payment Solutions Development Company',
  h1: 'Payment Solutions',
  description: 'Payment solutions: gateways, orchestration, subscriptions, invoicing, refunds, reconciliation, international payments, fraud monitoring and merchant dashboards.',
}
export const HERO = {
  headline: ['Payments that account', 'for the unhappy paths.'] as [string, string],
  sub: 'Checkout, retries, refunds and reconciliation built as one flow, so money reaches your books and failures are visible instead of silent.',
  primary: 'Discuss your payments',
  secondary: 'Open the Payments Console',
}
export const CONTENT: ServiceContent = {
  page: PAGE,
  audience: {
    eyebrow: 'Who this is for',
    title: 'For businesses that take money online.',
    items: [
      { who: 'SaaS and subscription companies', v: 'Renewals fail, plans change and finance needs to know what is owed.' },
      { who: 'Marketplaces and platforms', v: 'Money moves between buyers, sellers and you, and every movement must be explainable.' },
      { who: 'Ecommerce and service businesses', v: 'Several methods and currencies, refunds and invoices that need to match the ledger.' },
      { who: 'Finance and operations teams', v: 'Manual reconciliation takes days and nobody trusts the numbers.' },
    ],
  },
  principles: {
    title: 'Revenue leaks where payments fail quietly.',
    items: [
      { say: 'Every payment has a recorded outcome.', why: 'Success, retry, decline, refund and dispute are explicit states, not log lines.' },
      { say: 'Failures are routed, not dropped.', why: 'When one provider is down or declines, the system follows a defined fallback and records what happened.' },
      { say: 'The ledger is the source of truth.', why: 'Every movement is a double-entry record, so finance can reconcile against what providers settle.' },
      { say: 'Risk checks are tunable.', why: 'Fraud rules are visible and adjustable by your team, with review queues for the unclear cases.' },
    ],
  },
  coverage: {
    eyebrow: 'What we build',
    title: 'From checkout to the books.',
    groups: [
      { name: 'Collect', does: 'Taking the payment.', items: [
        { k: 'Payment gateways', v: 'Integration with the providers you choose, including cards, bank methods and wallets.' },
        { k: 'Payment orchestration', v: 'Routing rules and fallbacks across providers, with the reason for every route recorded.' },
        { k: 'International payments', v: 'Multi-currency pricing and settlement flows, with exchange rates and fees shown clearly.' },
      ] },
      { name: 'Recur', does: 'Billing over time.', items: [
        { k: 'Subscriptions and recurring billing', v: 'Plans, upgrades, proration, trials and retry schedules for failed renewals.' },
        { k: 'Invoicing', v: 'Invoices, credit notes and statements that match what was charged.' },
        { k: 'Refunds', v: 'Full and partial refunds with approvals and a clear trail back to the original payment.' },
      ] },
      { name: 'Control', does: 'Knowing it is right.', items: [
        { k: 'Reconciliation', v: 'Matching your ledger to provider settlements and flagging differences for review.' },
        { k: 'Fraud monitoring', v: 'Rules and scores that approve, review or decline, with queues for your team. No system stops all fraud.' },
        { k: 'Merchant dashboards', v: 'Payments, payouts, disputes and exports for the people who run the business.' },
      ] },
    ],
  },
  scope: {
    eyebrow: 'Commitments and limits',
    title: 'What we build, and what is not ours to promise.',
    intro: 'Payments touch regulation, providers and card-network rules we do not control.',
    keepTitle: 'What we commit to',
    keep: ['Explicit payment states with tests for the failure paths', 'A double-entry ledger that reconciliation can rely on', 'Provider credentials and keys kept out of the code and in your accounts', 'Documentation your finance team can follow'],
    waitTitle: 'What we do not promise',
    wait: ['Approval rates, lower costs or fewer chargebacks', 'That fraud will be prevented', 'Compliance certification or regulatory approval for your business', 'Processing speed, which depends on your providers'],
  },
  stack: {
    file: 'payments.stack',
    intro: 'We integrate with the providers you choose; none is endorsed or required.',
    rows: [
      { key: 'interface', parts: [['TypeScript', 'typescript'], ['React'], ['Next.js']] },
      { key: 'services', parts: [['Node.js'], ['Python', 'python'], ['PostgreSQL'], ['Redis']] },
      { key: 'providers', parts: [['Stripe'], ['Razorpay'], ['PayPal'], ['Bank APIs']] },
      { key: 'delivery', parts: [['GitHub'], ['Docker']] },
    ],
  },
  method: {
    eyebrow: 'Development methodology',
    title: 'Map the money, then automate it.',
    intro: 'Steps three and four repeat. We test every failure path with provider sandboxes before any live payment.',
    loop: [2, 3],
    steps: [
      { k: 'Map the money', we: 'Trace how money enters, moves and leaves, and where finance does manual work today.', you: 'Provide current flows, providers and reports.' },
      { k: 'Design the ledger', we: 'Define accounts, entries, states and the rules that match provider settlements.', you: 'Confirm accounting treatment with your finance team.' },
      { k: 'Build and test', we: 'Build against provider sandboxes with tests for declines, retries, refunds and duplicates.', you: 'Try the flows and the dashboards.' },
      { k: 'Review', we: 'Internal and security review, with checks on how card data is kept out of your systems.', you: 'Have your finance and compliance advisers review.' },
      { k: 'Controlled launch', we: 'Release behind switches, starting with low-risk traffic and close monitoring.', you: 'Approve each step up.' },
      { k: 'Operate and reconcile', we: 'Watch reconciliation differences and tune rules as patterns appear.', you: 'Decide policy changes.' },
    ],
  },
  engagement: { eyebrow: 'Engagement models', title: 'Three ways to work together, none with a price list.', intro: ENGAGEMENT_INTRO, models: modelsFor('Providers, flows and reports are already defined.', 'You are replacing manual steps one flow at a time.', 'The system is live and needs steady improvement.') },
  ownership: { eyebrow: 'Ownership', title: 'Ownership, set out in writing.', items: ownershipFor({ k: 'Provider accounts and keys', v: 'Merchant accounts and API credentials are in your name. Holding your funds or settling money through our accounts is not part of our service.' }) },
  work: {
    eyebrow: 'Related work',
    title: 'Public projects from our work page.',
    intro: 'We have no public payments case study to show, and do not present these as one. They show operational dashboards and live data interfaces. No payment volumes or client outcomes are claimed.',
    items: [
      { name: 'ORCHESTRA Console', year: '2026', poster: '/posters/ai-orchestra.jpg', problem: 'An operator’s live view', shows: 'A live network rendered as a graph while an operator watches traces, throughput and memory pressure in real time.', tech: ['React', 'WebSocket', 'D3.js'] },
      { name: 'FactoryOS', year: '2026', poster: '/posters/factory-os.jpg', problem: 'One operational view', shows: 'Stations report live, so the people running the line see the same truth the machines do.', tech: ['Next.js', 'IoT', 'Python', 'WebSocket'] },
    ],
  },
  faq: [
    { q: 'Which payment providers do you work with?', a: 'We integrate with providers such as Stripe, Razorpay and PayPal, and with bank APIs, depending on your countries and needs. None is required and none endorses us.' },
    { q: 'Will this reduce our payment costs or failed payments?', a: 'We cannot promise that. Orchestration and retries can recover some failures, but results depend on your providers, customers and markets.' },
    { q: 'Do you handle card data?', a: 'We design flows so card details go to your payment provider’s hosted fields, keeping them out of your own systems. Your compliance obligations remain yours.' },
    { q: 'Can you automate reconciliation?', a: 'Yes. We match your ledger against provider settlements and flag differences, such as a refund that falls into the next settlement batch.' },
    { q: 'Can you stop fraud?', a: 'We build rules, scores and review queues that reduce risk. No system can promise to prevent all fraud.' },
    { q: 'Do you support international payments?', a: 'Yes, through providers that support your currencies and countries. Availability, fees and rules come from those providers.' },
    { q: 'Do you hold or move our funds?', a: 'No. Money flows through your provider accounts.' },
    { q: 'What does it cost and how long does it take?', a: 'There is no price list and we do not quote dates before scope is known. A written scope and figure follow discovery.' },
  ],
  related: ['marketplace-development', 'p2p-platforms', 'custom-software-development'],
}
export const FAQ_ITEMS = CONTENT.faq
