import { GlassCard } from '../components/GlassCard'
import { PageShell } from '../components/PageShell'
import { Seo } from '../components/Seo'
import { certifications } from '../constants/site'

export default function CertificationsPage() {
  return (
    <>
      <Seo
        title="Certifications | Kabil Kumar"
        description="Professional certifications and learning milestones for Kabil Kumar across React architecture, TypeScript, accessibility, and performance."
      />

      <PageShell
        eyebrow="Certifications"
        title="Continuous learning that supports stronger frontend execution."
        description="I invest in sharpening the foundations behind production frontend work: architecture, accessibility, performance, and maintainable component systems."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map(({ title, issuer, year, summary, icon: Icon }) => (
            <GlassCard key={title} className="group relative h-full overflow-hidden p-7">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.18),transparent_30%)] opacity-70 transition duration-500 group-hover:opacity-100" />
              <div className="relative">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-500">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">{title}</h2>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{issuer}</p>
                </div>
                <span className="rounded-full border border-slate-200/70 px-3 py-1 text-xs text-slate-500 dark:border-white/10 dark:text-slate-300">{year}</span>
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">{summary}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </PageShell>
    </>
  )
}