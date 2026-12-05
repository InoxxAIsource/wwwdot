import type { ReactNode } from 'react'
import { Reveal } from '@/lib/Reveal'

/* Layout and type primitives shared by the /ai-automation sections. They
   restate the homepage's existing values (container widths, section padding,
   mono labels, pill buttons) rather than introducing new ones. */
export const wrap = 'mx-auto max-w-[1400px] px-5 md:px-10'
export const sectionY = 'py-20 md:py-28'

export const primaryBtn =
  'group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-bg transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_hsl(28_100%_55%/0.5)] active:translate-y-0 md:gap-3 md:px-7 md:py-4 md:text-[15px]'

export function ArrowIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3 11L11 3M11 3H5M11 3V9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.28em] text-accent ${className}`}
    >
      <span aria-hidden="true" className="h-px w-9 shrink-0 bg-accent" />
      {children}
    </p>
  )
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  className = '',
}: {
  eyebrow: string
  title: string
  intro?: string
  className?: string
}) {
  return (
    <Reveal className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 max-w-[22ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-[56ch] leading-relaxed text-muted md:text-lg">{intro}</p>}
    </Reveal>
  )
}

/* Mono tag used for "illustrative" and "demo" labels. `strong` raises the
   contrast for tags that sit over imagery. */
export function Tag({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${
        strong ? 'border-ink/30 text-ink/80' : 'border-line text-muted'
      }`}
    >
      {children}
    </span>
  )
}
