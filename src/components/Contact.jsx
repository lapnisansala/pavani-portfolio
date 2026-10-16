import { Mail } from 'lucide-react'
import { contact } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './icons'
import SectionHeading from './SectionHeading'

const channels = [
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
  {
    label: 'LinkedIn',
    value: contact.linkedin.replace(/^https?:\/\//, ''),
    href: contact.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  {
    label: 'GitHub',
    value: contact.github.replace(/^https?:\/\//, ''),
    href: contact.github,
    Icon: GithubIcon,
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-slate-900 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Let's Work Together"
          intro="I'm open to full-time roles in QA, business/systems analysis, development, data/BI, IT support and project coordination. Feel free to reach out."
        />

        <ul className="grid gap-4 sm:grid-cols-3">
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                aria-label={`${label}: ${value}${external ? ' (opens in new tab)' : ''}`}
                className="flex h-full items-center gap-4 rounded-xl border border-slate-800 bg-slate-950/60 p-5 transition hover:-translate-y-1 hover:border-teal-400/40"
              >
                <span className="rounded-lg bg-teal-400/10 p-3 text-teal-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-white">{label}</span>
                  <span className="block truncate text-sm text-slate-400">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Contact form (EmailJS) goes here later, e.g. <ContactForm /> */}
      </div>
    </section>
  )
}
