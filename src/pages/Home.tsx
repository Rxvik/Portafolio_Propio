import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import HeroCarousel from '../components/HeroCarousel'
import Reveal from '../components/Reveal'
import { getHeroPreview } from '../data/heroSlides'

const projects = [
  {
    number: '01',
    title: 'Fotografía',
    description: 'Retratos, naturaleza, productos y momentos cotidianos.',
    image: '/images/hero/portrait.webp',
    link: '/fotografia',
  },
  {
    number: '02',
    title: 'Video',
    description: 'Historias en movimiento y experiencias audiovisuales.',
    image: '/images/hero/street.webp',
    link: '/video',
  },
]

export default function Home() {
  return (
    <>
      <HeroCarousel />

      <section
        id="trabajos"
        tabIndex={-1}
        aria-labelledby="trabajos-titulo"
        className="site-container py-24 focus:outline-none md:py-32"
      >
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="mb-5 font-mono text-xs tracking-[0.2em] text-muted">
              01 — PORTAFOLIO
            </p>

            <h2 id="trabajos-titulo" className="font-heading text-5xl font-medium tracking-tight md:text-7xl">
              Una visión propia.
            </h2>
          </Reveal>

          <Reveal className="max-w-sm" delay={0.06}>
            <p className="text-sm leading-relaxed text-muted">
              Una colección de imágenes, perspectivas e historias
              que exploran distintas formas de observar el mundo.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 0.07}>
              <Link to={project.link} className="group block">
                <div className="relative aspect-4/3 overflow-hidden bg-surface">
                  <img
                    src={getHeroPreview(project.image)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={event => {
                      event.currentTarget.style.display = 'none'
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-focus-visible:scale-[1.035] motion-safe:group-hover:scale-[1.035]"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

                  <span className="absolute top-5 left-5 font-mono text-xs tracking-widest text-white">
                    / {project.number}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <h3 className="font-heading text-4xl text-white md:text-5xl">
                      {project.title}
                    </h3>

                    <ArrowUpRight size={30} className="link-arrow text-white" aria-hidden="true" />
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted transition-colors group-focus-visible:text-primary group-hover:text-primary">
                  {project.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-24">
        <div className="site-container">
          <Reveal>
            <p className="mb-8 font-mono text-xs tracking-[0.2em] text-muted">
              02 — PERSPECTIVA
            </p>

            <h2 className="max-w-5xl font-heading text-4xl leading-tight tracking-tight md:text-6xl lg:text-7xl">
              No se trata solamente de capturar imágenes,
              <span className="text-muted">
                {' '}sino de encontrar una forma diferente de observar.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.07}>
            <Link
              to="/sobre-mi"
              className="group mt-10 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-sm transition-colors hover:text-muted"
            >
              Conoce más sobre mí

              <ArrowUpRight size={17} className="link-arrow" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
