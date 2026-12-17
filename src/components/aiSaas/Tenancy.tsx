'use client'

import { useState } from 'react'
import { TENANCY } from '@/data/aiSaas/content'

/* The three tenancy models: one diagram that changes with the choice. */
const TENANTS = ['A', 'B', 'C']

function Diagram({ id }: { id: string }) {
  const stroke = 'hsl(24 9% 34%)'
  const hues = ['hsl(28 100% 55%)', 'hsl(206 30% 66%)', 'hsl(150 40% 55%)']
  return (
    <svg viewBox="0 0 420 270" width="100%" role="img" aria-label={id === 'shared' ? 'Three customers use one application and one database, separated by a tenant ID on every row.' : id === 'schema' ? 'Three customers use one application and one database with a separate schema for each.' : 'Three customers use one application, each with a separate database.'}>
      {TENANTS.map((t, i) => (
        <g key={t}>
          <rect x={30 + i * 135} y={8} width={90} height={34} rx={8} fill="none" stroke={hues[i]} />
          <text x={75 + i * 135} y={30} textAnchor="middle" fontSize={12} fill="currentColor">Customer {t}</text>
          <path d={`M${75 + i * 135} 42 V70 L210 92`} fill="none" stroke={hues[i]} strokeWidth={1.2} />
        </g>
      ))}
      <rect x={110} y={92} width={200} height={40} rx={9} fill="hsl(24 9% 12%)" stroke={stroke} />
      <text x={210} y={117} textAnchor="middle" fontSize={12.5} fill="currentColor">Application</text>
      {id !== 'database' ? (
        <>
          <path d="M210 132V156" stroke={stroke} />
          <rect x={60} y={156} width={300} height={106} rx={12} fill="none" stroke={stroke} strokeDasharray="4 4" />
          <text x={72} y={173} fontSize={10} fill="hsl(28 7% 62%)">ONE DATABASE</text>
          {id === 'shared'
            ? [0, 1, 2, 3].map((row) => (
                <g key={row}>
                  <rect x={76} y={182 + row * 18} width={268} height={14} rx={3} fill="hsl(24 9% 14%)" />
                  <rect x={80} y={185 + row * 18} width={8} height={8} rx={2} fill={hues[row % 3]} />
                  <text x={96} y={193 + row * 18} fontSize={9} fill="hsl(28 7% 62%)">row · tenant_id = {TENANTS[row % 3]}</text>
                </g>
              ))
            : TENANTS.map((t, i) => (
                <g key={t}>
                  <rect x={76 + i * 92} y={184} width={84} height={66} rx={7} fill="hsl(24 9% 14%)" stroke={hues[i]} />
                  <text x={118 + i * 92} y={221} textAnchor="middle" fontSize={11} fill="currentColor">schema {t}</text>
                </g>
              ))}
        </>
      ) : (
        TENANTS.map((t, i) => (
          <g key={t}>
            <path d={`M210 132 L${75 + i * 135} 176`} stroke={hues[i]} fill="none" />
            <path d={`M${30 + i * 135} 186c0-13 90-13 90 0v62c0 13-90 13-90 0Z`} fill="hsl(24 9% 14%)" stroke={hues[i]} />
            <path d={`M${30 + i * 135} 186c0 13 90 13 90 0`} fill="none" stroke={hues[i]} />
            <text x={75 + i * 135} y={226} textAnchor="middle" fontSize={11} fill="currentColor">database {t}</text>
          </g>
        ))
      )}
    </svg>
  )
}

const Scale = ({ label, value }: { label: string; value: number }) => (
  <div className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-center gap-3 text-[12px]">
    <span className="text-muted">{label}</span>
    <span className="flex gap-1" role="img" aria-label={`${value} of 4`}>
      {[1, 2, 3, 4].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors ${n <= value ? 'bg-accent' : 'bg-ink/10'}`} />)}
    </span>
  </div>
)

export function TenancyExplorer() {
  const [id, setId] = useState('shared')
  const m = TENANCY.models.find((x) => x.id === id)!
  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
      <div>
        <div role="group" aria-label="Tenancy model" className="border-t border-line">
          {TENANCY.models.map((x) => (
            <button key={x.id} type="button" aria-pressed={id === x.id} onClick={() => setId(x.id)} className="group block w-full cursor-pointer border-b border-line py-4 text-left">
              <span className={`flex items-center gap-3 text-xl font-semibold tracking-tight md:text-2xl ${id === x.id ? 'text-ink' : 'text-muted group-hover:text-ink'}`}>
                <span aria-hidden="true" className={`h-px transition-all ${id === x.id ? 'w-8 bg-accent' : 'w-3 bg-ink/30'}`} />
                {x.name}
              </span>
              {id === x.id && <span className="mt-2 block pl-11 text-[14.5px] leading-relaxed text-muted">{x.how}</span>}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-3">
          <Scale label="Isolation" value={m.isolation} />
          <Scale label="Running cost" value={m.cost} />
          <Scale label="Operational effort" value={m.effort} />
        </div>
        <p className="mt-5 text-sm leading-relaxed"><strong>Fits:</strong> <span className="text-muted">{m.fits}</span></p>
        <p className="mt-2 text-sm leading-relaxed"><strong>Watch:</strong> <span className="text-muted">{m.watch}</span></p>
      </div>
      <div className="rounded-2xl border border-line bg-bg p-4 md:p-8">
        <Diagram id={id} />
      </div>
    </div>
  )
}
