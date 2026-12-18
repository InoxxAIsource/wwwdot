/*
  Blockchain Transaction Studio rules. Everything here is synthetic: a made-up
  network, made-up balances and made-up fee units. No wallet, node or real
  chain is contacted. Pure functions so the tests can exercise them directly.
*/
export type ActionId = 'transfer' | 'swap' | 'stake' | 'bridge'
export type NetworkId = 'l1' | 'l2' | 'alt'
export type PriorityId = 'low' | 'standard' | 'high'
export type FaultId = 'none' | 'allowance' | 'slippage' | 'oracle' | 'lowfee'

export const ACTIONS = [
  { id: 'transfer', label: 'Token transfer', hint: 'Send a token to another address', gas: 52000, call: 'transfer(to, amount)', event: 'Transfer', before: [['SYN balance (you)', '1,000.00'], ['SYN balance (recipient)', '0.00']], after: [['SYN balance (you)', '900.00'], ['SYN balance (recipient)', '100.00']] },
  { id: 'swap', label: 'Swap in a pool', hint: 'Exchange one token for another', gas: 182000, call: 'swapExactIn(tokenIn, amountIn, minOut)', event: 'Swap', before: [['SYN-A (you)', '500.00'], ['SYN-B (you)', '0.00']], after: [['SYN-A (you)', '400.00'], ['SYN-B (you)', '197.40']] },
  { id: 'stake', label: 'Deposit into a vault', hint: 'Lock tokens in a contract for shares', gas: 121000, call: 'deposit(amount, receiver)', event: 'Deposit', before: [['SYN balance (you)', '1,000.00'], ['Vault shares (you)', '0.00']], after: [['SYN balance (you)', '800.00'], ['Vault shares (you)', '200.00']] },
  { id: 'bridge', label: 'Cross-chain message', hint: 'Ask a contract on another network to act', gas: 240000, call: 'sendMessage(dstChain, payload)', event: 'MessageSent', before: [['Messages sent', '0'], ['Messages executed on target', '0']], after: [['Messages sent', '1'], ['Messages executed on target', '1']] },
] as const

export const NETWORKS = [
  { id: 'l1', label: 'EVM Layer 1', hint: 'Base layer: higher fees, direct finality', base: 30, include: 'Included in a block', finalise: 'Finalised after the network’s finality window', model: 'Account model, EVM' },
  { id: 'l2', label: 'EVM Layer 2 rollup', hint: 'Cheaper, settles to the base layer later', base: 2, include: 'Ordered by the sequencer (soft confirmation)', finalise: 'Batch posted and settled on Layer 1', model: 'Account model, EVM' },
  { id: 'alt', label: 'Non-EVM network', hint: 'Different account and program model', base: 6, include: 'Confirmed in a slot', finalise: 'Slot finalised by validators', model: 'Program and account model, not EVM' },
] as const

export const PRIORITIES = [
  { id: 'low', label: 'Low', mult: 0.6 },
  { id: 'standard', label: 'Standard', mult: 1 },
  { id: 'high', label: 'High', mult: 1.8 },
] as const

export const FAULTS = [
  { id: 'none', label: 'No fault', only: null },
  { id: 'allowance', label: 'Missing token approval', only: ['swap', 'stake'] },
  { id: 'slippage', label: 'Price moves before inclusion', only: ['swap'] },
  { id: 'oracle', label: 'Stale price feed', only: ['swap', 'stake', 'bridge'] },
  { id: 'lowfee', label: 'Fee too low for current demand', only: null },
] as const

export const STEPS = ['Compose', 'Simulate', 'Sign', 'Broadcast', 'Include', 'Finalise', 'Index'] as const

export type State = { action: ActionId; network: NetworkId; priority: PriorityId; fault: FaultId; reached: number }
export const initialState = (): State => ({ action: 'swap', network: 'l2', priority: 'standard', fault: 'none', reached: 0 })

export type Act =
  | { type: 'action'; id: ActionId }
  | { type: 'network'; id: NetworkId }
  | { type: 'priority'; id: PriorityId }
  | { type: 'fault'; id: FaultId }
  | { type: 'next' }
  | { type: 'run' }
  | { type: 'reset' }

export const faultAllowed = (fault: FaultId, action: ActionId) => {
  const f = FAULTS.find((x) => x.id === fault)!
  return !f.only || (f.only as readonly string[]).includes(action)
}

