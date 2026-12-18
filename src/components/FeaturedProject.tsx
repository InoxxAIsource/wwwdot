'use client'

import { useRef, useState, useEffect, type CSSProperties, type PointerEvent } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion'
import type { Featured } from '@/data/featured'
import { EASE, DUR, rise, stagger, maskLine } from '@/lib/motion'
import { useEnhancedReveal } from '@/lib/useEnhancedReveal'

/* Palette is published as CSS custom properties so every child — type, rules,
   buttons — retunes to the project without prop-drilling colours. */
function themeVars(p: Featured): CSSProperties {
  return {
    '--p-ink': p.theme.ink,
    '--p-muted': p.theme.muted,
    '--p-line': p.theme.line,
    '--p-accent': p.theme.accent,
    '--p-on-accent': p.theme.onAccent,
  } as CSSProperties
}

/* Natural size of each poster (width / height). The video reserves this space
   before its poster loads, so deferring the poster causes no layout shift. */
const POSTER_RATIO: Record<string, number> = {
  'ai-orchestra': 960 / 464,
  'ai-trading-terminal': 960 / 478,
  aura: 960 / 554,
  auren: 960 / 472,
  axiom: 960 / 560,
  'factory-os': 960 / 474,
  geoiq: 960 / 482,
  l1: 960 / 462,
  orchestr: 960 / 480,
  p2p: 960 / 464,
  predikt: 960 / 532,
  quantos: 960 / 470,
  'quat-ai': 960 / 468,
  terminal: 960 / 468,
  vivid: 960 / 542,
  yap: 960 / 538,
}
function posterRatio(poster: string) {
  const key = poster.split('/').pop()?.replace(/\.jpg$/, '') ?? ''
  return POSTER_RATIO[key] ?? 16 / 9
}

