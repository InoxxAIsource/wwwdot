/*
  Copy for /services/tokenization-rwa.

  We build software. We are not an issuer, broker, custodian, exchange or
  adviser, and the page says so. No return, valuation, regulatory approval,
  delivery date or price is stated. The site has no public tokenization case
  study, so related work is limited to infrastructure projects and says so.
*/
import type { ServiceContent } from '@/components/service/Common'

export const PAGE = {
  path: '/services/tokenization-rwa',
  title: 'RWA Tokenization Development Company',
  h1: 'Tokenization & RWA Systems',
  description: 'Software for real-world asset tokenization: issuance, transfer restrictions, investor onboarding, lifecycle management, reporting and compliance integrations.',
}

export const HERO = {
  headline: ['Tokenized assets,', 'governed by their rules.'] as [string, string],
  sub: 'The software around an asset token: who may hold it, who may receive it, how income is paid and how every step is recorded and reported.',
  primary: 'Discuss your platform',
  secondary: 'Open the Lifecycle Studio',
}

export const CONTENT: ServiceContent = {
  page: PAGE,
  audience: {
    eyebrow: 'Who this is for',
    title: 'For teams building regulated asset platforms.',
    items: [
      { who: 'Asset managers and sponsors', v: 'You hold or originate assets and need the technology to represent, track and administer them digitally.' },
      { who: 'Real estate platforms', v: 'You want fractional ownership, investor onboarding and income distribution handled in one system.' },
      { who: 'Fintech and securities firms', v: 'You need digital securities infrastructure that works with your existing compliance and reporting.' },
      { who: 'Founders with counsel engaged', v: 'Your lawyers have defined the structure. You need the software that implements it faithfully.' },
    ],
  },
  principles: {
    title: 'The token is the smallest part of the platform.',
    items: [
      { say: 'Law defines the rules; software enforces them.', why: 'Your counsel decides who may hold the asset and under what conditions. We build those rules into the system exactly as specified.' },
      { say: 'Restrictions live in the token.', why: 'Eligibility, lock-ups and holder limits are checked by the contract on every transfer, so they cannot be bypassed from an interface.' },
      { say: 'Everything leaves a record.', why: 'Onboarding decisions, transfers, distributions and corporate actions are logged so they can be reported and reviewed.' },
      { say: 'We are the engineering team, not the regulator.', why: 'We do not act as issuer, broker, custodian or adviser, and nothing we build is approved by a regulator simply because it exists.' },
    ],
  },
  coverage: {
    eyebrow: 'What we build',
    title: 'From asset structure to annual report.',
    groups: [
      { name: 'Structure', does: 'What the token represents.', items: [
        { k: 'Real-world assets', v: 'Digital representations of assets held off-chain, linked to the records and documents that define them.' },
        { k: 'Real estate tokenization', v: 'Property interests represented as tokens, with the entity structure your counsel defines.' },
        { k: 'Digital securities', v: 'Security-token logic for instruments your legal team has structured, with the required holder and transfer rules.' },
        { k: 'Fractional ownership', v: 'Divisible units, cap tables and accurate balances, with rounding handled explicitly.' },
      ] },
      { name: 'Issue and onboard', does: 'Who joins and how.', items: [
        { k: 'Token issuance', v: 'Controlled minting, supply records and issuance events tied to approved subscriptions.' },
        { k: 'Transfer restrictions', v: 'Rules checked on every transfer: verified holders, permitted jurisdictions, lock-ups and holder limits.' },
        { k: 'Investor onboarding', v: 'Application flows connected to identity-verification and accreditation providers you select.' },
      ] },
      { name: 'Operate', does: 'Everything after the offering.', items: [
        { k: 'Asset lifecycle management', v: 'Distributions, corporate actions, redemptions and status changes, each with an audit trail.' },
        { k: 'Reporting', v: 'Holder statements, cap table snapshots and activity records generated from the system of record.' },
        { k: 'Compliance integrations', v: 'Connections to your identity, screening and reporting providers. Compliance decisions remain with you and your advisers.' },
      ] },
    ],
  },
  scope: {
    eyebrow: 'Commitments and limits',
    title: 'What we build, and what is not ours to promise.',
    intro: 'Tokenization sits where software meets securities law. The boundaries matter.',
    keepTitle: 'What we commit to',
    keep: ['Rules implemented as your counsel specifies, with tests for each', 'Transfer restrictions enforced on-chain, not only in the interface', 'Audit trails for onboarding, transfers and distributions', 'Documentation your compliance team can review'],
    waitTitle: 'What we do not do or promise',
    wait: ['Legal, tax, regulatory or investment advice', 'Regulatory approval or that a structure is permitted anywhere', 'Returns, valuations, liquidity or demand for a token', 'Acting as issuer, broker, custodian or exchange'],
  },
  stack: {
    file: 'rwa.stack',
    intro: 'The usual starting set. Identity, custody and reporting providers are chosen with you.',
    rows: [
      { key: 'contracts', parts: [['Solidity'], ['OpenZeppelin']] },
      { key: 'platform', parts: [['TypeScript', 'typescript'], ['React'], ['Next.js'], ['Node.js']] },
      { key: 'records', parts: [['PostgreSQL'], ['The Graph'], ['Redis']] },
      { key: 'reporting', parts: [['Python', 'python']] },
      { key: 'delivery', parts: [['GitHub'], ['Docker']] },
    ],
  },
  method: {
    eyebrow: 'Development methodology',
    title: 'Counsel defines it. We build and prove it.',
    intro: 'Steps three and four repeat for each part of the lifecycle. Nothing is launched without independent review and your counsel’s sign-off on the rules.',
    loop: [2, 3],
    steps: [
      { k: 'Rules from counsel', we: 'Turn the legal structure into a precise rule set: who may hold, receive and transfer, and when.', you: 'Provide the structure and rules defined by your legal advisers.' },
      { k: 'Lifecycle design', we: 'Map every event from issuance to redemption, with the records, reports and approvals each one needs.', you: 'Confirm operations, roles and approvals.' },
      { k: 'Build and test', we: 'Implement contracts and platform together on a test network, with tests for each rule and each failure.', you: 'Walk the flows with your operations team.' },
      { k: 'Review', we: 'Internal review each cycle, then independent security audit before any real asset is represented.', you: 'Have your counsel review how the rules were implemented.' },
      { k: 'Controlled launch', we: 'Release in stages with monitoring and a rehearsed procedure for corrections and freezes.', you: 'Hold admin and issuer permissions.' },
      { k: 'Operate and report', we: 'Support distributions, reports and changes as rules or regulations evolve.', you: 'Make compliance decisions.' },
    ],
  },
  engagement: {
    eyebrow: 'Engagement models',
    title: 'Three ways to work together, none with a price list.',
    intro: 'Cost follows scope, the number of assets and integrations. Figures are given in writing after discovery and before work starts.',
    models: [
      { name: 'Fixed-scope build', fits: 'Counsel has already defined the structure and rules.', how: 'Scope, deliverables and figure are agreed in writing first. Changes are written down and agreed before they are made.', you: 'What is in the first release.' },
      { name: 'Staged delivery', fits: 'Structure and rules are still being settled.', how: 'Design, build and launch are separate stages, each agreed after the last has been demonstrated.', you: 'Whether to continue after each stage.' },
      { name: 'Ongoing engineering', fits: 'After launch, or for a live platform.', how: 'A recurring arrangement for support, reporting changes and new assets, with scope agreed each period.', you: 'What the team works on next.' },
    ],
  },
  ownership: {
    eyebrow: 'Ownership and custody',
    title: 'Your platform, your permissions.',
    items: [
      { k: 'The code', v: 'You receive the repository with history, tests and documentation. Rights are set out in the written agreement.' },
      { k: 'Issuer and admin permissions', v: 'Issuer, admin and upgrade permissions belong to you or your authorised entities. Holding keys, assets or investor funds is not part of our service.' },
      { k: 'Investor data', v: 'Personal data is processed under your policies and the providers you select; we design for minimal exposure.' },
      { k: 'Licences', v: 'Open-source libraries keep their own licences and are listed. This page is a description, not a contract.' },
    ],
  },
  work: {
    eyebrow: 'Related work',
    title: 'Infrastructure projects from our work page.',
    intro: 'We do not have a public tokenization case study to show, and do not present these as one. They show related on-chain and platform engineering. No funds, assets or client outcomes are claimed.',
    items: [
      { name: 'L1 Chain', year: '2025', poster: '/posters/l1.jpg', problem: 'Blockchain infrastructure', shows: 'A zk-rollup settling to Ethereum and fully EVM equivalent, so existing contracts and tools work unchanged.', tech: ['Rust', 'Solidity', 'Go'] },
      { name: 'PREDIKT', year: '2025', poster: '/posters/predikt.jpg', problem: 'On-chain settlement', shows: 'A prediction market where positions settle on-chain and the odds are the order book read back to you.', tech: ['Solidity', 'React', 'The Graph'] },
    ],
  },
  faq: [
    { q: 'What is real-world asset tokenization?', a: 'Representing rights in an off-chain asset, such as property, as tokens on a blockchain. What the token legally represents depends on the structure your legal advisers set up; the technology alone does not create ownership rights.' },
    { q: 'Can you tell us whether our structure is legal?', a: 'No. We provide no legal, tax or investment advice. We build software to the rules your counsel defines.' },
    { q: 'Will the platform be approved by a regulator?', a: 'We cannot promise that. Approval or licensing depends on your structure, jurisdiction and regulators, and is outside our control.' },
    { q: 'How are transfer restrictions enforced?', a: 'In the token contract, on every transfer, so they cannot be skipped by using a different interface. The Lifecycle Studio above shows the idea with made-up data.' },
    { q: 'Do you handle investor verification?', a: 'We integrate with identity and accreditation providers you choose. The verification decisions and responsibility remain with you and those providers.' },
    { q: 'Do you promise returns or liquidity for tokens?', a: 'No. We build software; we do not set valuations or promise income, returns or the ability to resell.' },
    { q: 'Do you hold assets, keys or investor funds?', a: 'No. We do not act as issuer, broker, custodian or exchange.' },
    { q: 'Can you work with our existing systems?', a: 'Yes. We integrate with registers, accounting, identity and reporting systems you already use, after reviewing how they work.' },
    { q: 'What does it cost and how long does it take?', a: 'There is no price list and we do not quote dates before scope is known. A written scope and figure follow discovery.' },
  ],
  related: ['blockchain-development', 'defi-protocol-development', 'custom-software-development'],
}

export const FAQ_ITEMS = CONTENT.faq
