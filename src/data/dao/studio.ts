/*
  Governance Simulator rules. Members, balances, signers and the treasury are
  made up; no wallet, token or chain is involved. Pure functions.
*/
export const MEMBERS = [
  { id: 'ada', name: 'Ada', tokens: 300 }, { id: 'ben', name: 'Ben', tokens: 250 }, { id: 'cy', name: 'Cy', tokens: 200 },
  { id: 'dee', name: 'Dee', tokens: 150 }, { id: 'eli', name: 'Eli', tokens: 60 }, { id: 'fay', name: 'Fay', tokens: 40 },
] as const
export type MemberId = (typeof MEMBERS)[number]['id']
export type Vote = 'for' | 'against' | 'abstain' | null
export const TREASURY = 1000
export const SPEND_CAP = 0.1 /* a single proposal above this share of the treasury needs a supermajority */
export const SIGNERS = ['Signer 1', 'Signer 2', 'Signer 3', 'Signer 4', 'Signer 5'] as const
export const REQUIRED_SIGNERS = 3

export type State = {
  quorum: number; threshold: 50 | 60 | 66; amount: number
  delegate: Record<MemberId, MemberId>; votes: Record<MemberId, Vote>
  signed: boolean[]; executed: boolean
}
const ownDelegates = () => Object.fromEntries(MEMBERS.map((m) => [m.id, m.id])) as Record<MemberId, MemberId>
const noVotes = () => Object.fromEntries(MEMBERS.map((m) => [m.id, null])) as Record<MemberId, Vote>
export const initialState = (): State => ({ quorum: 30, threshold: 50, amount: 50, delegate: ownDelegates(), votes: noVotes(), signed: [false, false, false, false, false], executed: false })
export type Act =
  | { type: 'quorum'; v: number } | { type: 'threshold'; v: State['threshold'] } | { type: 'amount'; v: number }
  | { type: 'delegate'; id: MemberId; to: MemberId } | { type: 'vote'; id: MemberId; v: Vote }
  | { type: 'sign'; i: number } | { type: 'execute' } | { type: 'reset' }

export function reduce(s: State, a: Act): State {
  const open = { executed: false, signed: [false, false, false, false, false] }
  switch (a.type) {
    case 'quorum': return { ...s, quorum: Math.max(10, Math.min(60, Math.round(a.v))), ...open }
    case 'threshold': return { ...s, threshold: a.v, ...open }
    case 'amount': return { ...s, amount: Math.max(0, Math.min(400, Math.round(a.v))), ...open }
    case 'delegate': {
      /* a member cannot receive delegation from someone who has delegated to a third person (one level only) */
      const delegate = { ...s.delegate, [a.id]: a.to }
      const votes = { ...s.votes, [a.id]: a.to === a.id ? s.votes[a.id] : null }
      return { ...s, delegate, votes, ...open }
    }
    case 'vote': return s.delegate[a.id] === a.id ? { ...s, votes: { ...s.votes, [a.id]: s.votes[a.id] === a.v ? null : a.v }, ...open } : s
    case 'sign': return s.executed ? s : { ...s, signed: s.signed.map((x, i) => (i === a.i ? !x : x)) }
    case 'execute': { const t = tally(s); return t.passed && !s.executed && s.signed.filter(Boolean).length >= REQUIRED_SIGNERS ? { ...s, executed: true } : s }
    case 'reset': return initialState()
  }
}

export function tally(s: State) {
  const power = Object.fromEntries(MEMBERS.map((m) => [m.id, 0])) as Record<MemberId, number>
  for (const m of MEMBERS) power[s.delegate[m.id]] += m.tokens
  let f = 0, a = 0, ab = 0
  for (const m of MEMBERS) { const v = s.votes[m.id]; if (v === 'for') f += power[m.id]; else if (v === 'against') a += power[m.id]; else if (v === 'abstain') ab += power[m.id] }
  const total = MEMBERS.reduce((x, m) => x + m.tokens, 0)
  const turnout = ((f + a + ab) / total) * 100
  const decided = f + a
  const approval = decided ? (f / decided) * 100 : 0
  const big = s.amount > TREASURY * SPEND_CAP
  const required = big ? Math.max(66, s.threshold) : s.threshold
  const quorumMet = turnout >= s.quorum
  const approved = decided > 0 && approval >= required && (required === 50 ? approval > 50 : true)
  const passed = quorumMet && approved
  const signers = s.signed.filter(Boolean).length
  const status = s.executed ? 'Executed' : !quorumMet ? (f + a + ab === 0 ? 'Voting open' : 'Quorum not reached') : !approved ? 'Rejected' : signers >= REQUIRED_SIGNERS ? 'Ready to execute' : 'Passed, waiting for signers'
  const brief = `DAO governance brief (illustrative, from the Governance Simulator)\nRules explored: quorum ${s.quorum}%, approval ${required}%${big ? ' (supermajority because the spend is large)' : ''}, delegation, ${REQUIRED_SIGNERS}-of-${SIGNERS.length} multisig execution.\nTell us about your community, token or membership model, and how funds should be controlled.`
  return { power, f, a, ab, total, turnout, approval, required, big, quorumMet, approved, passed, signers, status, brief, treasury: TREASURY - (s.executed ? s.amount : 0) }
}
