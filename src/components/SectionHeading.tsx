import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../utils/motion'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  const alignmentClass = align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={alignmentClass}
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.32em] text-sky-400">{eyebrow}</p>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">{description}</p>
    </motion.div>
  )
}