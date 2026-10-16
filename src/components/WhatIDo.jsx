import { services } from '../data/portfolio'
import { icons } from './iconMap'
import SectionHeading from './SectionHeading'

export default function WhatIDo() {
  return (
    <section id="what-i-do" aria-labelledby="what-i-do-heading" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="what-i-do-heading"
          eyebrow="What I Do"
          title="Where I Can Help"
          intro="A mix of business and technical skills, from requirements and testing to building and reporting."
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon]
            return (
              <li
                key={service.title}
                className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-teal-400/40"
              >
                <div className="mb-4 inline-flex rounded-lg bg-teal-400/10 p-3 text-teal-400">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{service.description}</p>
                <ul aria-label="Tools" className="mt-4 flex flex-wrap gap-2">
                  {service.tools.map((tool) => (
                    <li key={tool} className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                      {tool}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
