'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Wordmark } from './Wordmark'
import { serviceGroups } from '@/data/serviceGroups'

/* Every entry renders as a plain <a>, which is what lets an in-page anchor and
   a real route sit in the same list. /aiagent is served by a separate
   application through a rewrite, so it has to be a full navigation — next/link
   would try to route it client-side and find nothing, because this app has no
   /aiagent route of its own. The scroll-spy is driven by [data-nav-theme]
   sections rather than by this list, so adding a route here does not touch it. */
const links = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'AI Agents', href: '/aiagent' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/* The default bar turns "Services" into a grouped menu listing all 15 pages.
   Pages that pass their own links keep a plain bar, so their layout is
   untouched. */
const SERVICES_LABEL = 'Services'

const TAGLINE = 'AI Engineering Studio • WE WRITE WORKFLOWS™'

/* `base` prefixes the in-page anchors, so another page can pass "/" and have
   them lead back to the homepage. The default leaves them unchanged. */
export function Nav({
  base = '',
  navLinks = links,
  cta = { label: 'Start a conversation', href: '#contact' },
}: {
  base?: string
  navLinks?: Array<{ label: string; href: string }>
  cta?: { label: string; href: string }
}) {
  const to = (href: string) => (href.startsWith('#') ? `${base}${href}` : href)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const [onLight, setOnLight] = useState(false)
  const hasMenu = navLinks === links
  /* Every page but the homepage leads with a way back to it. The extra link and
     the longer button labels do not fit a tablet-width bar, so those pages keep
     the drawer until lg, and nothing in their bar may wrap. */
  const inner = usePathname() !== '/'
  const items = inner ? [{ label: 'Home', href: '/' }, ...navLinks] : navLinks
  const nowrap = inner ? 'whitespace-nowrap ' : ''
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuBtn = useRef<HTMLButtonElement>(null)

  /* Escape or a click outside closes the services menu. */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      menuBtn.current?.focus()
    }
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onDown)
    }
  }, [menuOpen])

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), {
      threshold: 0,
    })
    const sentinel = document.getElementById('top-sentinel')
    if (sentinel) io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  /*
    Invert the bar over light project worlds. rootMargin collapses the viewport
    to a thin band at the nav's own height, so a section only counts while it is
    actually sitting behind the bar.
  */
  useEffect(() => {
    const sections = document.querySelectorAll('[data-nav-theme]')
    if (!sections.length) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setOnLight((e.target as HTMLElement).dataset.navTheme === 'light')
          }
        }
      },
      { rootMargin: '-32px 0px -100% 0px', threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))

    /* Leaving the featured run entirely returns the bar to the dark shell. */
    const onScroll = () => {
      const anyBehind = [...sections].some((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= 40 && r.bottom >= 40
      })
      if (!anyBehind) setOnLight(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  /* Escape closes the drawer and hands focus back to the trigger, since the
     drawer turns inert and could otherwise drop focus to the page body.
     Scroll locks while it is open. */
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  const ink = onLight ? 'text-black' : 'text-ink'
  const rule = onLight ? 'bg-black/15' : 'bg-line'
  const dim = onLight ? 'text-black/55' : 'text-muted'

  return (
    /*
      The bar carries its own background, not the <header>. The closed drawer
      still takes layout space inside the header, which made the element 343px
      tall on mobile — styling the header meant the scrolled background and blur
      painted across the top third of the screen. The drawer is now absolutely
      positioned below the bar, so the visible band is bar height at every
      breakpoint.
    */
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-colors duration-500 ${
          scrolled
            ? onLight
              ? 'border-b border-black/10 bg-white/70 backdrop-blur-md'
              : 'border-b border-line bg-bg/80 backdrop-blur-md'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center gap-6 px-6 py-5 md:px-12">
        {/* Brand */}
        <a href="/" aria-label="wwwdot.dev, home" className={`shrink-0 ${ink}`}>
          <Wordmark className="text-[22px]" />
        </a>

        {/* Positioning line, hidden below xl where the bar gets tight */}
        <span aria-hidden="true" className={`hidden h-5 w-px shrink-0 xl:block ${rule}`} />
        <p
          className={`hidden min-w-0 truncate font-mono text-[11px] uppercase tracking-[0.24em] xl:block ${dim}`}
        >
          {hasMenu ? 'AI-first software engineering • WE WRITE WORKFLOWS™' : TAGLINE}
        </p>

        {/* Links */}
        <nav className={`ml-auto hidden items-center gap-8 ${inner ? 'lg:flex' : 'md:flex'}`}>
          {items.map((l) =>
            hasMenu && l.label === SERVICES_LABEL ? (
              <div key={l.href} ref={menuRef}>
                <button
                  ref={menuBtn}
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="services-menu"
                  onClick={() => setMenuOpen((v) => !v)}
                  className={`${nowrap}inline-flex items-center gap-1.5 text-sm transition-colors duration-300 hover:text-accent ${
                    onLight ? 'text-black/70' : 'text-muted'
                  }`}
                >
                  {l.label}
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                {menuOpen && (
                  <div
                    id="services-menu"
                    className="absolute left-1/2 top-full mt-2 w-[min(92vw,980px)] -translate-x-1/2 rounded-2xl border border-line bg-raised/95 p-6 shadow-[0_20px_60px_hsl(20_10%_2%/0.6)] backdrop-blur-md"
                  >
                    <div className="grid grid-cols-4 gap-6">
                      {serviceGroups.map((g) => (
                        <div key={g.id}>
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                            {g.title}
                          </p>
                          <ul className="mt-3 grid gap-2">
                            {g.items.map((s) => (
                              <li key={s.href}>
                                <a
                                  href={s.href}
                                  onClick={() => setMenuOpen(false)}
                                  className="text-sm text-ink transition-colors hover:text-accent"
                                >
                                  {s.title}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
                      <a href="/services" className="text-accent hover:underline">
                        All services
                      </a>
                      <a href={to('#contact')} onClick={() => setMenuOpen(false)} className="text-muted hover:text-ink">
                        Not sure which one you need? Start a conversation
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ) : (
            <a
              key={l.href}
              href={to(l.href)}
              className={`${nowrap}text-sm transition-colors duration-300 hover:text-accent ${
                onLight ? 'text-black/70' : 'text-muted'
              }`}
            >
              {l.label}
            </a>
            ),
          )}
        </nav>

        <div className={`ml-auto flex items-center gap-3 ${inner ? 'lg:ml-0' : 'md:ml-0'}`}>
          <a
            href={to(cta.href)}
            data-cursor="hover"
            className={`${nowrap}group hidden items-center gap-2 rounded-full border border-accent px-5 py-2.5 text-sm font-semibold text-accent transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-accent hover:text-bg active:translate-y-0 sm:inline-flex`}
          >
            {cta.label}
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3 11L11 3M11 3H5M11 3V9"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          {/* Mobile menu trigger */}
          <button
            ref={trigger}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`grid size-10 shrink-0 place-items-center rounded-full border backdrop-blur transition-colors duration-500 hover:border-accent/60 ${inner ? 'lg:hidden' : 'md:hidden'} ${
              onLight ? 'border-black/15 bg-white/70 text-black' : 'border-line bg-bg/80 text-ink'
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M3 3l12 12M15 3L3 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 5h14M2 9h14M2 13h14"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer — absolute so it adds no height to the bar. While closed it
          is inert: hidden from assistive tech and its links take no keyboard
          focus, even though it stays in the DOM for the transition. */}
      <div
        className={`absolute inset-x-0 top-full pt-2 ${inner ? 'lg:hidden' : 'md:hidden'} ${
          open ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        inert={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 -z-10 bg-bg/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <nav
          className={`mx-6 origin-top rounded-2xl border border-line bg-raised/95 p-2 shadow-[0_20px_60px_hsl(20_10%_2%/0.6)] backdrop-blur-md transition-all duration-300 ${
            open ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
          }`}
        >
          {items.map((l) =>
            hasMenu && l.label === SERVICES_LABEL ? (
              <details key={l.href} className="group rounded-xl">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 text-base text-muted transition-colors hover:bg-accent-soft hover:text-ink [&::-webkit-details-marker]:hidden">
                  {l.label}
                  <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="max-h-[52svh] overflow-y-auto px-4 pb-3">
                  {serviceGroups.map((g) => (
                    <div key={g.id} className="mt-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{g.title}</p>
                      {g.items.map((s) => (
                        <a
                          key={s.href}
                          href={s.href}
                          onClick={() => setOpen(false)}
                          className="block py-2 text-[15px] text-ink"
                        >
                          {s.title}
                        </a>
                      ))}
                    </div>
                  ))}
                  <a href="/services" onClick={() => setOpen(false)} className="mt-3 block py-2 text-[15px] text-accent">
                    All services
                  </a>
                </div>
              </details>
            ) : (
            <a
              key={l.href}
              href={to(l.href)}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-base text-muted transition-colors hover:bg-accent-soft hover:text-ink active:bg-accent-soft"
            >
              {l.label}
            </a>
            ),
          )}
          <a
            href={to(cta.href)}
            onClick={() => setOpen(false)}
            className="mt-1 block rounded-xl bg-accent px-4 py-3 text-center text-base font-semibold text-bg"
          >
            {cta.label}
          </a>
        </nav>
      </div>
    </header>
  )
}
