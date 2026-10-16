import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { experience } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-slate-900 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="experience-heading" eyebrow="Experience" title="Work Experience" />

        <ol className="space-y-6">
          {experience.map((job) => (
            <li
              key={job.role + job.company}
              className="rounded-xl border border-slate-800 bg-slate-950/60 p-6 transition-colors hover:border-teal-400/40 sm:p-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-teal-400/10 p-2.5 text-teal-400">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                    <p className="text-slate-400">{job.company}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-400 sm:flex-col sm:items-end">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    {job.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {job.location}
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
