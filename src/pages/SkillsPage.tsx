import { GlassCard } from '../components/GlassCard'
import { PageShell } from '../components/PageShell'
import { Seo } from '../components/Seo'
import { SkillCard } from '../components/SkillCard'
import { skills } from '../constants/site'

export default function SkillsPage() {
  return (
    <>
      <Seo
        title="Skills | Kabil Kumar"
        description="Explore Kabil Kumar's frontend, state management, API, and tooling skills across modern React development."
      />

      <PageShell
        eyebrow="Skills"
        title="A premium frontend toolkit shaped for product velocity, resilience, and UI precision."
        description="This stack reflects how I build in production: reusable React systems, typed flows, integration-ready frontend architecture, and practical delivery tooling."
        aside={
          <GlassCard className="border-white/10 bg-white/5 p-6 backdrop-blur-2xl dark:bg-white/5">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Approach</p>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              I avoid fragile one-off implementations. The goal is a frontend system that stays elegant under growth: clear structure, consistent primitives, and reliable integration boundaries.
            </p>
          </GlassCard>
        }
      >
        <div className="grid gap-6 xl:grid-cols-2">
          {skills.map((category) => (
            <SkillCard key={category.title} category={category} />
          ))}
        </div>
      </PageShell>
    </>
  )
}