'use client'

import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './Reveal'
import { inView } from './motion'

/*
  Scroll reveal as progressive enhancement. The element starts in its visible
  state, which is also what the server renders. Only once JavaScript is running,
  and only if the element is still below the viewport, is it hidden and then
  revealed on scroll. If scripts are slow or fail, nothing stays invisible.
*/
export function useEnhancedReveal<T extends Element>() {
  const ref = useRef<T>(null)
  const [state, setState] = useState<'show' | 'hidden'>('show')

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    /* Already on screen, or scrolled past: never take it away. */
    if (el.getBoundingClientRect().top < window.innerHeight) return

    setState('hidden')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setState('show')
        io.disconnect()
      },
      { rootMargin: inView.margin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return { ref, state }
}
