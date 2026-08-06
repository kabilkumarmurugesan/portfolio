import { motion } from 'framer-motion'
import { ArrowRight, Download, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AnimatedCounter } from '../components/AnimatedCounter'
import { HeroScene } from '../components/HeroScene'
import { GlassCard } from '../components/GlassCard'
import { ProjectCard } from '../components/ProjectCard'
import { Seo } from '../components/Seo'
import { SocialLinks } from '../components/SocialLinks'
import { TechOrbit } from '../components/TechOrbit'
import { TestimonialsCarousel } from '../components/TestimonialsCarousel'
import { achievements, highlightPillars, projects, testimonials, typingPhrases } from '../constants/site'
import { useTypingText } from '../hooks/useTypingText'
import { fadeUp, scaleIn, staggerContainer } from '../utils/motion'

export default function HomePage() {
  const typedText = useTypingText(typingPhrases)

  return (
    <>
      <Seo
        title="Kabil Kumar | Frontend Developer"
        description="Portfolio of Kabil Kumar, a Front-End Developer and UI Engineer with 4+ years of experience building scalable React applications."
      />

      <section className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#050b18] px-6 py-10 shadow-[0_30px_120px_rgba(2,6,23,0.5)] sm:px-8 lg:px-12 lg:py-16">
        <div className="surface-noise absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="surface-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.24),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(217,70,239,0.18),transparent_28%),radial-gradient(circle_at_50%_120%,rgba(6,182,212,0.18),transparent_35%)]" />
        <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
          <HeroScene />
        </div>

        <div className="relative grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-8">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-sky-200">
              <Sparkles className="h-4 w-4" />
              Available for frontend and UI engineering opportunities
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-sky-300">Hi, I'm Kabil Kumar</p>
              <h1 className="max-w-4xl font-display text-5xl font-semibold tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
                Frontend systems that look premium, feel effortless, and scale in production.
              </h1>
              <div className="flex min-h-[2.25rem] items-center text-lg text-slate-300 sm:text-xl">
                <span className="font-medium">{typedText}</span>
                <span className="ml-1 h-6 w-px animate-pulse bg-sky-400" />
              </div>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Front-End Developer with 4+ years of experience designing and building high-performance, scalable web applications across LMS, CMS, loan tracking, and network management platforms.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="/Kabil-Kumar-Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 dark:bg-white dark:text-slate-950"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-transparent px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-500 dark:border-white/10 dark:text-slate-100"
              >
                Hire Me
              </Link>
            </motion.div>

            <motion.div variants={fadeUp}>
              <SocialLinks />
            </motion.div>
          </motion.div>

          <motion.div variants={scaleIn} initial="hidden" animate="visible" transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }} className="grid gap-5">
            <GlassCard className="relative overflow-hidden border-white/10 bg-white/5 p-8 shadow-[0_24px_90px_rgba(15,23,42,0.45)] backdrop-blur-2xl sm:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(96,165,250,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.12),transparent_26%)]" />
              <div className="relative">
                <TechOrbit />
              </div>
            </GlassCard>
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { label: 'Experience', value: '4+ Years' },
                { label: 'Location', value: 'Chennai' },
                { label: 'Focus', value: 'React Systems' },
                { label: 'Delivery', value: 'Enterprise UI' },
              ].map((item) => (
                <GlassCard key={item.label} className="border-white/10 bg-white/5 p-5 backdrop-blur-2xl">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{item.label}</p>
                  <p className="mt-3 font-display text-3xl text-white">{item.value}</p>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {achievements.map((achievement) => (
          <GlassCard key={achievement.label} className="p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{achievement.label}</p>
            <p className="mt-4 font-display text-4xl font-semibold text-slate-950 dark:text-white">
              <AnimatedCounter value={achievement.value} suffix={achievement.suffix} decimals={achievement.value % 1 === 0 ? 0 : 1} />
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{achievement.description}</p>
          </GlassCard>
        ))}
      </section>

      <section className="mt-20 space-y-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-sky-400">Strengths</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Building interfaces that feel sharp, scale cleanly, and stay maintainable.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {highlightPillars.map(({ description, icon: Icon, title }) => (
            <GlassCard key={title} className="h-full p-6">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-500">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mt-20 space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-sky-400">Featured Projects</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Selected frontend work across enterprise products and user-facing applications.
            </h2>
          </div>
          <Link to="/projects" className="text-sm font-semibold text-sky-500 transition hover:text-sky-400">
            Explore all projects
          </Link>
        </div>
        <div className="grid gap-6 xl:grid-cols-3">
          {projects.filter((project) => project.featured).slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <TestimonialsCarousel testimonials={testimonials} />
      </section>
    </>
  )
}