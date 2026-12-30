import { useState } from 'react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section id="top" aria-labelledby="hero-heading" className="px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <p className="mb-3 font-medium text-teal-400">Hi, I'm</p>
          <h1 id="hero-heading" className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-slate-300 sm:text-xl">{profile.title}</p>
          <p className="mt-4 max-w-xl text-slate-400">{profile.tagline}</p>

          <ul aria-label="Focus areas" className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
            {profile.focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300"
              >
                {area}
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-sm text-slate-400 md:justify-start">
            <MapPin className="h-4 w-4 text-teal-400" aria-hidden="true" />
            {profile.location} · {profile.availability}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-400 px-5 py-2.5 font-semibold text-slate-950 transition-colors hover:bg-teal-300"
            >
              View My Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {profile.cvAvailable && (
              <a
                href={profile.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 font-semibold text-slate-200 transition-colors hover:border-teal-400 hover:text-teal-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            )}
          </div>
        </div>

        <div className="shrink-0">
          <div className="h-44 w-44 overflow-hidden rounded-full border-4 border-teal-400/40 bg-slate-800 shadow-lg shadow-teal-400/10 sm:h-[220px] sm:w-[220px]">
            {photoFailed ? (
              <div
                role="img"
                aria-label={profile.name}
                className="flex h-full w-full items-center justify-center text-5xl font-bold text-teal-400"
              >
                {profile.initials}
              </div>
            ) : (
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                onError={() => setPhotoFailed(true)}
                className="h-full w-full origin-[47%_25%] scale-150 object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
