'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { ForecastLab } from './ForecastLab'
import { VisionLab } from './VisionLab'
import { DocumentLab } from './DocumentLab'
import { RecommendLab } from './RecommendLab'
import { GenerateLab } from './GenerateLab'
import { ReleaseLab } from './ReleaseLab'

const TABS = [
  { id: 'forecast', n: '01', short: 'Forecasting', title: 'Predictive analytics and forecasting', sub: 'Demand, intervals and anomaly alerts' },
  { id: 'vision', n: '02', short: 'Vision', title: 'Computer vision and object detection', sub: 'Boxes, confidence and defect review' },
  { id: 'documents', n: '03', short: 'Documents', title: 'Intelligent document processing', sub: 'Fields, validation and approval' },
  { id: 'recommend', n: '04', short: 'Recommend', title: 'Recommendation and personalisation', sub: 'Signals, ranking and held-out score' },
  { id: 'generate', n: '05', short: 'Generative', title: 'Generative and multimodal AI', sub: 'Image, documents and cited copy' },
  { id: 'release', n: '06', short: 'MLOps', title: 'Evaluation, inference and MLOps', sub: 'Gates, latency, drift and canary' },
] as const
type TabId = (typeof TABS)[number]['id']

/* The lab frame: an experiment switcher over six self-contained
   experiments. All stay mounted so each keeps its state when you switch. */
export default function Lab() {
  const [tab, setTab] = useState<TabId>('forecast')
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const move = (e: KeyboardEvent, i: number) => {
    const to = e.key === 'ArrowRight' ? (i + 1) % TABS.length : e.key === 'ArrowLeft' ? (i + TABS.length - 1) % TABS.length : e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : -1
    if (to < 0) return
    e.preventDefault()
    setTab(TABS[to].id)
    refs.current[TABS[to].id]?.focus()
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-6">
        <div role="tablist" aria-label="Lab experiments" className="grid w-full grid-cols-3 gap-1 lg:grid-cols-6 lg:gap-2">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[t.id] = el
              }}
              role="tab"
              id={`lab-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`lab-panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={(e) => move(e, i)}
              data-cursor="hover"
              className={`rounded-lg border px-3 py-2 text-left transition-colors md:px-4 ${tab === t.id ? 'border-accent bg-accent/10' : 'border-line text-muted hover:text-ink'}`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">EXP-{t.n}</span>
              <span className={`block text-[13px] font-semibold leading-tight ${tab === t.id ? 'text-ink' : ''}`}>
                <span className="xl:hidden">{t.short}</span>
                <span className="hidden xl:inline">{t.title}</span>
              </span>
              <span className="mt-0.5 hidden text-[11px] font-normal text-muted xl:block">{t.sub}</span>
            </button>
          ))}
        </div>
        <p className="rounded-full border border-accent/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Synthetic data · simulated results</p>
      </div>
      {TABS.map((t) => (
        <div key={t.id} role="tabpanel" id={`lab-panel-${t.id}`} aria-labelledby={`lab-tab-${t.id}`} hidden={tab !== t.id}>
          {t.id === 'forecast' && <ForecastLab />}
          {t.id === 'vision' && <VisionLab />}
          {t.id === 'documents' && <DocumentLab />}
          {t.id === 'recommend' && <RecommendLab />}
          {t.id === 'generate' && <GenerateLab />}
          {t.id === 'release' && <ReleaseLab />}
        </div>
      ))}
    </div>
  )
}
