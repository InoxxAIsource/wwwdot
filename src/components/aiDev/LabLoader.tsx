'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

/* The Lab is a client island. Its code is requested only when the section is
   near the viewport, so none of it sits in the hero's loading path. */
const Lab = dynamic(() => import('./lab/Lab'), { ssr: false, loading: () => <Placeholder /> })

function Placeholder() {
  return (
    <div className="grid min-h-[640px] place-items-center rounded-2xl border border-line bg-surface lg:min-h-[760px]" aria-busy="true">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Loading the lab</p>
    </div>
  )
}

export function LabLoader() {
  const ref = useRef<HTMLDivElement>(null)
  const [go, setGo] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setGo(true)
      return
    }
    const io = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          setGo(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref}>{go ? <Lab /> : <Placeholder />}</div>
}
