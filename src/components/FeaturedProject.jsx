import { useRef, useState } from 'react'
import { CircleCheck, ExternalLink, FileText, Star, Trophy } from 'lucide-react'
import { featuredProject as project } from '../data/portfolio'
import { GithubIcon } from './icons'

const linkTypes = [
  { key: 'demo', label: 'Live Demo', Icon: ExternalLink },
  { key: 'github', label: 'GitHub', Icon: GithubIcon },
  { key: 'pdf', label: 'Report (PDF)', Icon: FileText },
]

function BulletList({ items, Icon }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm text-slate-300 sm:text-base">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-teal-400 sm:mt-1" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function FeaturedProject() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef([])
  const links = linkTypes.filter((type) => project.links[type.key])
  const tab = project.tabs[activeIndex]

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  function handleKeyDown(event) {
    const last = project.tabs.length - 1
    const next = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      className="mb-14 scroll-mt-20 overflow-hidden rounded-2xl border border-teal-400/30 bg-slate-900 shadow-lg shadow-teal-400/5"
    >
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-400/10 px-3 py-1 text-xs font-semibold tracking-wider text-teal-400 uppercase">
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            Featured case study
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <h3 id={`${project.id}-title`} className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-2 text-lg text-slate-300">{project.subtitle}</p>
        <p className="mt-1 text-sm text-slate-500">{project.context}</p>
        <p className="mt-5 max-w-3xl text-slate-400">{project.overview}</p>

        <ul aria-label="Project highlights" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {project.stats.map((stat) => (
            <li key={stat.label} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <p className="text-2xl font-bold text-teal-400">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
              {stat.note && <p className="text-xs text-slate-500">{stat.note}</p>}
            </li>
          ))}
        </ul>

        {links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {links.map(({ key, label, Icon }) => (
              <a
                key={key}
                href={project.links[key]}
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

      {project.links.video && (
        <div className="aspect-video w-full bg-slate-950">
          <iframe
            src={project.links.video}
            title={`${project.title} video`}
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      <div className="border-t border-slate-800">
        <div
          role="tablist"
          aria-label={`${project.title} case study sections`}
          className="flex overflow-x-auto px-6 sm:px-8 lg:px-10"
        >
          {project.tabs.map((t, i) => {
            const selected = i === activeIndex
            return (
              <button
                key={t.id}
                ref={(el) => (tabRefs.current[i] = el)}
                id={`${project.id}-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${project.id}-panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(i)}
                onKeyDown={handleKeyDown}
                className={`shrink-0 border-b-2 px-4 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors sm:text-base ${
                  selected
                    ? 'border-teal-400 text-teal-400'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        <div
          id={`${project.id}-panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`${project.id}-tab-${tab.id}`}
          tabIndex={0}
          className="bg-slate-950/40 p-6 sm:p-8 lg:p-10"
        >
          <p className="max-w-3xl text-slate-300">{tab.description}</p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <h4 className="mb-4 font-semibold text-white">My contributions</h4>
              <BulletList items={tab.contributions} Icon={CircleCheck} />
            </div>
            <div>
              <h4 className="mb-4 font-semibold text-white">Key results</h4>
              <BulletList items={tab.results} Icon={Trophy} />
            </div>
          </div>

          <ul aria-label="Methods and technologies" className="mt-8 flex flex-wrap gap-2">
            {tab.tags.map((tag) => (
              <li key={tag} className="rounded bg-slate-800 px-2.5 py-1 text-xs text-slate-300 sm:text-sm">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
