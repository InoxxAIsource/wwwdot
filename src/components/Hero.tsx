'use client'

import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

const LINES = ['Engineering AI Products', 'That Scale.']

const TRUST = [
  'AI Products',
  'SaaS Platforms',
  'AI Agents',
  'Full-Stack Engineering',
  'Cloud Infrastructure',
]

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()

  /* Ambient drift only — the hero never pins or hijacks the scroll. */
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ['start start', 'end start'],
  })
  /* Ranges flatten under reduced motion rather than the style prop being
     dropped — a conditional style prop renders differently on server and
     client and breaks hydration. At progress 0 both variants are identity,
     so the markup matches either way. */
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '16%'])
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '38%'])
  const contentFade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0])

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-start overflow-hidden md:justify-end"
    >
      {/* Ambient layer */}
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 will-change-transform"
      >
        <video
          src="/hero.mp4"
          poster="/posters/hero.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover object-[center_20%]"
        />
        {/* Grade the footage into the amber shell, then sink it back so the
            type carries the frame rather than competing with it. */}
        <div className="absolute inset-0 bg-[hsl(28_100%_55%/0.06)] mix-blend-soft-light" />
        <div className="absolute inset-0 bg-bg/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-bg/70" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentFade }}
        /* pt clears the fixed nav: the longer studio copy made the content tall
           enough to slide under it. pb trimmed to keep the hero at one viewport. */
        className="relative mx-auto w-full max-w-[1600px] px-6 pb-6 pt-24 md:px-12 md:pb-[9vh] md:pt-28"
      >
        {/* On phones the buttons sit above the paragraph, so the consent banner
            at the bottom of the screen never covers them. */}
        <div className="flex flex-col">
          <p
            className="hero-rise mb-4 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.32em] text-accent md:mb-8"
            style={{ '--rise-delay': '0ms' } as CSSProperties}
          >
            <span aria-hidden="true" className="h-px w-9 bg-accent" />
            WE WRITE WORKFLOWS™
          </p>

          <h1 className="max-w-[16ch] text-[clamp(2.9rem,8.2vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
            {LINES.map((line, i) => (
              <span
                key={line}
                className="hero-rise block pb-[0.06em]"
                style={{ '--rise-delay': `${i * 80}ms` } as CSSProperties}
              >
                {i === LINES.length - 1 ? <span className="text-accent">{line}</span> : line}
              </span>
            ))}
          </h1>

          <div
            className="hero-rise order-2 mt-5 md:order-none md:mt-7"
            style={{ '--rise-delay': '120ms' } as CSSProperties}
          >
            {/* The rise animation sits on this wrapper, not on the paragraph: a width in
              ch units on an element that is itself animating is not re-resolved
              when the web font arrives, and would keep the fallback font's width. */}
            <p className="max-w-[62ch] text-base leading-relaxed text-muted md:text-xl">
              We partner with startups and enterprises to design, engineer and launch AI products,
              SaaS platforms, automation systems and interactive digital experiences that are built
              for performance, scalability and long-term growth.
            </p>
          </div>

          <div
            className="hero-rise order-1 mt-5 flex flex-wrap items-center gap-2 md:order-none md:mt-9 md:gap-3"
            style={{ '--rise-delay': '160ms' } as CSSProperties}
          >
            <a
              href="#contact"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm md:gap-3 md:px-7 md:py-4 md:text-[15px] font-semibold text-bg transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_hsl(28_100%_55%/0.5)] active:translate-y-0"
            >
              Work With Us
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3 11L11 3M11 3H5M11 3V9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#work"
              data-cursor="hover"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-raised/70 px-5 py-3.5 text-sm md:gap-3 md:px-7 md:py-4 md:text-[15px] font-semibold text-ink backdrop-blur-sm transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-accent/50 active:translate-y-0"
            >
              Explore Our Work
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3 11L11 3M11 3H5M11 3V9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Trust line — same mono treatment as the eyebrow, no new patterns */}
          <ul
            className="hero-rise order-3 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted md:order-none md:mt-9"
            style={{ '--rise-delay': '220ms' } as CSSProperties}
          >
            {TRUST.map((t, i) => (
              <li key={t} className="flex items-center gap-4">
                {i > 0 && (
                  <span aria-hidden="true" className="text-accent">
                    •
                  </span>
                )}
                {t}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <div className="relative mx-auto mt-auto w-full max-w-[1600px] px-6 pb-8 md:mt-0 md:px-12">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
          <span className="h-px w-10 bg-line" />
          Scroll
        </div>
      </div>
    </section>
  )
}
