'use client'

import { useState } from 'react'
import { BRAND_ASSETS } from '@/data/brandAssets'
import { ECOSYSTEM, type Basis, type Tech } from '@/data/aiDev/ecosystem'
import { BrandMark } from '@/components/BrandMark'
import { Eyebrow, sectionY, wrap } from '@/components/automation/ui'

/*
  Technology ecosystem as four stages of one pipeline, with the same evidence
  filter as the mobile page. Official marks come from the shared registry and
  are served from our own origin.
*/
type Filter = 'all' | Basis
const ALL = ECOSYSTEM.stages.flatMap((s) => s.items)
/* The OpenAI file pads its symbol; scale it to match the others optically. */
const OPTICAL: Record<string, string> = { openai: 'h-7 w-7 scale-[1.9]' }
/* Symbols their owners ask to have marked beside the logo and the name. */
const MARK: Record<string, [logo: string, name: string]> = { python: ['™', '®'], jupyter: ['®', '®'] }

const Dot = ({ basis }: { basis: Basis }) => (
  <span aria-hidden="true" className={`inline-block size-2 shrink-0 rounded-full ${basis === 'portfolio' ? 'bg-accent' : basis === 'infrastructure' ? 'bg-ink/80' : 'border border-ink/60'}`} />
)

function Tile({ t, dim }: { t: Tech; dim: boolean }) {
  return (
    <li data-tech={t.name} data-basis={t.basis} data-brand={t.brand} className={`relative flex min-h-[4.25rem] items-center gap-3 rounded-xl border px-3.5 py-3 transition-opacity ${t.basis === 'portfolio' ? 'border-accent/35 bg-accent/[0.06]' : t.basis === 'infrastructure' ? 'border-ink/25 bg-ink/[0.04]' : 'border-line'} ${dim ? 'opacity-30' : ''}`}>
      {t.brand && (
        <span className="relative grid size-9 shrink-0 place-items-center">
          {MARK[t.brand] && <span aria-hidden="true" className="absolute -bottom-0.5 -right-1 text-[8px] leading-none text-muted">{MARK[t.brand][0]}</span>}
          <BrandMark brand={t.brand} size={28} className={OPTICAL[t.brand] ?? 'h-7 w-7'} />
        </span>
      )}
      <span className="min-w-0 pr-3">
        <span className={`block font-semibold leading-tight tracking-tight ${t.brand ? 'text-[14.5px]' : 'text-[15.5px]'}`}>{t.name}{t.brand && MARK[t.brand] ? MARK[t.brand][1] : ''}</span>
        <span className="mt-1 block font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-muted">{t.role}</span>
        <span className="sr-only">{`, ${ECOSYSTEM.basis[t.basis].label}`}</span>
      </span>
      <span className="absolute right-2.5 top-2.5">
        <Dot basis={t.basis} />
      </span>
    </li>
  )
}

export function TechStack() {
  const [filter, setFilter] = useState<Filter>('all')
  const notices = [...ALL.map((t) => (t.brand ? BRAND_ASSETS[t.brand]?.attribution : undefined)).filter((n): n is string => Boolean(n)), ...ECOSYSTEM.textNotices]

  return (
    <section id="technology" aria-labelledby="technology-title" className={`${wrap} ${sectionY} scroll-mt-20`}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>{ECOSYSTEM.eyebrow}</Eyebrow>
          <h2 id="technology-title" className="mt-5 max-w-[20ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">{ECOSYSTEM.title}</h2>
        </div>
        <p className="max-w-[46ch] leading-relaxed text-muted md:text-lg">{ECOSYSTEM.intro}</p>
      </div>

      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Highlight by evidence" className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1.5 sm:flex sm:w-fit">
          {(['all', 'portfolio', 'infrastructure', 'potential'] as Filter[]).map((b) => (
            <button key={b} type="button" aria-pressed={filter === b} onClick={() => setFilter(b)} className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors ${filter === b ? 'bg-raised text-ink shadow-[0_0_0_1px_hsl(24_9%_20%)]' : 'text-muted hover:text-ink'}`}>
              {b !== 'all' && <Dot basis={b} />}
              {b === 'all' ? 'All' : ECOSYSTEM.basis[b].label}
              <span className="font-mono text-[11px] text-muted">{b === 'all' ? ALL.length : ALL.filter((t) => t.basis === b).length}</span>
            </button>
          ))}
        </div>
        <p className="text-sm text-muted" aria-live="polite">{filter === 'all' ? 'Every technology, labelled by how we know it.' : ECOSYSTEM.basis[filter].text}</p>
      </div>

      <ol className="mt-5 grid overflow-hidden rounded-[1.75rem] border border-line bg-surface lg:grid-cols-4">
        {ECOSYSTEM.stages.map((s, n) => (
          <li key={s.id} className="border-b border-line last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
            <div className="border-b border-line p-5">
              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-accent/60 font-mono text-[10px] text-accent">{n + 1}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-accent/50 to-accent/0" />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.name}</h3>
              <p className="mt-1 text-[13px] leading-snug text-muted">{s.does}</p>
            </div>
            <ul aria-label={s.name} className="grid grid-cols-2 gap-2 p-3 md:grid-cols-3 lg:grid-cols-1">
              {s.items.map((t) => (
                <Tile key={t.name} t={t} dim={filter !== 'all' && t.basis !== filter} />
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
        <p className="text-[12px] leading-relaxed text-muted">{ECOSYSTEM.footnote}</p>
        <ul aria-label="Trademark notices" className="space-y-1.5 text-[11.5px] leading-relaxed text-muted">
          {notices.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
