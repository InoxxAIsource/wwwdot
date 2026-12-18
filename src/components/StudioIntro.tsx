'use client'

import { featured } from '@/data/featured'
import { allServiceLinks } from '@/data/serviceGroups'
import { motion } from 'framer-motion'
import { rise, stagger, maskLine } from '@/lib/motion'
import { useEnhancedReveal } from '@/lib/useEnhancedReveal'

const STATEMENT = [
  'Most software is used.',
  'The best of it is',
  'remembered.',
]

export function StudioIntro() {
  const { ref, state } = useEnhancedReveal<HTMLDivElement>()

  return (
    /* keeps the #about anchor alive — this section replaced the About block */
    <section id="about" className="relative mx-auto max-w-[1600px] px-6 py-[18vh] md:px-12">
      <motion.div
        ref={ref}
        variants={stagger(0.07)}
        initial={false}
        animate={state}
        className="grid gap-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-24"
      >
        <div>
          <motion.p
            variants={rise}
            className="mb-12 font-mono text-[11px] uppercase tracking-[0.32em] text-muted"
          >
            The studio
          </motion.p>

          <h2 className="max-w-[14ch] text-[clamp(2.2rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {STATEMENT.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span variants={maskLine} className="block will-change-transform">
                  {i === STATEMENT.length - 1 ? (
                    <span className="text-accent">{line}</span>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            variants={rise}
            className="mt-12 max-w-[46ch] text-lg leading-relaxed text-muted md:text-xl"
          >
            We are an AI engineering studio. We partner directly with product and founding
            teams. No agency layer, no account manager, no handoff between the people who
            architect a system and the people who ship it. Discovery to production, owned end
            to end.
          </motion.p>
        </div>

        <motion.dl
          variants={rise}
          className="grid shrink-0 grid-cols-2 gap-x-14 gap-y-10 lg:grid-cols-1 lg:gap-y-12"
        >
          {[
            [String(featured.length), 'Shipped projects with walkthroughs'],
            [String(allServiceLinks.length), 'Service areas, each with its own page'],
            ['1', 'Engineering lead owns your account'],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
                {label}
              </dt>
              <dd className="mt-2 text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.03em]">
                {value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
