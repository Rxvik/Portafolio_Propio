import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import HeroCarousel from '../components/HeroCarousel'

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
  const reduceMotion = useReducedMotion()

  return (
    <>
      <HeroCarousel />

      <section
        id="trabajos"
        className="mx-auto max-w-400 px-6 py-24 md:px-14 md:py-32 lg:px-20"
      >
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 font-mono text-xs tracking-[0.2em] text-muted">
                01 — PORTAFOLIO
              </p>

              <h2 className="font-heading text-5xl font-medium tracking-tight md:text-7xl">
                Una visión propia.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Una colección de imágenes, perspectivas e historias
              que exploran distintas formas de observar el mundo.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map(project => (
            <Link
              key={project.number}
              to={project.link}
              className="group block"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-surface">
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  onError={event => {
                    event.currentTarget.style.display = 'none'
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

                <span className="absolute top-5 left-5 font-mono text-xs tracking-widest text-white">
                  / {project.number}
                </span>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <h3 className="font-heading text-4xl text-white md:text-5xl">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={30}
                    className="text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>

              <p className="mt-4 text-sm text-muted">
                {project.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface px-6 py-24 md:px-14 lg:px-20">
        <div className="mx-auto max-w-400">
          <p className="mb-8 font-mono text-xs tracking-[0.2em] text-muted">
            02 — PERSPECTIVA
          </p>

          <h2 className="max-w-5xl font-heading text-4xl leading-tight tracking-tight md:text-6xl lg:text-7xl">
            No se trata solamente de capturar imágenes,
            <span className="text-muted">
              {' '}sino de encontrar una forma diferente de observar.
            </span>
          </h2>

          <Link
            to="/sobre-mi"
            className="mt-10 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-sm transition-colors hover:text-muted"
          >
            Conoce más sobre mí

            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}