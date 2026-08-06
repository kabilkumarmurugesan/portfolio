import { motion } from 'framer-motion'
import clsx from 'clsx'
import type { SkillCategory } from '../types'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion'
import { GlassCard } from './GlassCard'

interface SkillCardProps {
  category: SkillCategory
}

export function SkillCard({ category }: SkillCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <GlassCard className="group relative h-full overflow-hidden p-7">
        <div className={clsx('absolute inset-0 bg-gradient-to-br opacity-60 blur-3xl transition duration-500 group-hover:opacity-90', category.accent)} />
        <div className="absolute inset-px rounded-[calc(1.5rem-1px)] bg-slate-950/85 dark:bg-slate-950/80" />
        <div className="absolute right-6 top-6 h-16 w-16 rounded-full border border-white/10 bg-white/5 blur-2xl transition duration-500 group-hover:scale-125" />
        <div className="relative">
        <div className="mb-6 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-white">{category.title}</h2>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-300">
              {category.skills.length} skills
            </div>
          </div>
          <p className="text-sm leading-7 text-slate-300">{category.description}</p>
        </div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce} className="grid gap-3 sm:grid-cols-2">
          {category.skills.map((skill) => (
            <motion.div key={skill.name} variants={fadeUp} whileHover={{ y: -4, rotateX: 6, rotateY: -6 }} className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-between gap-4 text-sm text-slate-100">
                <span>{skill.name}</span>
                <span className="text-sky-300">{skill.level}</span>
              </div>
              <div className="mt-4 flex items-end justify-between gap-2">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }, (_, index) => {
                    const threshold = (index + 1) * 20
                    const isActive = skill.level >= threshold

                    return (
                      <motion.span
                        key={`${skill.name}-${threshold}`}
                        initial={{ scaleY: 0.35, opacity: 0.35 }}
                        whileInView={{ scaleY: isActive ? 1 : 0.55, opacity: isActive ? 1 : 0.45 }}
                        viewport={viewportOnce}
                        transition={{ duration: 0.45, delay: index * 0.06 }}
                        className={clsx(
                          'h-8 w-2 origin-bottom rounded-full',
                          isActive ? 'bg-gradient-to-t from-sky-400 to-fuchsia-400 shadow-[0_0_22px_rgba(96,165,250,0.45)]' : 'bg-white/10',
                        )}
                      />
                    )
                  })}
                </div>
                <span className="text-xs uppercase tracking-[0.28em] text-slate-400">Level</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
        </div>
      </GlassCard>
    </motion.div>
  )
}