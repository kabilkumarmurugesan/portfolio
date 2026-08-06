import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { PageShell } from '../components/PageShell'
import { ProjectCard } from '../components/ProjectCard'
import { Seo } from '../components/Seo'
import { projectFilters, projects } from '../constants/site'

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [query, setQuery] = useState('')

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter = activeFilter === 'All' ? true : project.techStack.includes(activeFilter)
      const haystack = `${project.title} ${project.description} ${project.techStack.join(' ')} ${project.features.join(' ')}`.toLowerCase()
      const matchesQuery = query.trim() ? haystack.includes(query.toLowerCase()) : true

      return matchesFilter && matchesQuery
    })
  }, [activeFilter, query])

  return (
    <>
      <Seo
        title="Projects | Kabil Kumar"
        description="Browse frontend projects by Kabil Kumar, including enterprise dashboards, management systems, e-commerce, and utility apps."
      />

      <PageShell
        eyebrow="Projects"
        title="A mix of enterprise product work and polished UI-driven applications."
        description="These projects highlight dashboard design, state-heavy interfaces, API integration, and responsive product implementation across different domains."
        aside={
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-400">Filter by Technology</p>
            <label className="mt-4 flex items-center gap-3 rounded-full border border-slate-200/70 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects"
                className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-white"
              />
            </label>
            <div className="mt-4 flex flex-wrap gap-2">
              {projectFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeFilter === filter ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' : 'border border-slate-300 text-slate-700 hover:border-sky-400 hover:text-sky-500 dark:border-white/10 dark:text-slate-200'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </GlassCard>
        }
      >
        <div className="grid auto-rows-fr gap-6 xl:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </PageShell>
    </>
  )
}