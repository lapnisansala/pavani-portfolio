import { useState } from 'react'
import { ArrowUpRight, ExternalLink, FileText, PenTool } from 'lucide-react'
import { featuredProject, projectCategories, projects } from '../data/portfolio'
import FeaturedProject from './FeaturedProject'
import { GithubIcon } from './icons'
import SectionHeading from './SectionHeading'

const linkTypes = [
  { key: 'github', label: 'GitHub', Icon: GithubIcon },
  { key: 'demo', label: 'Live Demo', Icon: ExternalLink },
  { key: 'pdf', label: 'Report (PDF)', Icon: FileText },
  { key: 'figma', label: 'Figma', Icon: PenTool },
]

function ProjectCard({ project }) {
  const links = linkTypes.filter((type) => project[type.key])

  return (
    <li className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-teal-400/40">
      {project.video && (
        <div className="aspect-video w-full bg-slate-950">
          <iframe
            src={project.video}
            title={`${project.title} video`}
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 text-xs font-semibold tracking-wider text-teal-400 uppercase">
          {project.categories.join(' · ')}
        </p>
        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm text-slate-400">{project.description}</p>

        {project.tags.length > 0 && (
          <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {(project.caseStudy || links.length > 0) && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.caseStudy && (
              <a
                href={`#${featuredProject.id}`}
                className="inline-flex items-center gap-1.5 rounded-md bg-teal-400 px-3 py-1.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-300"
              >
                View case study
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {links.map(({ key, label, Icon }) => (
              <a
                key={key}
                href={project[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} for ${project.title} (opens in new tab)`}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-300 transition-colors hover:border-teal-400 hover:text-teal-400"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </li>
  )
}

export default function Projects() {
  const [category, setCategory] = useState('All')
  const visible =
    category === 'All' ? projects : projects.filter((p) => p.categories.includes(category))

  return (
    <section id="projects" aria-labelledby="projects-heading" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="projects-heading" eyebrow="Projects" title="Selected Work" />

        <FeaturedProject />

        <h3 className="mb-4 text-xl font-semibold text-white">All projects</h3>
        <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-teal-400 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {visible.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </ul>
        ) : (
          <p className="text-slate-400">No projects in this category yet.</p>
        )}
      </div>
    </section>
  )
}
