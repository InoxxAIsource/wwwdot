/*
  Copy for /services/defi-protocol-development.

  No yield, return, price, volume, delivery date or security guarantee is
  stated. Related work uses only what the site already says about each project.
*/
import type { ServiceContent } from '@/components/service/Common'

export const PAGE = {
  path: '/services/defi-protocol-development',
  title: 'DeFi Protocol Development Company',
  h1: 'DeFi Protocol Development',
  description: 'DeFi protocol development: decentralized exchanges, AMMs, liquidity pools, lending, staking, collateral and liquidation logic, governance and risk controls.',
}

export const HERO = {
  headline: ['Protocols that stay', 'solvent under stress.'] as [string, string],
  sub: 'Exchanges, lending markets and staking systems designed around the moments that break them: sharp price moves, thin liquidity and bad inputs.',
  primary: 'Discuss your protocol',
  secondary: 'Open the Protocol Simulator',
}

export const CONTENT: ServiceContent = {
  page: PAGE,
  audience: {
    eyebrow: 'Who this is for',
    title: 'For teams building financial logic on-chain.',
    items: [
      { who: 'DeFi founders', v: 'You have a mechanism design and need it engineered, tested against attacks and made usable.' },
      { who: 'Existing protocols', v: 'You need new markets, a v2, or an independent engineering team for upgrades.' },
      { who: 'Trading and fintech companies', v: 'You want exchange or lending functionality on-chain, with the controls an operator needs.' },
      { who: 'Communities and DAOs', v: 'You need governance and treasury tooling whose rules are enforced by code and written down.' },
    ],
  },
  principles: {
    title: 'In DeFi, the edge cases are the product.',
    items: [
      { say: 'Design for the bad day first.', why: 'Price crashes, thin liquidity, failing feeds and congested networks decide whether a protocol survives. We model them before we write code.' },
      { say: 'Parameters are decisions, not defaults.', why: 'Loan limits, fees and thresholds are chosen with you, tested against scenarios and documented, so governance changes them knowingly.' },
      { say: 'Controls are part of the design.', why: 'Caps, pause switches, timelocks and price guards are built in from the start and tested like any other feature.' },
      { say: 'Honest about risk.', why: 'We describe what a design can and cannot protect against. No design removes market, oracle or smart contract risk.' },
    ],
  },
  coverage: {
    eyebrow: 'What we build',
    title: 'Markets, credit and the controls around them.',
    groups: [
      { name: 'Markets', does: 'Where assets are exchanged.', items: [
        { k: 'Decentralized exchanges', v: 'Swap venues with routing, fee design and a clear view of price impact.' },
        { k: 'Automated market makers', v: 'Constant-product and other curve designs, chosen for the assets being traded.' },
        { k: 'Liquidity pools', v: 'Deposit and withdrawal accounting, fee distribution and protection against rounding errors.' },
      ] },
      { name: 'Credit and yield', does: 'Where assets are lent, locked and rewarded.', items: [
        { k: 'Lending and borrowing', v: 'Markets with loan-to-value limits, interest accounting and repayment flows.' },
        { k: 'Collateral management', v: 'Supported assets, haircuts, caps and how each collateral’s risk is bounded.' },
        { k: 'Liquidation mechanisms', v: 'Who can liquidate, at what threshold, how much, with what penalty and what happens when no one does.' },
        { k: 'Staking and yield mechanisms', v: 'Reward accounting, lock-ups and emission schedules, built for correctness. We do not promise or forecast returns.' },
      ] },
      { name: 'Control', does: 'How the protocol is run and protected.', items: [
        { k: 'Governance', v: 'Proposal, voting and timelock contracts, with permissions mapped to who is accountable.' },
        { k: 'Protocol risk controls', v: 'Price deviation guards, borrow caps, pause switches and rate limits, each with a tested effect.' },
        { k: 'Testing and security', v: 'Scenario, fuzz and fork testing, plus coordination of independent audits. No audit guarantees safety.' },
        { k: 'Interfaces and monitoring', v: 'Dashboards that show positions, health and system state clearly, and alerts for operators.' },
      ] },
    ],
  },
  scope: {
    eyebrow: 'Commitments and limits',
    title: 'What the work includes, and what nobody can promise.',
    intro: 'Financial code attracts attackers and exaggeration in equal measure. We avoid the second.',
    keepTitle: 'What we commit to',
    keep: ['Scenario and attack tests for each market and control', 'Written parameters with the reasoning behind each', 'Coordination of independent review before value is at stake', 'Operator runbooks for pausing, upgrading and responding'],
    waitTitle: 'What we do not promise',
    wait: ['Returns, yield, volume or token price', 'That a protocol cannot be exploited, even after audits', 'That liquidations will always be profitable or timely', 'Legal or regulatory approval, or advice on whether a product is permitted'],
  },
  stack: {
    file: 'defi.stack',
    intro: 'The usual starting set. Network and tooling follow where your liquidity and users are.',
    rows: [
      { key: 'contracts', parts: [['Solidity'], ['OpenZeppelin'], ['Rust']] },
      { key: 'testing', parts: [['Foundry'], ['Hardhat'], ['Echidna']] },
      { key: 'interface', parts: [['TypeScript', 'typescript'], ['React'], ['Next.js'], ['viem']] },
      { key: 'data', parts: [['The Graph'], ['PostgreSQL'], ['Python', 'python']] },
      { key: 'operations', parts: [['Node.js'], ['GitHub'], ['Docker'], ['Redis']] },
    ],
  },
  method: {
    eyebrow: 'Development methodology',
    title: 'Model it, break it, then build it.',
    intro: 'Steps two to four repeat for each module. Parameters are fixed only after scenarios have been run against them.',
    loop: [1, 3],
    steps: [
      { k: 'Mechanism design', we: 'Write the rules: who deposits, borrows, trades and liquidates, and what each is paid and protected from.', you: 'Own the design goals and who the protocol serves.' },
      { k: 'Scenario modelling', we: 'Simulate price crashes, thin markets, failing feeds and congestion against draft parameters.', you: 'Review the results and choose the risk you accept.' },
      { k: 'Build and test', we: 'Implement on a test network with unit, fuzz and fork tests, including deliberate attacks.', you: 'Use the test deployment and challenge it.' },
      { k: 'Review', we: 'Internal review each cycle, then independent audit before any funds are involved.', you: 'Select the auditor and respond to findings.' },
      { k: 'Staged launch', we: 'Release with conservative caps and monitoring, with a rehearsed pause and recovery path.', you: 'Decide limits and who holds admin rights.' },
      { k: 'Operate and adjust', we: 'Monitor, report and propose parameter changes through your governance process.', you: 'Approve changes and communicate with users.' },
    ],
  },
  engagement: {
    eyebrow: 'Engagement models',
    title: 'Three ways to work together, none with a price list.',
    intro: 'Cost follows scope, the number of markets and the review required. Figures are given in writing after discovery and before work starts.',
    models: [
      { name: 'Fixed-scope build', fits: 'The mechanism is already designed.', how: 'Scope, deliverables and figure are agreed in writing first. Changes are written down and agreed before they are made.', you: 'What is in the first release.' },
      { name: 'Staged delivery', fits: 'The design needs scenario work first.', how: 'Modelling, build and launch are separate stages, each agreed after the last has been demonstrated.', you: 'Whether to continue after each stage.' },
      { name: 'Ongoing engineering', fits: 'After launch, or for a live protocol.', how: 'A recurring arrangement for monitoring, upgrades and new markets, with scope agreed each period.', you: 'What the team works on next.' },
    ],
  },
  ownership: {
    eyebrow: 'Ownership and custody',
    title: 'Your protocol, your keys.',
    items: [
      { k: 'The code', v: 'You receive the repository with history, tests, scenario models and documentation. Rights are set out in the written agreement.' },
      { k: 'Admin rights and funds', v: 'Admin, upgrade and treasury permissions belong to you or your multi-signature wallet or governance. Custody of funds is not part of our service.' },
      { k: 'Parameters and models', v: 'The scenarios and reasoning behind each parameter are part of what you receive.' },
      { k: 'Licences', v: 'Open-source libraries keep their own licences and are listed. This page is a description, not a contract.' },
    ],
  },
  work: {
    eyebrow: 'Related work',
    title: 'Public projects from our work page.',
    intro: 'Shown as related work, not as DeFi case studies. No volumes, funds, yields or client outcomes are claimed.',
    items: [
      { name: 'HYPE Terminal', year: '2026', poster: '/posters/terminal.jpg', problem: 'A trading interface', shows: 'Depth-of-book, funding, liquidation distance and open positions on one screen, streaming without a reload.', tech: ['React', 'WebSocket', 'Web3'] },
      { name: 'PREDIKT', year: '2025', poster: '/posters/predikt.jpg', problem: 'On-chain markets', shows: 'A prediction market where positions settle on-chain and the odds are the order book read back to you.', tech: ['Solidity', 'React', 'The Graph'] },
      { name: 'L1 Chain', year: '2025', poster: '/posters/l1.jpg', problem: 'Underlying infrastructure', shows: 'A zk-rollup settling to Ethereum and fully EVM equivalent, so existing contracts and tools work unchanged.', tech: ['Rust', 'Solidity', 'Go'] },
    ],
  },
  faq: [
    { q: 'Do you design the economics, or only build them?', a: 'We help turn your mechanism into precise rules and test them with scenarios. Token economics, pricing and market decisions remain yours, and we do not provide financial advice.' },
    { q: 'Can you promise a certain yield or return?', a: 'No, and we would not build a page or product that implies one. Returns depend on markets and usage. The simulator above shows mechanics, not outcomes.' },
    { q: 'Are the contracts secure?', a: 'We use reviewed libraries, adversarial tests and independent audits, which reduce risk. No process can guarantee that a protocol cannot be exploited.' },
    { q: 'How do you handle liquidations?', a: 'The thresholds, penalties and close factors are set with you, tested against price scenarios and documented, including what happens if no liquidator acts.' },
    { q: 'What if a price feed fails?', a: 'The protocol defines and tests behaviour for stale or extreme data, such as pausing borrowing or limiting how far a single update can move the price.' },
    { q: 'Can governance change parameters?', a: 'Yes. Changes can pass through proposals and a timelock, with limits on what governance can alter. We map each permission to who is accountable.' },
    { q: 'Do you hold keys or funds?', a: 'No. Admin and treasury permissions stay with you or your multi-signature wallet.' },
    { q: 'What does it cost and how long does it take?', a: 'There is no price list and we do not quote dates before scope is known. A written scope and figure follow discovery.' },
    { q: 'Do you advise on whether a product is legal in my country?', a: 'No. Regulation differs by jurisdiction and product. Please take advice from qualified legal professionals.' },
  ],
  related: ['blockchain-development', 'tokenization-rwa', 'full-stack-development'],
}

export const FAQ_ITEMS = CONTENT.faq
