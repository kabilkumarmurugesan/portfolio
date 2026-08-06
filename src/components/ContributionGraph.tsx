import { GlassCard } from './GlassCard'

const cells = Array.from({ length: 84 }, (_, index) => (index * 7) % 5)

export function ContributionGraph() {
  return (
    <GlassCard className="p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Contribution Rhythm</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950 dark:text-white">Mock GitHub Activity</h3>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-400">52 weeks</span>
      </div>
      <div className="mt-6 grid grid-cols-12 gap-2 sm:grid-cols-14">
        {cells.map((level, index) => (
          <span
            key={index}
            className={[
              'aspect-square rounded-md border border-white/5',
              level === 0 && 'bg-slate-200/70 dark:bg-white/5',
              level === 1 && 'bg-sky-500/20',
              level === 2 && 'bg-sky-500/35',
              level === 3 && 'bg-blue-500/50',
              level === 4 && 'bg-fuchsia-500/65',
            ]
              .filter(Boolean)
              .join(' ')}
          />
        ))}
      </div>
    </GlassCard>
  )
}