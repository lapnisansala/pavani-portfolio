import { skillGroups } from '../data/portfolio'
import { icons } from './iconMap'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-slate-900 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="skills-heading" eyebrow="Skills" title="Skills & Tools" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = icons[group.icon]
            return (
              <div
                key={group.title}
                className="rounded-xl border border-slate-800 bg-slate-950/60 p-6 transition-colors hover:border-teal-400/40"
              >
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">
                  <Icon className="h-5 w-5 text-teal-400" aria-hidden="true" />
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="rounded-md bg-slate-800 px-2.5 py-1 text-sm text-slate-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
