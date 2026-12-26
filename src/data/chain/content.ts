/*
  Copy for /services/blockchain-development.

  No price, delivery date, yield, token performance, regulatory outcome or
  security guarantee is stated. Related work uses only what the site already
  says about each project; P2PxBT is not used.
*/
import type { ServiceContent } from '@/components/service/Common'

export const PAGE = {
  path: '/services/blockchain-development',
  title: 'Blockchain Development Company',
  h1: 'Blockchain Development',
  description: 'Blockchain development: smart contracts, dApps, EVM and non-EVM chains, Layer 2, wallets, indexing, oracles, cross-chain integrations and testing.',
}

export const HERO = {
  headline: ['Blockchain systems', 'built to be inspected.'] as [string, string],
  sub: 'Smart contracts, wallets, indexing and the services around them, designed so every step of a transaction can be tested, traced and explained.',
  primary: 'Discuss your project',
  secondary: 'Open the Transaction Studio',
}

export const CONTENT: ServiceContent = {
  page: PAGE,
  audience: {
    eyebrow: 'Who this is for',
    title: 'For teams whose product depends on a chain.',
    items: [
      { who: 'Startups building on-chain', v: 'You need contracts, an app and the data layer, built so a security reviewer can follow them.' },
      { who: 'Companies adding blockchain', v: 'An existing product needs a wallet, a token or on-chain records without rebuilding everything else.' },
      { who: 'Protocol and DAO teams', v: 'You have a design and need engineering that tests it against how it will actually be used.' },
      { who: 'Teams with a prototype', v: 'A working demo exists and needs production engineering: tests, monitoring and a release process.' },
    ],
  },
  principles: {
    title: 'On-chain code is public and hard to change.',
    items: [
      { say: 'Behaviour is written down before it is coded.', why: 'Each contract starts with a plain-language specification of what must always be true. Tests are written against that, not against the code.' },
      { say: 'Boring patterns, used deliberately.', why: 'We build on widely reviewed libraries and keep new, unproven logic to the places the product genuinely needs it.' },
      { say: 'Everything around the chain is engineered too.', why: 'Wallet flows, indexing, price feeds and monitoring decide whether the product feels reliable, so they are built to the same standard.' },
      { say: 'Reviewed by someone who did not write it.', why: 'We arrange independent review for contracts that will hold value. A review reduces risk; it does not remove it, and we say so.' },
    ],
  },
  coverage: {
    eyebrow: 'What we build',
    title: 'The contracts, and everything that makes them usable.',
    groups: [
      { name: 'On-chain', does: 'Code that runs on the network.', items: [
        { k: 'Smart contracts', v: 'Tokens, vaults, escrow, registries and access control, with upgrade and pause paths decided up front.' },
        { k: 'EVM ecosystems', v: 'Ethereum and EVM-compatible networks, with the tooling and audit practice that goes with them.' },
        { k: 'Non-EVM ecosystems', v: 'Networks with different account and program models. We assess fit first and say plainly where we would involve a specialist.' },
        { k: 'Layer 2 and rollups', v: 'Deploying to and integrating with rollups, including how finality and bridging differ from the base layer.' },
        { k: 'Cross-chain integrations', v: 'Messaging and asset movement between networks, designed around what happens when a message is late or fails.' },
      ] },
      { name: 'Around the chain', does: 'What users and systems touch.', items: [
        { k: 'dApps', v: 'Interfaces that make transaction state, fees and failures understandable to a person.' },
        { k: 'Wallets', v: 'Connection, signing and session flows for common wallets, and account abstraction where it fits.' },
        { k: 'Blockchain infrastructure', v: 'Node and RPC access, redundancy, key handling practices and deployment pipelines.' },
        { k: 'Indexing', v: 'Event pipelines and query layers so the app reads fast, correct data without scanning the chain.' },
        { k: 'Oracles', v: 'Price and data feeds with staleness checks, bounds and a defined behaviour when the feed fails.' },
      ] },
      { name: 'Assurance', does: 'How we find problems early.', items: [
        { k: 'Testing', v: 'Unit, integration, fork and property-based tests, written to include attacks and failure cases.' },
        { k: 'Security', v: 'Static analysis, internal review and coordination of independent audits. No audit can guarantee the absence of defects.' },
        { k: 'Monitoring and response', v: 'Alerts on contract events and balances, and a written plan for pausing and communicating if something looks wrong.' },
      ] },
    ],
  },
  scope: {
    eyebrow: 'Commitments and limits',
    title: 'What the work includes, and what nobody can promise.',
    intro: 'Blockchain work is easy to oversell. These are the boundaries we work inside.',
    keepTitle: 'What we commit to',
    keep: ['A written specification of behaviour before contracts are built', 'Tests that include failure and attack cases, handed over with the code', 'Coordination of independent review for value-holding contracts', 'Documentation another engineer can take over'],
    waitTitle: 'What we do not promise',
    wait: ['That a contract is free of vulnerabilities, even after an audit', 'Token price, adoption, trading volume or returns', 'Legal or regulatory approval in any jurisdiction', 'Launch dates before the scope is known'],
  },
  stack: {
    file: 'chain.stack',
    intro: 'The usual starting set, adapted to the network and your existing team.',
    rows: [
      { key: 'contracts', parts: [['Solidity'], ['Rust'], ['OpenZeppelin']] },
      { key: 'testing', parts: [['Foundry'], ['Hardhat'], ['Slither']] },
      { key: 'client', parts: [['TypeScript', 'typescript'], ['React'], ['Next.js'], ['viem'], ['wagmi']] },
      { key: 'data', parts: [['The Graph'], ['PostgreSQL'], ['Python', 'python']] },
      { key: 'delivery', parts: [['Node.js'], ['GitHub'], ['Docker']] },
    ],
  },
  method: {
    eyebrow: 'Development methodology',
    title: 'Specify, attack, build, review, release.',
    intro: 'Steps three and four repeat for each component. Nothing that holds value is released without independent review.',
    loop: [2, 3],
    steps: [
      { k: 'Specify', we: 'Write what each contract must always do and never do, who holds which permission and what happens when something fails.', you: 'Confirm the rules and who the administrators are.' },
      { k: 'Model threats', we: 'List how the system could be attacked or misused, including oracle failure, key loss and upgrade mistakes.', you: 'Add what you know about your users and counterparties.' },
      { k: 'Build and test', we: 'Implement in small pieces on a public test network, with tests written first for the risky parts.', you: 'Try the working app and report what confuses you.' },
      { k: 'Review', we: 'Internal review and static analysis each cycle; arrange independent audit before any value is at stake.', you: 'Choose the auditor and decide how to respond to findings.' },
      { k: 'Release', we: 'Deploy with verified source, monitoring and a rehearsed pause and recovery path.', you: 'Control the deployer and admin keys, ideally through a multi-signature wallet.' },
      { k: 'Operate', we: 'Watch alerts, tune infrastructure and support upgrades through your governance process.', you: 'Decide changes and approve upgrades.' },
    ],
  },
  engagement: {
    eyebrow: 'Engagement models',
    title: 'Three ways to work together, none with a price list.',
    intro: 'Cost follows scope and the amount of review required. Figures are given in writing after discovery and before work starts.',
    models: [
      { name: 'Fixed-scope build', fits: 'The contract and app behaviour is already specified.', how: 'Scope, deliverables and figure are agreed in writing first. Changes are written down and agreed before they are made.', you: 'What is in the first release.' },
      { name: 'Staged delivery', fits: 'The design is still evolving.', how: 'Work is split into stages, each agreed after the last has been demonstrated on a test network.', you: 'Whether to continue after each stage.' },
      { name: 'Ongoing engineering', fits: 'After launch, or for an existing protocol.', how: 'A recurring arrangement for monitoring, upgrades and new features, with scope agreed each period.', you: 'What the team works on next.' },
    ],
  },
  ownership: {
    eyebrow: 'Ownership and custody',
    title: 'Your code, your keys.',
    items: [
      { k: 'The code', v: 'You receive the repository with history, tests and documentation. The assignment of rights is set out in the written agreement.' },
      { k: 'Keys and admin rights', v: 'Deployer, admin and upgrade permissions are held by you or your multi-signature wallet. Custody of keys or funds is not part of our service.' },
      { k: 'Accounts', v: 'Node providers, indexing and hosting accounts are opened in your name.' },
      { k: 'Licences', v: 'Open-source libraries keep their own licences and are listed. This page is a description, not a contract.' },
    ],
  },
  work: {
    eyebrow: 'Related work',
    title: 'Public projects from our work page.',
    intro: 'Shown as related work, not as case studies of the services above. No usage figures, funds or client outcomes are claimed.',
    items: [
      { name: 'L1 Chain', year: '2025', poster: '/posters/l1.jpg', problem: 'Blockchain infrastructure', shows: 'A zk-rollup settling to Ethereum and fully EVM equivalent, so existing contracts and tools work unchanged.', tech: ['Rust', 'Solidity', 'Go'] },
      { name: 'PREDIKT', year: '2025', poster: '/posters/predikt.jpg', problem: 'On-chain settlement', shows: 'A prediction market where positions settle on-chain and the odds are the order book read back to you.', tech: ['Solidity', 'React', 'The Graph'] },
      { name: 'HYPE Terminal', year: '2026', poster: '/posters/terminal.jpg', problem: 'A live interface to a market', shows: 'Depth-of-book, funding, liquidation distance and open positions on one screen, streaming without a reload.', tech: ['React', 'WebSocket', 'Web3'] },
    ],
  },
  faq: [
    { q: 'Do you build on EVM and non-EVM chains?', a: 'Primarily EVM networks and Layer 2 rollups. For other ecosystems we assess fit first, and say plainly if a specialist is needed for part of the work.' },
    { q: 'Will you guarantee the contracts are secure?', a: 'No one can. We follow reviewed patterns, test attack cases, use static analysis and arrange independent audits for value-holding code, which reduces risk but does not remove it.' },
    { q: 'Do you hold our keys or funds?', a: 'No. Deployer and admin permissions sit with you or your multi-signature wallet. Custody is not part of our service.' },
    { q: 'What does it cost and how long does it take?', a: 'There is no price list and we do not quote dates before the scope is known. After discovery you receive a written scope and figure before work begins.' },
    { q: 'Can you integrate with the wallet our users already have?', a: 'Yes. We build connection and signing flows for common wallets and test them on the networks you target.' },
    { q: 'How do you handle price feeds and other oracle data?', a: 'Feeds are checked for staleness and sensible bounds, and the contract has a defined, tested behaviour for when data is missing or wrong.' },
    { q: 'Can you work with our existing contracts?', a: 'Yes. We can review, test and extend existing code, but we cannot warrant code we did not write beyond the work we are engaged to do.' },
    { q: 'Do you help with audits?', a: 'We prepare the code, documentation and tests and coordinate with an independent auditor you choose. Audits are performed by those firms, not by us.' },
    { q: 'Do you advise on tokens, investment or regulation?', a: 'No. We build the technology. Legal, tax and regulatory questions belong with qualified advisers in your jurisdiction.' },
  ],
  related: ['defi-protocol-development', 'tokenization-rwa', 'full-stack-development'],
}

export const FAQ_ITEMS = CONTENT.faq
