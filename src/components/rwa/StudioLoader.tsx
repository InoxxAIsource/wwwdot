'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

/* Loads the RWA Tokenization Lifecycle Studio only as the visitor approaches it, so the hero stays light. */
const Studio = dynamic(() => import('./Studio'), { ssr: false })

export function StudioLoader() {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '300px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className="min-h-[720px]">
      {near ? <Studio /> : <p className="rounded-[20px] border border-line bg-surface p-6 text-sm text-muted">The interactive RWA Tokenization Lifecycle Studio loads here.</p>}
    </div>
  )
}
