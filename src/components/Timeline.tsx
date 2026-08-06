import { useState } from 'react'
import { motion } from 'framer-motion'
import type { CareerMilestone } from '../types'
import { fadeUp, viewportOnce } from '../utils/motion'
import { GlassCard } from './GlassCard'

interface TimelineProps {
  milestones: CareerMilestone[]
}

export function Timeline({ milestones }: TimelineProps) {
  const [activeIndex, setActiveIndex] = useState(milestones.length - 1)
  const activeMilestone = milestones[activeIndex]

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="space-y-4"
      >
        {milestones.map((milestone, index) => {
          const isActive = index === activeIndex

          return (
            <button
              key={`${milestone.year}-${milestone.title}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className="flex w-full items-start gap-4 rounded-3xl border border-transparent bg-transparent p-0 text-left"
            >
              <div className="mt-3 flex flex-col items-center">
                <span
                  className={`h-3 w-3 rounded-full ${isActive ? 'bg-sky-400 shadow-[0_0_22px_rgba(56,189,248,0.75)]' : 'bg-slate-300 dark:bg-white/15'}`}
                />
                {index < milestones.length - 1 ? (
                  <span className="mt-2 h-20 w-px bg-slate-300/80 dark:bg-white/10" />
                ) : null}
              </div>
              <div className={`w-full rounded-3xl border p-5 transition ${isActive ? 'border-sky-400/40 bg-slate-950 text-white dark:bg-white/8' : 'border-slate-200/70 bg-white/70 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200'}`}>
                <p className="text-sm font-semibold uppercase tracking-[0.26em] text-sky-400">{milestone.year}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{milestone.title}</h3>
                <p className="mt-2 text-sm opacity-80">{milestone.company}</p>
              </div>
            </button>
          )
        })}
      </motion.div>

      <motion.div
        key={activeMilestone.title}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <GlassCard className="h-full p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">{activeMilestone.year}</p>
          <h3 className="mt-3 font-display text-3xl font-semibold text-slate-950 dark:text-white">{activeMilestone.title}</h3>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{activeMilestone.company}</p>
          <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300">{activeMilestone.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {activeMilestone.tech.map((item) => (
              <span
                key={item}
                className="rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm text-slate-700 dark:text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}