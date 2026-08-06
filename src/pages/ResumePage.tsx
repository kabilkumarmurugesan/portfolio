import { Download, FileText, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GlassCard } from '../components/GlassCard'
import { PageShell } from '../components/PageShell'
import { Seo } from '../components/Seo'
import { resumeHighlights } from '../constants/site'

export default function ResumePage() {
  return (
    <>
      <Seo
        title="Resume | Kabil Kumar"
        description="Download or review the resume of Kabil Kumar, covering React, TypeScript, UI engineering, and scalable product delivery."
      />

      <PageShell
        eyebrow="Resume"
        title="A concise snapshot of frontend experience, technical depth, and product delivery."
        description="This section is designed to give recruiters and teams a quick read on technical strengths, project scope, and the value I bring to frontend work."
        aside={
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Resume Access</p>
            <a
              href="/Kabil-Kumar-Resume.pdf"
              download
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 dark:bg-white dark:text-slate-950"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </GlassCard>
        }
      >
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <GlassCard className="p-8">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-sky-400/10 text-sky-500">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">Kabil Kumar Resume Preview</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Front-End Developer · UI Engineer · 4+ years experience</p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {resumeHighlights.map((item) => (
                <div key={item} className="rounded-3xl border border-slate-200/70 bg-white/80 p-5 text-sm leading-7 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-8">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Need the latest version?</p>
            <h3 className="mt-4 font-display text-2xl font-semibold text-slate-950 dark:text-white">Let’s discuss the role, team, and frontend challenges.</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
              If you want a tailored resume version or project walkthrough, reach out directly and I can share the most relevant experience for your stack.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-500 dark:border-white/10 dark:text-slate-100"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </Link>
          </GlassCard>
        </div>
      </PageShell>
    </>
  )
}