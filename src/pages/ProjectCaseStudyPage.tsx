import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers3, ShieldCheck, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GlassCard } from '../components/GlassCard'
import { PageShell } from '../components/PageShell'
import { Seo } from '../components/Seo'
import { projects } from '../constants/site'

const caseStudy = projects.find((project) => project.id === 'netpulse-nms')

export default function ProjectCaseStudyPage() {
  if (!caseStudy) {
    return null
  }

  return (
    <>
      <Seo
        title="NetPulse NMS Case Study | Kabil Kumar"
        description="Case study for NetPulse NMS covering architecture, challenges, performance optimization, reusable components, API integration, and business impact."
      />

      <PageShell
        eyebrow="Case Study"
        title="NetPulse NMS"
        description="A React-based enterprise Network Management System designed to give operations teams a real-time, high-clarity view of device health, performance, and configuration workflows."
        aside={
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Project Links</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={caseStudy.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:text-slate-100">
                <ArrowLeft className="h-4 w-4" />
                Back to Projects
              </Link>
            </div>
          </GlassCard>
        }
      >
        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <GlassCard className="p-8">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Problem</p>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">{caseStudy.challenge}</p>
            <p className="mt-8 text-sm uppercase tracking-[0.28em] text-sky-400">My Role</p>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
              Sole frontend engineer for the core product experience, responsible for architecture, reusable component strategy, authenticated flows, dashboard composition, and API-connected operational interfaces.
            </p>
          </GlassCard>

          <GlassCard className="p-8">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Results</p>
            <div className="mt-5 grid gap-4">
              {[
                'Reduced manual monitoring effort by 60%+',
                'Delivered on deadline with zero critical defects',
                'Improved visibility into device and inventory health',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: 'Architecture',
              icon: Workflow,
              points: caseStudy.architecture ?? [],
            },
            {
              title: 'Performance Optimization',
              icon: Layers3,
              points: ['Segmented rendering across dashboard modules', 'Paginated large datasets', 'Lazy-loaded heavy screens and charts'],
            },
            {
              title: 'Security & Access',
              icon: ShieldCheck,
              points: ['Authentication-gated routes', 'Role-aware page structure', 'API-based access boundaries'],
            },
          ].map(({ title, icon: Icon, points }) => (
            <GlassCard key={title} className="h-full p-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-400">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold text-slate-950 dark:text-white">{title}</h2>
              <div className="mt-5 space-y-3">
                {points.map((point) => (
                  <div key={point} className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-sky-400" />
                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{point}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Solution</p>
          <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">{caseStudy.solution}</p>
          <p className="mt-8 text-sm uppercase tracking-[0.28em] text-sky-400">Business Impact</p>
          <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">{caseStudy.businessImpact}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {(caseStudy.screenshots ?? []).map((shot) => (
              <div key={shot} className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(59,130,246,0.18),rgba(15,23,42,0.95))] p-5 text-sm uppercase tracking-[0.28em] text-slate-100">
                {shot}
              </div>
            ))}
          </div>
        </GlassCard>
      </PageShell>
    </>
  )
}