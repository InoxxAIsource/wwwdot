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
    ;(async () => {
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
    })()
    return () => {
      cancelled = true
      cleanup()
    }
  }, [skip])

  return null
}
