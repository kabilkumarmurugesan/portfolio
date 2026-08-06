import { Link } from 'react-router-dom'
import { GlassCard } from '../components/GlassCard'
import { Seo } from '../components/Seo'

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found | Kabil Kumar" description="The page you are looking for could not be found." />

      <div className="grid min-h-[70vh] place-items-center">
        <GlassCard className="relative max-w-2xl overflow-hidden p-10 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.18),transparent_28%)]" />
          <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">404</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">This page drifted out of orbit.</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            The requested route was not found. Return to the portfolio homepage to continue browsing.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 dark:bg-white dark:text-slate-950"
          >
            Back to Home
          </Link>
          </div>
        </GlassCard>
      </div>
    </>
  )
}