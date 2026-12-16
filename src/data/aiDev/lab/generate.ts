/*
  Experiment 05: generative and multimodal AI.

  A fictional product, its "photo" (drawn) and two short source documents.
  The draft is assembled from fixed sentences, each tied to the sources that
  support it. No generative model runs: the point is what grounding and review
  do with a draft.
*/
export type SourceId = 'photo' | 'spec' | 'care'
export const SOURCES: { id: SourceId; name: string; facts: string[] }[] = [
  { id: 'photo', name: 'Product photo', facts: ['Moss green body', 'Steel cap with carry loop'] },
  { id: 'spec', name: 'Spec sheet', facts: ['750 ml', 'Double-wall stainless steel', '390 g empty', 'Cold for 18 h (test sheet)'] },
  { id: 'care', name: 'Care note', facts: ['Hand wash only', 'Do not freeze'] },
]
export type Channel = 'web' | 'market' | 'alt'
export type Tone = 'plain' | 'warm'
type Claim = { id: string; needs: SourceId[]; channels: Channel[]; plain: string; warm: string; invented?: string }

const CLAIMS: Claim[] = [
  { id: 'look', needs: ['photo'], channels: ['web', 'market', 'alt'], plain: 'A moss green bottle with a steel cap and carry loop.', warm: 'Moss green, with a steel cap whose loop sits easily on one finger.' },
  { id: 'build', needs: ['spec'], channels: ['web', 'market'], plain: 'It holds 750 ml in double-wall stainless steel.', warm: 'There is room for 750 ml inside its double-wall stainless steel.' },
  { id: 'cold', needs: ['spec'], channels: ['web'], plain: 'On the test sheet, drinks stayed cold for 18 hours.', warm: 'Fill it in the morning: the test sheet records 18 hours of cold.' },
  { id: 'weight', needs: ['spec'], channels: ['web', 'market'], plain: 'It weighs 390 g empty.', warm: 'At 390 g empty, it is happy in a day pack.' },
  { id: 'care', needs: ['care'], channels: ['web', 'market'], plain: 'Wash by hand and do not freeze.', warm: 'Give it a quick hand wash, and keep it out of the freezer.' },
]
/* What an ungrounded draft tends to add: nothing in the sources says these. */
const EXTRAS: Claim[] = [
  { id: 'x-dish', needs: [], channels: ['web', 'market'], plain: 'It is dishwasher safe.', warm: 'Straight into the dishwasher when you are done.', invented: 'Contradicts the care note: hand wash only.' },
  { id: 'x-warranty', needs: [], channels: ['web'], plain: 'Covered by a lifetime warranty.', warm: 'Yours for life, with a lifetime warranty.', invented: 'No source mentions any warranty.' },
]

export type Line = Claim & { text: string; issue: string | null }
export function draft(on: Record<SourceId, boolean>, channel: Channel, tone: Tone, grounded: boolean): Line[] {
  const pool = grounded ? CLAIMS.filter((c) => c.needs.every((n) => on[n])) : [...CLAIMS, ...EXTRAS]
  return pool
    .filter((c) => c.channels.includes(channel))
    .map((c) => {
      const missing = c.needs.filter((n) => !on[n]).map((n) => SOURCES.find((s) => s.id === n)!.name.toLowerCase())
      const issue = c.invented ? (c.id === 'x-dish' && !on.care ? 'No source says this.' : c.invented) : missing.length ? `The ${missing.join(' and ')} is not attached.` : null
      return { ...c, text: c[tone], issue }
    })
}
export const omitted = (on: Record<SourceId, boolean>, channel: Channel) => CLAIMS.filter((c) => c.channels.includes(channel) && !c.needs.every((n) => on[n])).length
export const words = (t: string) => t.split(/\s+/).filter(Boolean).length
