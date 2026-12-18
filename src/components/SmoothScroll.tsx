'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { prefersReducedMotion } from '@/lib/Reveal'

/*
  Renders nothing — exists so the Lenis + GSAP ticker wiring lives in a client
  boundary while the page itself stays a server component.
*/
export function SmoothScroll() {
  const pathname = usePathname()
  /* The paid landing page skips smooth scrolling: Lenis and GSAP are the
     heaviest scripts on the site and it needs none of them. */
  const skip = pathname.startsWith('/ai-automation')

  useEffect(() => {
    if (skip || prefersReducedMotion()) return

    /* Dynamic imports keep Lenis and GSAP out of the landing page's bundle. */
    let cleanup = () => {}
    let cancelled = false
    /* Start after the page has loaded and the browser is idle. Smooth scrolling
       is an enhancement; until it starts, scrolling is the browser's own. */
    const start = async () => {
      /* The homepage drives Lenis from its own animation-frame loop. GSAP was
         only ever used here as a ticker, and nothing on the page uses
         ScrollTrigger, so the homepage skips that 70 KB script. Other pages
         keep the original GSAP ticker unchanged. */
      if (pathname === '/') {
        const { default: Lenis } = await import('lenis')
        if (cancelled) return
        const lenis = new Lenis({ lerp: 0.12 })
        let frame = 0
        const raf = (time: number) => {
          lenis.raf(time)
          frame = requestAnimationFrame(raf)
        }
        frame = requestAnimationFrame(raf)
        cleanup = () => {
          cancelAnimationFrame(frame)
          lenis.destroy()
        }
        return
      }
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const lenis = new Lenis({ lerp: 0.12 })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
      cleanup = () => {
        gsap.ticker.remove(raf)
        lenis.destroy()
      }
    }
    let idle = 0
    let timer = 0
    const schedule = () => {
      if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(() => void start(), { timeout: 4000 })
      else timer = window.setTimeout(() => void start(), 1500)
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', schedule)
      if (idle) window.cancelIdleCallback(idle)
      window.clearTimeout(timer)
      cleanup()
    }
  }, [skip, pathname])

  return null
}
