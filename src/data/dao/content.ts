/*
  Copy for /services/dao-governance. No treasury figure, voting outcome,
  token value, legal status or security guarantee is stated. The studio uses
  clearly labelled synthetic members, balances and treasury.
*/
import type { ServiceContent } from '@/components/service/Common'
import { ENGAGEMENT_INTRO, modelsFor, ownershipFor } from '@/data/service/shared'

export const PAGE = {
  path: '/services/dao-governance',
  title: 'DAO Development & Governance Systems',
  h1: 'DAO Development',
  description: 'DAO development: governance platforms, proposals, voting, delegation, treasury management, multisig integrations, execution controls and governance analytics.',
}
export const HERO = {
  headline: ['Governance members', 'can actually follow.'] as [string, string],
  sub: 'Proposals, voting, delegation and treasury controls built so every decision is visible, rule-bound and carried out as agreed.',
  primary: 'Discuss your DAO',
  secondary: 'Open the Governance Simulator',
}
export const CONTENT: ServiceContent = {
  page: PAGE,
  audience: {
    eyebrow: 'Who this is for',
    title: 'For communities that make decisions together.',
    items: [
      { who: 'Protocol teams', v: 'You are handing decisions to token holders and need the machinery to do it responsibly.' },
      { who: 'Investment and grant collectives', v: 'Members pool funds and need clear approval, spending limits and reporting.' },
      { who: 'Community and creator organisations', v: 'You want members to shape decisions without a heavy process.' },
      { who: 'Existing DAOs', v: 'Participation is low, delegation is opaque or execution is manual.' },
    ],
  },
  principles: {
    title: 'Legitimate decisions need legible rules.',
    items: [
      { say: 'Every rule is visible before a vote.', why: 'Quorum, thresholds, delays and spending caps are shown on the proposal, so members know what passing means.' },
      { say: 'Votes lead to execution.', why: 'Approved actions are carried out by contracts or multisig signers under the rules the vote set, not by trust.' },
      { say: 'Power is delegable and traceable.', why: 'Members can delegate and take back their voting power, and anyone can see where it sits.' },
      { say: 'Treasuries have guardrails.', why: 'Spending limits, delays and permissions keep one decision from emptying the treasury.' },
    ],
  },
  coverage: {
    eyebrow: 'What we build',
    title: 'From proposal to treasury.',
    groups: [
      { name: 'Decide', does: 'How decisions are made.', items: [
        { k: 'Governance platforms', v: 'A home for proposals, discussion, voting and results, matched to your community.' },
        { k: 'Proposals', v: 'Templates, required fields, thresholds and stages from draft to execution.' },
        { k: 'Voting', v: 'On-chain or off-chain voting with quorum and approval rules you define.' },
        { k: 'Delegation', v: 'Delegate and revoke voting power, with delegate profiles and history.' },
      ] },
      { name: 'Act', does: 'How decisions are carried out.', items: [
        { k: 'Treasury management', v: 'Balances, budgets, spending limits and reporting for funds the DAO holds.' },
        { k: 'Multisig integrations', v: 'Connect to multi-signature wallets so approved actions need the right signers.' },
        { k: 'Execution controls', v: 'Delays, cancellation windows and checks between a passed vote and its action.' },
      ] },
      { name: 'Oversee', does: 'How the DAO stays accountable.', items: [
        { k: 'Permissions', v: 'Who can create, amend, pause or execute, mapped to roles and recorded.' },
        { k: 'Governance analytics', v: 'Participation, voting power concentration and proposal outcomes, shown plainly.' },
        { k: 'Testing and security', v: 'Tests for rule edge cases, plus coordination of independent review. No review guarantees safety.' },
      ] },
    ],
  },
  scope: {
    eyebrow: 'Commitments and limits',
    title: 'What we build, and what is not ours to promise.',
    intro: 'DAOs sit across technology, community and law. We build the software only.',
    keepTitle: 'What we commit to',
    keep: ['Governance rules implemented exactly as your community specifies', 'Execution paths tested for edge cases and abuse', 'Permissions and admin actions recorded and visible', 'Documentation members and signers can follow'],
    waitTitle: 'What we do not promise',
    wait: ['Participation, fair outcomes or protection from governance attacks', 'That a DAO has legal status or limited liability anywhere', 'Treasury value, token price or returns', 'Legal, tax or investment advice'],
  },
  stack: {
    file: 'dao.stack',
    intro: 'The usual starting set. Wallets and multisig providers follow your community.',
    rows: [
      { key: 'contracts', parts: [['Solidity'], ['OpenZeppelin']] },
      { key: 'interface', parts: [['TypeScript', 'typescript'], ['React'], ['Next.js']] },
      { key: 'data', parts: [['The Graph'], ['PostgreSQL'], ['Python', 'python']] },
      { key: 'treasury', parts: [['Multisig wallets']] },
    ],
  },
  method: {
    eyebrow: 'Development methodology',
    title: 'Write the constitution, then build it.',
    intro: 'Steps three and four repeat. Rules are tested against scenarios, including attacks, before any treasury is connected.',
    loop: [2, 3],
    steps: [
      { k: 'Define the rules', we: 'Turn your governance into precise rules: who proposes, who votes, thresholds, delays and spending limits.', you: 'Agree the rules with your community and advisers.' },
      { k: 'Model scenarios', we: 'Run through close votes, low turnout, delegation shifts and malicious proposals.', you: 'Choose how the DAO should respond.' },
      { k: 'Build and test', we: 'Build on a test network with tests for each rule and failure.', you: 'Run a mock vote with members.' },
      { k: 'Review', we: 'Internal review each cycle and independent security review before funds are connected.', you: 'Choose the reviewer and respond to findings.' },
      { k: 'Controlled launch', we: 'Release with conservative limits and the permissions you set.', you: 'Hold the signer keys and admin roles.' },
      { k: 'Operate and adapt', we: 'Report on participation and support rule changes through your own process.', you: 'Decide changes by your governance.' },
    ],
  },
  engagement: { eyebrow: 'Engagement models', title: 'Three ways to work together, none with a price list.', intro: ENGAGEMENT_INTRO, models: modelsFor('Governance rules are already agreed.', 'The community is still settling its rules.', 'The DAO is live and evolving.') },
  ownership: { eyebrow: 'Ownership and custody', title: 'Your DAO, your keys.', items: ownershipFor({ k: 'Keys and permissions', v: 'Signer, admin and upgrade permissions belong to your DAO or its multisig. Holding keys or treasury funds is not part of our service.' }) },
  work: {
    eyebrow: 'Related work',
    title: 'Public projects from our work page.',
    intro: 'We have no public DAO case study to show, and do not present these as one. They show on-chain settlement and chain infrastructure. No treasuries, votes or client outcomes are claimed.',
    items: [
      { name: 'PREDIKT', year: '2025', poster: '/posters/predikt.jpg', problem: 'On-chain settlement', shows: 'A prediction market where positions settle on-chain and the odds are the order book read back to you.', tech: ['Solidity', 'React', 'The Graph'] },
      { name: 'L1 Chain', year: '2025', poster: '/posters/l1.jpg', problem: 'Blockchain infrastructure', shows: 'A zk-rollup settling to Ethereum and fully EVM equivalent, so existing contracts and tools work unchanged.', tech: ['Rust', 'Solidity', 'Go'] },
    ],
  },
  faq: [
    { q: 'Do you provide a legal wrapper for our DAO?', a: 'No. We build software. Legal structure and status depend on your jurisdiction and need qualified legal advice.' },
    { q: 'Can voting be on-chain and off-chain?', a: 'Yes. Off-chain voting is cheaper for members; on-chain voting is directly enforceable. The trade-off is discussed with you.' },
    { q: 'How does delegation work?', a: 'Members can assign their voting power to another member and take it back. The Governance Simulator above shows the idea with made-up members.' },
    { q: 'How are treasury spends protected?', a: 'Through spending limits, delays, cancellation windows and multisig approval, all set by your rules. No design removes all risk.' },
    { q: 'Can a governance attack happen?', a: 'It is a real risk in any DAO. We test rules against such scenarios and can set protections, but cannot promise immunity.' },
    { q: 'Do you hold keys or funds?', a: 'No. Keys and treasury permissions stay with your DAO or its multisig.' },
    { q: 'Which wallets and multisigs can you integrate?', a: 'Common wallets and widely used multisig tools on the networks you target. We confirm compatibility in discovery.' },
    { q: 'What does it cost and how long does it take?', a: 'There is no price list and we do not quote dates before scope is known. A written scope and figure follow discovery.' },
  ],
  related: ['blockchain-development', 'defi-protocol-development', 'tokenization-rwa'],
}
export const FAQ_ITEMS = CONTENT.faq
