import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../types'
import { fadeUp, viewportOnce } from '../utils/motion'
import { GlassCard } from './GlassCard'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
    >
      <GlassCard className="group relative h-full overflow-hidden p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(217,70,239,0.18),transparent_25%)] opacity-90" />
        <div className="absolute right-4 top-4 h-28 w-28 rounded-full bg-sky-500/15 blur-3xl transition duration-500 group-hover:scale-125" />
        <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-sky-400">{project.category}</p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-slate-950 dark:text-white">{project.title}</h3>
          </div>
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 px-3 py-1 text-xs font-medium text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            {project.techStack.length} tech
          </div>
        </div>

        <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

        {project.overview ? (
          <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400">{project.overview}</p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-200/70 bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <ul className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="rounded-2xl border border-slate-200/60 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-white/5">
              {feature}
            </li>
          ))}
        </ul>

        {project.screenshots?.length ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {project.screenshots.map((shot) => (
              <div key={shot} className="rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-xs uppercase tracking-[0.24em] text-slate-300">
                {shot}
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 dark:bg-white dark:text-slate-950"
          >
            Live Demo
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-500 dark:border-white/10 dark:text-slate-100"
          >
            GitHub
            <Github className="h-4 w-4" />
          </a>
          {project.caseStudyPath ? (
            <Link
              to={project.caseStudyPath}
              className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-500 dark:text-slate-100"
            >
              Case Study
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}