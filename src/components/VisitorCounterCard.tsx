import { Eye } from 'lucide-react'
import { GlassCard } from './GlassCard'

export function VisitorCounterCard() {
  return (
    <GlassCard className="p-7">
      <div className="flex items-center gap-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-400">
          <Eye className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Visitor Counter</p>
          <p className="mt-2 font-display text-3xl font-semibold text-slate-950 dark:text-white">12,842</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">Mock analytics preview for a premium portfolio dashboard feel.</p>
    </GlassCard>
  )
}