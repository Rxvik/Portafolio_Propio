import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedHeading from '../components/AnimatedHeading'
import Reveal from '../components/Reveal'
import TeamProfile from '../components/TeamProfile'
import { aboutHeading, teamMembers, teamPresentation, teamValues } from '../data/team'

const sectionTitle = 'editorial-heading text-[clamp(2.5rem,5.1vw,5.25rem)]'
const sectionSpacing = 'py-16 md:py-24 lg:py-28'

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="presentacion-titulo" className="site-container pt-32 pb-16 md:pt-40 md:pb-24">
        <AnimatedHeading lines={aboutHeading} className="editorial-heading" />

        <Reveal className="mt-10 grid gap-x-8 gap-y-6 border-t border-border pt-6 md:mt-16 md:grid-cols-12 md:pt-8">
          <h2 id="presentacion-titulo" className="font-heading text-3xl leading-tight tracking-tight md:col-span-4 lg:text-4xl">
            RUVIK MEDIA
          </h2>

          <div className="space-y-5 md:col-span-7 md:col-start-6">
            <p className="max-w-2xl font-heading text-2xl leading-snug tracking-tight md:text-3xl lg:text-4xl">
              {teamPresentation[0]}
            </p>
            <p className="max-w-2xl leading-relaxed text-muted md:text-lg">{teamPresentation[1]}</p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="integrantes-titulo" className={`border-t border-border bg-surface ${sectionSpacing}`}>
        <div className="site-container">
          <Reveal className="mb-8 md:mb-12">
            <h2 id="integrantes-titulo" className={sectionTitle}>Integrantes.</h2>
          </Reveal>

          <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-20">
            {teamMembers.map(member => <TeamProfile key={member.id} member={member} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="vision-titulo" className={`border-t border-border ${sectionSpacing}`}>
        <div className="site-container grid gap-x-8 gap-y-8 lg:grid-cols-12 lg:gap-y-12">
          <Reveal className="min-w-0 lg:col-span-4">
            <h2 id="vision-titulo" className={sectionTitle}>Nuestra visión.</h2>
          </Reveal>

          <dl className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {teamValues.map(value => (
              <Reveal key={value.title} className="border-t border-border py-5 md:py-6">
                <dt className="font-heading text-xl tracking-tight md:text-2xl">{value.title}</dt>
                <dd className="mt-2 max-w-sm text-sm leading-relaxed text-muted md:text-base">{value.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="especialidades-titulo" className={`border-t border-border ${sectionSpacing}`}>
        <div className="site-container">
          <Reveal className="mb-8 md:mb-12">
            <h2 id="especialidades-titulo" className={sectionTitle}>Especialidades.</h2>
          </Reveal>

          <div className="grid gap-x-12 gap-y-8 md:grid-cols-2 lg:gap-x-20">
            {teamMembers.map(member => (
              <Reveal key={member.id} className="border-t border-border pt-5">
                <h3 className="font-heading text-2xl tracking-tight md:text-3xl">{member.name}</h3>
                <ul className="mt-5 grid gap-x-6 gap-y-2 text-sm leading-relaxed text-muted sm:grid-cols-2 md:text-base">
                  {member.specialties.map(specialty => <li key={specialty}>{specialty}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="equipo-titulo" className="border-t border-border bg-surface py-12 md:py-16">
        <div className="site-container">
          <Reveal className="mb-6">
            <h2 id="equipo-titulo" className="font-heading text-3xl tracking-tight md:text-4xl">Equipo de trabajo.</h2>
          </Reveal>

          <div className="grid gap-x-12 gap-y-6 md:grid-cols-2 lg:gap-x-20">
            {teamMembers.map(member => (
              <Reveal key={member.id} className="border-t border-border pt-4">
                <h3 className="font-heading text-lg tracking-tight md:text-xl">{member.name}</h3>
                <dl className="mt-3 grid gap-3 text-sm leading-relaxed text-muted">
                  <div>
                    <dt className="text-xs text-primary">Equipo</dt>
                    <dd className="mt-1">{member.equipment.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-primary">Software</dt>
                    <dd className="mt-1">{member.software.join(' · ')}</dd>
                  </div>
                </dl>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="colaboracion-titulo" className={`border-t border-border ${sectionSpacing}`}>
        <Reveal className="site-container">
          <h2 id="colaboracion-titulo" className={sectionTitle}>¿Creamos algo juntos?</h2>
          <p className="mt-5 max-w-lg leading-relaxed text-muted md:text-lg">
            Si tienes un proyecto de fotografía o producción audiovisual en mente, nos gustaría conocerlo.
          </p>
          <Link to="/contacto" className="group mt-6 inline-flex min-h-11 items-center gap-3 border-b border-white/40 text-sm transition-colors hover:text-muted">
            Hablemos de tu proyecto
            <ArrowUpRight size={19} className="link-arrow" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>
    </>
  )
}