export function FeaturedProject({
  project,
  flip,
  onActive,
}: {
  project: Featured
  flip: boolean
  onActive: (color: string | null) => void
}) {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  /* Scroll parallax: media drifts against the page, never more than a few
     percent, so it reads as depth rather than movement. */
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ['start end', 'end start'],
  })
  /* Both ranges start at identity so the first client frame matches the server
     (which cannot measure scroll and renders transform:none). Flattening under
     reduced motion keeps the style prop present — dropping it conditionally
     renders differently on each side and breaks hydration. */
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '10%'])

  /* Mouse parallax — spring-damped so it trails the cursor slightly. */
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 90, damping: 20, mass: 0.5 })
  const sy = useSpring(py, { stiffness: 90, damping: 20, mass: 0.5 })
  const tiltX = useTransform(sy, [-0.5, 0.5], reduce ? ['0deg', '0deg'] : ['1.6deg', '-1.6deg'])
  const tiltY = useTransform(sx, [-0.5, 0.5], reduce ? ['0deg', '0deg'] : ['-1.6deg', '1.6deg'])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  /*
    Fourteen autoplaying clips would saturate the network and the decoder, so
    src lands only when the project nears the viewport and playback pauses once
    it leaves. The poster carries the frame until then, which also means no
    layout shift. `armed` starts false on both server and client, so hydration
    is unaffected.
  */
  const videoRef = useRef<HTMLVideoElement>(null)
  const [armed, setArmed] = useState(false)
  /* The poster is requested only when the project is within a few screens of
     the viewport. Sixteen posters used to load at once on arrival, which
     competed with the page's own scripts and styles on a slow connection. */
  const [posterOn, setPosterOn] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPosterOn(true)
          io.disconnect()
        }
      },
      { rootMargin: '900px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true)
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* Entrance for the two columns: visible by default, enhanced once running. */
  const mediaReveal = useEnhancedReveal<HTMLDivElement>()
  const textReveal = useEnhancedReveal<HTMLDivElement>()

  /*
    Claim the backdrop while this section owns the middle of the viewport.
    rootMargin collapses the root to a band around the centre line, so exactly
    one section is active at a time and the handover lands mid-gap.
  */
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onActive(project.theme.bg)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [onActive, project.theme.bg])

  return (
    <section
      ref={root}
      id={project.slug}
      style={themeVars(project)}
      /* Nav watches this to invert itself over light worlds. */
      data-nav-theme={project.theme.light ? 'light' : 'dark'}
      className="relative flex min-h-[100svh] items-center py-[12vh] text-[color:var(--p-ink)]"
    >
      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-14 px-6 md:px-12 lg:grid-cols-12 lg:gap-16">
        {/* Media */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 32 },
            show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
          }}
          ref={mediaReveal.ref}
          initial={false}
          animate={mediaReveal.state}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ y: mediaY }}
          className={`relative lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : 'lg:order-1'}`}
        >
          <motion.div
            style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1400 }}
            className="group relative overflow-hidden rounded-[14px] border border-[color:var(--p-line)] shadow-[0_40px_90px_-40px_hsl(0_0%_0%/0.65)] will-change-transform"
          >
            <video
              ref={videoRef}
              src={armed ? project.media : undefined}
              poster={posterOn ? project.poster : undefined}
              style={{ aspectRatio: posterRatio(project.poster) }}
              muted
              loop
              playsInline
              autoPlay
              preload="none"
              className="block h-full w-full bg-[color:var(--p-line)] object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
          </motion.div>
        </motion.div>

        {/* Editorial column */}
        <motion.div
          ref={textReveal.ref}
          variants={stagger(0.06)}
          initial={false}
          animate={textReveal.state}
          className={`lg:col-span-5 ${flip ? 'lg:order-1 lg:col-start-1 lg:pr-4' : 'lg:order-2 lg:pl-4'}`}
        >
          <motion.div variants={rise} className="mb-8 flex items-center gap-4">
            <span className="h-px w-9 bg-[color:var(--p-accent)]" />
            <span className="h-px flex-1 bg-[color:var(--p-line)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--p-muted)]">
              {project.year}
            </span>
          </motion.div>

          <h2 className="text-[clamp(2.6rem,5.2vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={maskLine} className="block will-change-transform">
                {project.name}
              </motion.span>
            </span>
          </h2>

          {/* h3, not p: gives each project a real h2 > h3 hierarchy for
              crawlers. Styling is unchanged, so this is semantic only. */}
          <motion.h3
            variants={rise}
            className="mt-5 max-w-[30ch] text-[clamp(1.1rem,1.7vw,1.5rem)] font-normal leading-[1.25] tracking-[-0.02em] text-[color:var(--p-accent)]"
          >
            {project.tagline}
          </motion.h3>

          <motion.p
            variants={rise}
            className="mt-8 max-w-[46ch] leading-relaxed text-[color:var(--p-muted)]"
          >
            {project.story}
          </motion.p>

          <motion.dl
            variants={rise}
            className="mt-12 grid grid-cols-2 gap-x-10 gap-y-7 border-t border-[color:var(--p-line)] pt-8"
          >
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.26em] text-[color:var(--p-muted)]">
                Role
              </dt>
              <dd className="mt-2 text-sm leading-snug">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.26em] text-[color:var(--p-muted)]">
                Industry
              </dt>
              <dd className="mt-2 text-sm leading-snug">{project.industry}</dd>
            </div>
            <div className="col-span-2">
              <dt className="font-mono text-[10px] uppercase tracking-[0.26em] text-[color:var(--p-muted)]">
                Technologies
              </dt>
              <dd className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {project.tech.map((t) => (
                  <span key={t} className="font-mono text-xs text-[color:var(--p-ink)]">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          </motion.dl>

          <motion.div variants={rise} className="mt-11 flex flex-wrap items-center gap-3">
            {/* Both CTAs previously pointed at `#${slug}` — the section they
                already sit in — so every project shipped two dead self-links.
                They now resolve to the live product where one is known, and
                to the enquiry form otherwise, which also gives each project a
                conversion path. */}
            <a
              href={project.href ?? '#contact'}
              data-cursor="hover"
              className="group inline-flex items-center gap-3 rounded-full bg-[color:var(--p-accent)] px-6 py-3.5 text-sm font-semibold text-[color:var(--p-on-accent)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Visit experience
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3 11L11 3M11 3H5M11 3V9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            {/* Routes to the case-study watch page: a crawlable URL where this
                video is the main content, which is what makes it eligible as a
                video result. */}
            <a
              href={`/work/${project.slug}`}
              data-cursor="hover"
              className="inline-flex items-center rounded-full border border-[color:var(--p-line)] px-6 py-3.5 text-sm font-semibold transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[color:var(--p-accent)] active:translate-y-0"
            >
              Case study
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export { DUR }
