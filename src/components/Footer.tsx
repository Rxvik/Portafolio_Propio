import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 pt-16 pb-8 md:px-14 lg:px-20">
      <div className="mx-auto max-w-400">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">

          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted">
              ¿Creamos algo juntos?
            </p>

            <Link
              to="/contacto"
              className="group inline-flex items-center gap-4 font-heading text-5xl tracking-tight transition-colors hover:text-muted md:text-7xl"
            >
              Hablemos.

              <ArrowUpRight
                size={40}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <div className="flex flex-col gap-3 text-sm text-muted">
            <Link to="/fotografia" className="hover:text-white">
              Fotografía
            </Link>

            <Link to="/video" className="hover:text-white">
              Video
            </Link>

            <Link to="/sobre-mi" className="hover:text-white">
              Sobre mí
            </Link>

            <a
              href="https://github.com/Rxvik"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <p className="font-heading text-[clamp(4rem,18vw,16rem)] leading-none font-bold tracking-[0.05em] text-white">
            RUVIK MEDIA
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-muted md:flex-row">
          <span>
            © {new Date().getFullYear()} RUVIK MEDIA
          </span>

          <span>
            México
          </span>

          <span>
            Diseñado y desarrollado por Ruvik MEDIA
          </span>
        </div>
      </div>
    </footer>
  )
}