import { GraduationCap } from 'lucide-react'
import { about, education } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-slate-900 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="about-heading" eyebrow="About" title="About Me" />

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="space-y-4 text-slate-300">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <h3 className="mt-8 mb-3 text-lg font-semibold text-white">Soft Skills</h3>
            <ul className="flex flex-wrap gap-2">
              {about.softSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <GraduationCap className="h-5 w-5 text-teal-400" aria-hidden="true" />
              Education
            </h3>
            <ol className="space-y-4">
              {education.map((item) => (
                <li
                  key={item.degree}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 transition-colors hover:border-teal-400/40"
                >
                  <p className="font-semibold text-white">{item.degree}</p>
                  <p className="text-slate-400">{item.institution}</p>
                  <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-slate-500">
                    <span>{item.period}</span>
                    {item.detail && <span className="text-teal-400">{item.detail}</span>}
                  </p>
                  {item.modules && (
                    <>
                      <p className="mt-4 mb-2 text-sm font-medium text-slate-300">Key Modules</p>
                      <ul className="flex flex-wrap gap-1.5">
                        {item.modules.map((module) => (
                          <li
                            key={module}
                            className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs text-slate-400"
                          >
                            {module}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
