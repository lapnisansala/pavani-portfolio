import { Award, Clock } from 'lucide-react'
import { certifications } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="certifications-heading" eyebrow="Certifications" title="Certifications & Courses" />

        <ul className="grid gap-4 sm:grid-cols-2">
          {certifications.map((cert) => {
            const Icon = cert.inProgress ? Clock : Award
            return (
              <li
                key={cert.name}
                className="flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-teal-400/40"
              >
                <div className="rounded-lg bg-teal-400/10 p-2.5 text-teal-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{cert.name}</h3>
                  {cert.issuer && <p className="text-sm text-slate-400">{cert.issuer}</p>}
                  <p
                    className={`mt-1 text-sm ${cert.inProgress ? 'font-medium text-amber-300' : 'text-slate-500'}`}
                  >
                    {cert.date}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