export function reduce(s: State, a: Act): State {
  switch (a.type) {
    case 'action': return { ...s, action: a.id, fault: faultAllowed(s.fault, a.id) ? s.fault : 'none', reached: 0 }
    case 'network': return { ...s, network: a.id, reached: 0 }
    case 'priority': return { ...s, priority: a.id, reached: 0 }
    case 'fault': return faultAllowed(a.id, s.action) ? { ...s, fault: a.id, reached: 0 } : s
    case 'next': return { ...s, reached: Math.min(STEPS.length, s.reached + 1) }
    case 'run': return { ...s, reached: STEPS.length }
    case 'reset': return initialState()
  }
}

/* Where a fault stops the transaction, and what it costs. */
const FAILURES: Record<Exclude<FaultId, 'none'>, { at: number; reason: string; fee: boolean; catches: string; response: string }> = {
  allowance: { at: 1, reason: 'Simulation reverted: insufficient allowance', fee: false, catches: 'A test that calls the function without approving the token first.', response: 'Caught while simulating, before anything is signed. The app asks for the approval and tries again. No fee is spent.' },
  slippage: { at: 4, reason: 'Reverted: output below the minimum you set', fee: true, catches: 'A fork test that moves the price between simulation and inclusion.', response: 'The contract refuses the trade. The fee for the failed attempt is still spent; the app explains this and offers a wider limit.' },
  oracle: { at: 4, reason: 'Reverted: price feed is stale', fee: true, catches: 'A test where the feed stops updating or returns an out-of-range value.', response: 'The contract refuses to act on old data rather than guess. Monitoring alerts the operators about the feed.' },
  lowfee: { at: 3, reason: 'Pending: fee is below the current minimum', fee: false, catches: 'A load test with a congested fee market.', response: 'Not included. The app offers to replace the transaction with the same nonce and a higher fee, or cancel it.' },
}

/* Small deterministic hash so the synthetic transaction id changes with the inputs. */
const fnv = (str: string) => { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) } return (h >>> 0).toString(16).padStart(8, '0') }

export type StepView = { name: string; detail: string; status: 'done' | 'active' | 'failed' | 'skipped' | 'pending' }

export function trace(s: State) {
  const act = ACTIONS.find((x) => x.id === s.action)!
  const net = NETWORKS.find((x) => x.id === s.network)!
  const pri = PRIORITIES.find((x) => x.id === s.priority)!
  const fault = s.fault === 'none' ? null : FAILURES[s.fault]
  const effectiveFault = s.fault === 'lowfee' && s.priority !== 'low' ? null : fault
  const fee = Math.round((act.gas * net.base * pri.mult) / 1000)
  const failAt = effectiveFault ? effectiveFault.at : -1
  const details = [
    `Encode ${act.call} for the ${net.label}`,
    'Dry-run the call against current state',
    'Your synthetic wallet signs the message; no key leaves the wallet',
    `Send to a node with ${pri.label.toLowerCase()} fee priority`,
    net.include,
    net.finalise,
    `Read the ${act.event} event into the app’s database`,
  ]
  const steps: StepView[] = STEPS.map((name, i) => {
    let status: StepView['status']
    if (failAt >= 0 && i > failAt) status = 'skipped'
    else if (i === failAt && s.reached > i) status = 'failed'
    else if (i < s.reached) status = 'done'
    else if (i === s.reached) status = 'active'
    else status = 'pending'
    return { name, detail: details[i], status }
  })
  const finished = failAt < 0 ? s.reached >= STEPS.length : s.reached > failAt
  const included = failAt < 0 || failAt > 4 ? s.reached > 4 : false
  const succeeded = failAt < 0 && s.reached >= STEPS.length
  const indexed = succeeded
  const hash = `0x${fnv(`${s.action}${s.network}${s.priority}${s.fault}`)}${fnv(`${s.fault}${s.network}${s.action}`)}…`
  return {
    action: act, network: net, priority: pri,
    steps, fee, gas: act.gas, hash,
    failure: effectiveFault && s.reached > effectiveFault.at ? effectiveFault : null,
    feeSpent: effectiveFault ? (effectiveFault.fee && s.reached > effectiveFault.at ? fee : 0) : s.reached > 4 ? fee : 0,
    stateRows: included || succeeded ? act.after : act.before,
    stateChanged: included || succeeded,
    events: included || succeeded ? [`${act.event}(…)`] : [],
    indexed, finished, succeeded,
    outcome: !finished ? 'In progress' : succeeded ? 'Succeeded' : effectiveFault?.at === 3 ? 'Not included' : 'Failed',
  }
}
