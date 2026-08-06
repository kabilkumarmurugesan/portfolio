import { BriefcaseBusiness, Gauge, Layers3, ShieldEllipsis } from 'lucide-react'
import { AnimatedCounter } from '../components/AnimatedCounter'
import { GlassCard } from '../components/GlassCard'
import { PageShell } from '../components/PageShell'
import { Seo } from '../components/Seo'
import { achievements, currentExperience } from '../constants/site'

export default function ExperiencePage() {
  return (
    <>
      <Seo
        title="Experience | Kabil Kumar"
        description="See Kabil Kumar's frontend development experience across network management, loan tracking, LMS, CMS, and reusable UI systems."
      />

      <PageShell
        eyebrow="Experience"
        title="Hands-on frontend delivery across dashboards, integrations, and enterprise workflows."
        description="My work spans network management, fintech, LMS, CMS, and internal platform delivery, with a focus on scalable React applications and clean user workflows."
        aside={
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Current Role</p>
            <h2 className="mt-4 font-display text-2xl font-semibold text-slate-950 dark:text-white">{currentExperience.title}</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{currentExperience.company}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{currentExperience.duration} · {currentExperience.location}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {currentExperience.technologies?.map((tech) => (
                <span key={tech} className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-700 dark:text-slate-200">
                  {tech}
                </span>
              ))}
            </div>
          </GlassCard>
        }
      >
        <GlassCard className="p-8">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { title: 'Enterprise Apps', icon: BriefcaseBusiness, description: 'React-driven business applications supporting daily operations and decision-making.' },
              { title: 'Reusable Components', icon: Layers3, description: 'Shared UI building blocks that improved consistency and implementation speed.' },
              { title: 'Performance', icon: Gauge, description: 'Focused optimization of load time, rendering, and navigation responsiveness.' },
              { title: 'Data Integration', icon: ShieldEllipsis, description: 'REST and GraphQL integrations with validation, error handling, and business-aware workflows.' },
            ].map(({ title, icon: Icon, description }) => (
              <div key={title} className="rounded-3xl border border-slate-200/70 bg-slate-50/80 p-5 dark:border-white/10 dark:bg-white/5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-500">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <GlassCard className="p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-400">Responsibilities</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {currentExperience.responsibilities.map((item) => (
                <div key={item} className="rounded-3xl border border-slate-200/70 bg-white/80 p-5 text-sm leading-7 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-400">Impact Snapshot</p>
            <div className="mt-6 space-y-5">
              {achievements.map((item) => (
                <div key={item.label} className="rounded-3xl border border-slate-200/70 bg-white/80 p-5 dark:border-white/10 dark:bg-white/5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-slate-950 dark:text-white">
                    <AnimatedCounter value={item.value} suffix={item.suffix} decimals={item.value % 1 === 0 ? 0 : 1} />
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </PageShell>
    </>
  )
}