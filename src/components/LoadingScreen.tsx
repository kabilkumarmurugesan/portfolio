import { motion } from 'framer-motion'
import clsx from 'clsx'

interface LoadingScreenProps {
  compact?: boolean
}

export function LoadingScreen({ compact = false }: LoadingScreenProps) {
  return (
    <div
      className={clsx(
        'flex items-center justify-center bg-slate-950 px-6 text-slate-100 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100',
        compact ? 'min-h-[50vh]' : 'min-h-screen',
      )}
    >
      <div className="flex flex-col items-center gap-6 text-center">
        <motion.div
          className="relative h-24 w-24 rounded-3xl border border-white/10 bg-white/5 shadow-glass backdrop-blur-xl"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <motion.div
            className="absolute inset-3 rounded-2xl bg-gradient-to-br from-brand-primary via-brand-accent to-brand-secondary"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
          />
          <div className="absolute inset-0 grid place-items-center text-lg font-semibold text-white">KK</div>
        </motion.div>
        <div className="space-y-2">
          <p className="font-display text-2xl font-semibold tracking-tight">Kabil Kumar</p>
          <p className="text-sm text-slate-400">Loading portfolio experience...</p>
        </div>
      </div>
    </div>
  )
}