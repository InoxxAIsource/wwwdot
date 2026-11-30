'use client'

import { useEffect, useRef, type ElementType, type ReactNode } from 'react'

let observer: IntersectionObserver | null = null
function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview')
            observer!.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
  }
  return observer
}

export function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
}: {
  as?: ElementType
  delay?: number
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    /* Progressive enhancement: content is visible until this runs, and only
       what is still below the viewport is hidden, to be revealed on scroll. */
    if (el.getBoundingClientRect().top < window.innerHeight) return
    el.dataset.reveal = 'pending'
    const io = getObserver()
    io.observe(el)
    return () => {
      io.unobserve(el)
      if (!el.classList.contains('is-inview')) el.dataset.reveal = ''
    }
  }, [])
  return (
    <Tag
      ref={ref}
      data-reveal
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className={className}
    >
      {children}
    </Tag>
  )
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
