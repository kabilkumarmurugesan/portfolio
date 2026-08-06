import { motion } from 'framer-motion'
import { ContributionGraph } from '../components/ContributionGraph'
import { careerTimeline, highlightPillars } from '../constants/site'
import { GlassCard } from '../components/GlassCard'
import { PageShell } from '../components/PageShell'
import { Seo } from '../components/Seo'
import { Timeline } from '../components/Timeline'
import { VisitorCounterCard } from '../components/VisitorCounterCard'
import { fadeUp, viewportOnce } from '../utils/motion'

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About | Kabil Kumar"
        description="Learn about Kabil Kumar, a Front-End Developer and UI Engineer focused on scalable applications, clean architecture, and intuitive experiences."
      />

      <PageShell
        eyebrow="About"
        title="Frontend engineering shaped by reusable systems and performance-first thinking."
        description="I translate complex business requirements into intuitive interfaces that stay performant, scalable, and maintainable across real product environments."
        aside={
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Professional Summary</p>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Front-End Developer with 4+ years of experience building high-performance React applications, integrating RESTful APIs, and improving UI/UX standards through reusable component architecture.
            </p>
          </GlassCard>
        }
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            'Passionate about frontend development that balances business requirements, visual clarity, and implementation discipline.',
            'Focused on scalable applications with reusable components, modern React patterns, and dependable API integrations.',
            'Driven by performance, accessibility, responsive design, and continuous refinement of UI/UX quality.',
          ].map((item) => (
            <motion.div key={item} variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.45 }}>
              <GlassCard className="h-full p-6">
                <p className="text-base leading-8 text-slate-600 dark:text-slate-300">{item}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <div className="space-y-8 pt-4">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-sky-400">Career Timeline</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">A steady progression from implementation to product-minded frontend ownership.</h2>
          </div>
          <Timeline milestones={careerTimeline} />
        </div>

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
          {highlightPillars.map(({ title, description, icon: Icon }) => (
            <GlassCard key={title} className="h-full p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-500">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
            </GlassCard>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <ContributionGraph />
          <VisitorCounterCard />
        </div>
      </PageShell>
    </>
  )
}