import { ArrowUpRight } from 'lucide-react'
import type { TeamMember } from '../data/team'
import PortfolioImage from './PortfolioImage'
import Reveal from './Reveal'

export default function TeamProfile({ member }: { member: TeamMember }) {
  const { id, name, role, biography, education, portrait, links } = member

  return (
    <Reveal className="min-w-0 border-t border-border pt-6 md:pt-8">
      <article aria-labelledby={`${id}-nombre`}>
        <header className="flex items-end justify-between gap-4 md:min-h-40 lg:min-h-48 lg:gap-6">
          <div className="min-w-0">
            <h3 id={`${id}-nombre`} className="editorial-heading text-[clamp(2.25rem,4vw,4.5rem)]">
              {name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{role}</p>
          </div>

          {portrait && (
            <PortfolioImage
              photo={{ ...(portrait.preview ?? portrait), alt: portrait.alt }}
              className="aspect-[3/4] w-20 shrink-0 object-cover sm:w-28 lg:w-36"
              hideOnError
            />
          )}
        </header>

        <div className="mt-7 space-y-4 text-sm leading-relaxed text-muted md:mt-9 md:text-base">
          {biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>

        {education && (
          <dl className="mt-6 border-t border-border pt-4 text-sm leading-relaxed">
            <dt className="font-mono text-xs text-muted">Formación</dt>
            <dd className="mt-2 text-primary">{education.degree}</dd>
            <dd className="text-muted">{education.institution} · {education.period}</dd>
          </dl>
        )}

        {links && links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {links.map(link => (
              <li key={link.href}>
                <a href={link.href} className="group inline-flex min-h-11 items-center gap-2 text-sm hover:text-muted">
                  {link.label}
                  <ArrowUpRight size={16} className="link-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  )
}
