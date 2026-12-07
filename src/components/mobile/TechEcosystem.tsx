'use client'

import { useState } from 'react'
import { BRAND_ASSETS } from '@/data/brandAssets'
import { TECH, TECH_BASIS, TECH_LAYERS, type Tech, type TechBasis } from '@/data/mobileDev/tech'
import { Eyebrow, sectionY, wrap } from '@/components/automation/ui'

/*
  Technology ecosystem as a system map: four layers (experience, core, services,
  operations), each holding the capability groups that live there. Official
  marks come from the shared registry and are served from /brands; everything
  else is a typography tile. A small filter highlights one evidence class
  without hiding anything. No network requests beyond our own origin.
*/
type Filter = 'all' | TechBasis

/* Some official files carry built-in padding (OpenAI blossom fills 50% of its canvas,
   the Figma icon about 47%). Scale them visually so every mark has a similar optical
   size; the files themselves stay byte-identical. */
const OPTICAL: Record<string, number> = { openai: 1.9, figma: 2.05 }

const ALL = TECH_LAYERS.flatMap((l) => l.groups.flatMap((g) => g.items))
const count = (b: Filter) => (b === 'all' ? ALL.length : ALL.filter((t) => t.basis === b).length)

/* Layout of each layer's groups on wide screens. */
const layerGrid: Record<string, string> = {
  experience: 'lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]',
  core: 'lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)_minmax(0,1fr)]',
  services: 'md:grid-cols-2 xl:grid-cols-3',
  operations: 'md:grid-cols-2',
}

function BasisDot({ basis }: { basis: TechBasis }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2 shrink-0 rounded-full ${
        basis === 'portfolio' ? 'bg-accent' : basis === 'infrastructure' ? 'bg-ink/80' : 'border border-ink/60'
      }`}
    />
  )
}

function Tile({ t, dim }: { t: Tech; dim: boolean }) {
  const a = t.brand ? BRAND_ASSETS[t.brand] : undefined
  const tone =
    t.basis === 'portfolio'
      ? 'border-accent/35 bg-accent/[0.06]'
      : t.basis === 'infrastructure'
        ? 'border-ink/20 bg-raised/50'
        : 'border-dashed border-ink/25 bg-transparent'
  const base = `relative rounded-xl border transition-opacity duration-300 ${tone} ${dim ? 'opacity-25' : ''}`
  const sr = <span className="sr-only">{`, ${t.role}, ${TECH_BASIS[t.basis].label}`}</span>

  /* Full lockup (Mapbox): logo only, 30 px high, clear space of one icon on every side. */
  if (a?.lockup)
    return (
      <li data-tech={t.name} data-basis={t.basis} data-brand={a.key} className={`${base} col-span-2 flex items-center justify-center p-[30px]`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/brands/${a.file}`} alt={t.name} width={Math.round((a.width / a.height) * 30)} height={30} loading="lazy" decoding="async" className="h-[30px] w-auto" />
        {sr}
        <span className="absolute right-2.5 top-2.5">
          <BasisDot basis={t.basis} />
        </span>
      </li>
    )

  return (
    <li data-tech={t.name} data-basis={t.basis} data-brand={a?.key} className={`${base} flex min-h-[4.25rem] items-center gap-3 px-3.5 py-3`}>
      {a && (
        <span className="grid size-9 shrink-0 place-items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/brands/${a.file}`} alt="" width={28} height={28} loading="lazy" decoding="async" className="block max-h-7 max-w-7 object-contain" style={OPTICAL[a.key] ? { transform: `scale(${OPTICAL[a.key]})` } : undefined} />
        </span>
      )}
      <span className="min-w-0 pr-3">
        <span className={`block font-semibold leading-tight tracking-tight ${a ? 'text-[14.5px]' : 'text-[15.5px]'}`}>{t.name}</span>
        <span className="mt-1 block font-mono text-[10px] uppercase leading-snug tracking-[0.12em] text-muted">{t.role}</span>
        <span className="sr-only">{`, ${TECH_BASIS[t.basis].label}`}</span>
      </span>
      <span className="absolute right-2.5 top-2.5">
        <BasisDot basis={t.basis} />
      </span>
    </li>
  )
}

