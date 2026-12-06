import { Check } from 'lucide-react'
import { STAGE_LABELS, type Stages } from '@/data/aiSolutions'

/*
  The six-stage workflow: Input, AI reasoning, Connected tools, Rules and
  permissions, Human approval, Business outcome. The line and node animation
  (CSS only) runs while the Explorer is on screen, via the .flow ancestor.

  `compact` is used beneath the interface compositions, where the picture is
  the main visual.
*/
export function Pipeline({ stages, compact = false }: { stages: Stages; compact?: boolean }) {
  return (
    <ol className={`grid gap-0 lg:grid-cols-6 lg:gap-4 ${compact ? 'mt-8' : ''}`}>
      {STAGE_LABELS.map((label, i) => (
        <li
          key={label}
          style={{ ['--i' as string]: i }}
          className="relative pb-7 pl-12 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-14"
        >
          <span
            aria-hidden="true"
            className={`flow-node absolute left-0 top-0 grid size-8 place-items-center rounded-full border font-mono text-xs ${
              i === 4 ? 'border-accent bg-accent text-bg' : 'border-accent/50 bg-bg text-accent'
            }`}
          >
            {i === 5 ? <Check size={14} strokeWidth={2.2} /> : i + 1}
          </span>
          {i < STAGE_LABELS.length - 1 && <span aria-hidden="true" className="flow-line" />}
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent lg:min-h-[2.1rem]">
            {label}
          </h4>
          <p className={`mt-2 leading-relaxed text-ink ${compact ? 'text-[13px]' : 'text-sm'}`}>
            {stages[i]}
          </p>
        </li>
      ))}
    </ol>
  )
}
