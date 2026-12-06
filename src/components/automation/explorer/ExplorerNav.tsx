'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'

/*
  Navigation for the AI Solutions Explorer: a category bar and a solution rail.

  The panels themselves are server-rendered siblings of this component, so none
  of the (large) solution content is shipped as script. This component only
  keeps the selection state and shows or hides those panels. Without JavaScript
  the first panel is shown, and a <noscript> rule reveals all of them.

  It also:
  - follows #solution-<id> links (from the industry list, for example)
  - prefills the enquiry form when "Discuss this agent" is used
  - tells the CSS when the Explorer is on screen, so animation runs only then
*/

type Cat = { id: string; name: string; short: string; count: number }
type Item = { id: string; short: string; category: string; demo: boolean }

declare global {
  interface Window {
    __wwwdotPrefill?: string
  }
}

export const SELECT_EVENT = 'wwwdot:select-solution'
export const PREFILL_EVENT = 'wwwdot:prefill-requirement'

export function ExplorerNav({
  categories,
  items,
  defaultId,
}: {
  categories: Cat[]
  items: Item[]
  defaultId: string
}) {
  const [selected, setSelected] = useState(defaultId)
  const anchor = useRef<HTMLDivElement>(null)
  const current = items.find((i) => i.id === selected) ?? items[0]
  const category = categories.find((c) => c.id === current.category)!

  const root = () => anchor.current?.closest<HTMLElement>('[data-explorer]') ?? null

  const select = useCallback((id: string) => {
    if (items.some((i) => i.id === id)) setSelected(id)
  }, [items])

  /* Show only the selected panel. */
  useEffect(() => {
    root()
      ?.querySelectorAll<HTMLElement>('[data-solution-panel]')
      .forEach((p) => {
        if (p.dataset.solutionPanel === selected) p.removeAttribute('data-off')
        else p.setAttribute('data-off', '')
      })
  }, [selected])

  /* Links and events from elsewhere on the page. */
  useEffect(() => {
    const fromHash = (scroll: boolean) => {
      const m = window.location.hash.match(/^#solution-([a-z0-9-]+)$/)
      if (!m || !items.some((i) => i.id === m[1])) return
      setSelected(m[1])
      if (scroll) requestAnimationFrame(() => root()?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
    fromHash(true)
    const onHash = () => fromHash(true)
    const onSelect = (e: Event) => select((e as CustomEvent<string>).detail)
    window.addEventListener('hashchange', onHash)
    window.addEventListener(SELECT_EVENT, onSelect)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener(SELECT_EVENT, onSelect)
    }
  }, [items, select])

  /* "Discuss this agent": hand the agent's name to the enquiry form. The link
     itself still jumps to #enquire, so it works without any script. */
  useEffect(() => {
    const r = root()
    if (!r) return
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLElement>('[data-prefill]')
      if (!link) return
      const name = link.dataset.prefill ?? ''
      window.__wwwdotPrefill = name
      window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: name }))
    }
    r.addEventListener('click', onClick)
    return () => r.removeEventListener('click', onClick)
  }, [])

  /* Animation only while the Explorer is visible. */
  useEffect(() => {
    const r = root()
    if (!r) return
    const io = new IntersectionObserver(([entry]) => {
      r.dataset.live = entry.isIntersecting ? 'true' : 'false'
    }, { threshold: 0.2 })
    io.observe(r)
    return () => io.disconnect()
  }, [])

  const inCategory = items.filter((i) => i.category === category.id)

  const onCategoryKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = categories.length - 1
    let next = index
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    const target = categories[next]
    setSelected(items.find((i) => i.category === target.id)!.id)
    anchor.current?.querySelector<HTMLElement>(`[data-cat="${target.id}"]`)?.focus()
  }

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = inCategory.length - 1
    let next = index
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    const target = inCategory[next]
    setSelected(target.id)
    document.getElementById(`tab-${target.id}`)?.focus()
  }

  return (
    <>
      <div ref={anchor} data-explorer-nav className="min-w-0 lg:col-span-12">
        <div
          role="group"
          aria-label="AI solution categories"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 xl:grid-cols-6"
        >
          {categories.map((c, i) => {
            const active = c.id === category.id
            return (
              <button
                key={c.id}
                type="button"
                data-cat={c.id}
                aria-pressed={active}
                onClick={() => setSelected(items.find((x) => x.category === c.id)!.id)}
                onKeyDown={(e) => onCategoryKey(e, i)}
                className={`shrink-0 cursor-pointer rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:shrink ${
                  active
                    ? 'border-accent bg-accent-soft text-ink'
                    : 'border-line bg-bg text-muted hover:border-ink/30 hover:text-ink'
                }`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, '0')} · {c.count} agents
                </span>
                <span className="mt-1 block whitespace-nowrap text-sm font-semibold md:whitespace-normal">
                  {c.short}
                </span>
              </button>
            )
          })}
        </div>
        <p className="mt-4 max-w-[70ch] text-sm leading-relaxed text-muted" aria-live="polite">
          {category.name}
        </p>
      </div>

      <div
        data-explorer-nav
        role="tablist"
        aria-label={`Agents: ${category.short}`}
        className="-mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 pb-1 lg:col-span-3 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
      >
        {inCategory.map((it, i) => {
          const active = it.id === selected
          return (
            <button
              key={it.id}
              id={`tab-${it.id}`}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`solution-${it.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setSelected(it.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:border-0 lg:border-l-2 lg:rounded-none lg:rounded-r-lg ${
                active
                  ? 'border-accent bg-accent-soft font-semibold text-ink'
                  : 'border-line text-muted hover:text-ink lg:border-line'
              }`}
            >
              <span className="whitespace-nowrap lg:whitespace-normal">{it.short}</span>
              {it.demo && (
                <span className="rounded-full border border-accent/50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                  Demo
                </span>
              )}
            </button>
          )
        })}
      </div>
    </>
  )
}