export function TechEcosystem() {
  const [filter, setFilter] = useState<Filter>('all')
  const used = [...new Set(ALL.map((t) => t.brand).filter(Boolean))] as string[]
  const notices = [...used.map((k) => BRAND_ASSETS[k]?.attribution).filter(Boolean), ...TECH.textNotices] as string[]

  return (
    <section id="technology" aria-labelledby="technology-title" className={`${wrap} ${sectionY}`}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>{TECH.eyebrow}</Eyebrow>
          <h2 id="technology-title" className="mt-5 max-w-[17ch] text-4xl font-semibold leading-[1.02] tracking-tighter md:text-5xl">
            {TECH.title}
          </h2>
        </div>
        <p className="max-w-[46ch] leading-relaxed text-muted md:text-lg">{TECH.intro}</p>
      </div>

      {/* Evidence filter and legend */}
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Highlight by evidence" className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface p-1.5 sm:flex sm:w-fit">
          {(['all', 'portfolio', 'infrastructure', 'potential'] as Filter[]).map((b) => {
            const on = filter === b
            return (
              <button
                key={b}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(b)}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  on ? 'bg-raised text-ink shadow-[0_0_0_1px_hsl(24_9%_20%)]' : 'text-muted hover:text-ink'
                }`}
              >
                {b !== 'all' && <BasisDot basis={b} />}
                {b === 'all' ? 'All' : TECH_BASIS[b].label}
                <span className="font-mono text-[11px] text-muted">{count(b)}</span>
              </button>
            )
          })}
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          {filter === 'all' ? 'Every technology, labelled by how we know it.' : TECH_BASIS[filter].text}
        </p>
      </div>

      {/* System map */}
      <div className="mt-5 overflow-hidden rounded-[1.75rem] border border-line bg-[linear-gradient(hsl(20_9%_7%),hsl(20_10%_5.5%))]">
        {TECH_LAYERS.map((layer, li) => (
          <div key={layer.id} className="grid border-b border-line last:border-b-0 lg:grid-cols-[9.5rem_minmax(0,1fr)]">
            {/* Layer rail */}
            <div className="relative flex items-center gap-3 border-b border-line px-5 py-4 sm:px-7 lg:flex-col lg:items-start lg:border-b-0 lg:border-r lg:px-6 lg:py-8">
              <span aria-hidden="true" className="absolute bottom-0 left-[1.6rem] top-0 hidden w-px bg-gradient-to-b from-accent/0 via-accent/45 to-accent/0 lg:block" />
              <span aria-hidden="true" className="relative z-[1] grid size-6 place-items-center rounded-full border border-accent/60 bg-bg font-mono text-[10px] text-accent lg:-ml-[0.15rem]">
                {li + 1}
              </span>
              <p className="relative z-[1] font-mono text-[11px] uppercase tracking-[0.22em] text-ink/80 lg:mt-1 lg:bg-[hsl(20_9.5%_6.3%)] lg:py-1">{layer.label}</p>
            </div>

            <div className={`grid ${layerGrid[layer.id]}`}>
              {layer.groups.map((g) => (
                <div key={g.id} className="border-b border-line p-5 last:border-b-0 sm:p-7 max-lg:last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <h3 className="text-[15px] font-semibold tracking-tight">{g.name}</h3>
                  <p className="mt-1 max-w-[44ch] text-[13px] leading-snug text-muted">{g.does}</p>
                  <ul aria-label={g.name} className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))]">
                    {g.items.map((t) => (
                      <Tile key={t.name} t={t} dim={filter !== 'all' && t.basis !== filter} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
        <p className="text-[12px] leading-relaxed text-muted">{TECH.footnote}</p>
        <ul aria-label="Trademark notices" className="space-y-1.5 text-[11.5px] leading-relaxed text-muted">
          {notices.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
