import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { aboutPath, teamMembers } from '../data/team'
import Reveal from './Reveal'

const names = teamMembers.map(member => member.name).join(' y ')

export default function AboutPreview() {
  return (
    <section aria-labelledby="perfil-titulo" className="bg-background py-20 md:py-28 lg:py-36">
      <div className="site-container grid items-start gap-x-6 gap-y-10 md:grid-cols-12 lg:gap-x-8">
        <Reveal className="min-w-0 md:col-span-5">
          <h2 id="perfil-titulo" className="editorial-heading text-[clamp(2.75rem,5.4vw,6rem)]">
            Detrás de <span className="block">RUVIK MEDIA.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.07} className="min-w-0 md:col-span-6 md:col-start-7 md:pt-8 lg:pt-12">
          <p className="max-w-xl font-heading text-[clamp(1.625rem,3.2vw,3rem)] leading-tight tracking-[-0.04em]">
            Somos {names}, un equipo creativo independiente dedicado a la fotografía y la producción audiovisual.
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            Combinamos nuestras perspectivas para contar historias a través de la imagen y el sonido.
          </p>

          <Link
            to={aboutPath}
            className="group mt-8 inline-flex min-h-11 items-center gap-3 border-b border-white/40 text-sm transition-colors hover:text-muted"
          >
            Conoce más sobre nosotros
            <ArrowUpRight size={19} className="link-arrow" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
