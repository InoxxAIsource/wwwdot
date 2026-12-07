import type { ComponentType } from 'react'

/*
  Mobile Product Studio model. A scenario is plain data (trace, layers, copy)
  plus one app component and one console component, so every app can have its
  own visual system while the run engine stays shared. Everything is local and
  fictional: no network, payments, location, camera or streaming.
*/
export type Status = 'idle' | 'running' | 'success' | 'error'
export type Outcome = 'ok' | 'fail'
export type LayerId = 'app' | 'api' | 'logic' | 'db' | 'admin' | 'notify'

export type TraceLine = { layer: LayerId; text: string; tone?: 'ok' | 'warn' | 'block' }
export type Layer = { id: LayerId; name: string; tech: string }

export type AppProps = {
  status: Status
  /* The simulated condition: true takes the success path. */
  ok: boolean
  run: () => void
  /* Run with an explicit outcome (used for recovery paths, e.g. a new slot). */
  runAs: (ok: boolean, detail?: Detail) => void
  retry: () => void
}
/* Optional facts from the app the console must mirror exactly (e.g. the booked slot). */
export type Detail = Record<string, string>
export type ConsoleProps = {
  detail?: Detail
  /* The console has received the event (the admin step of the trace ran). */
  synced: boolean
  outcome: Outcome | null
}

export type Scenario = {
  id: string
  tab: string
  app: string
  kind: string
  hint: string
  condition: { label: string; ok: string; fail: string }
  request: string
  running: string
  layers: Layer[]
  trace: Record<Outcome, TraceLine[]>
  summary: Record<Outcome, string>
  outcomes: string[]
  App: ComponentType<AppProps>
  Console: ComponentType<ConsoleProps>
}
