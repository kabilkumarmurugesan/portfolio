import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote } from 'lucide-react'
import type { Testimonial } from '../types'
import { GlassCard } from './GlassCard'

interface TestimonialsCarouselProps {
  testimonials: Testimonial[]
}

export function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setIndex((currentIndex) => (currentIndex + 1) % testimonials.length)
    }, 4200)

    return () => window.clearInterval(timerId)
  }, [testimonials.length])

  const current = testimonials[index]

  return (
    <GlassCard className="overflow-hidden p-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${current.name}-${index}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="p-8"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-400">
            <Quote className="h-5 w-5" />
          </div>
          <p className="mt-6 max-w-3xl font-display text-2xl leading-10 text-slate-950 dark:text-white">“{current.quote}”</p>
          <div className="mt-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-400">{current.name}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{current.role} · {current.company}</p>
            </div>
            <div className="flex gap-2">
              {testimonials.map((testimonial, dotIndex) => (
                <button
                  key={`${testimonial.name}-${dotIndex}`}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  className={`h-2.5 rounded-full transition ${dotIndex === index ? 'w-8 bg-sky-400' : 'w-2.5 bg-slate-300 dark:bg-white/20'}`}
                  aria-label={`Show testimonial ${dotIndex + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </GlassCard>
  )
}