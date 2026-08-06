import clsx from 'clsx'
import type { PropsWithChildren } from 'react'

interface GlassCardProps extends PropsWithChildren {
  className?: string
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={clsx(
        'rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl transition dark:border-white/10 dark:bg-white/5 dark:shadow-glass',
        className,
      )}
    >
      {children}
    </div>
  )
}