import { ArrowUp } from 'lucide-react'
import { contact, profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './icons'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-sm text-slate-500 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in new tab)"
            className="transition-colors hover:text-teal-400"
          >
            <LinkedinIcon />
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in new tab)"
            className="transition-colors hover:text-teal-400"
          >
            <GithubIcon />
          </a>
          <a href="#top" aria-label="Back to top" className="transition-colors hover:text-teal-400">
            <ArrowUp className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
