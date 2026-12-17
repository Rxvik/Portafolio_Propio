import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { aboutPath, teamLinks } from '../data/team'

export default function Footer({ showInvitation = true }: { showInvitation?: boolean }) {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-20">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">

          {showInvitation && (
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
                  className="link-arrow"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}

          <div className="flex flex-col gap-3 text-sm text-muted md:ml-auto">
            <Link to="/fotografia" className="hover:text-white">
              Fotografía
            </Link>

            <Link to="/video" className="hover:text-white">
              Video
            </Link>

            <Link to={aboutPath} className="hover:text-white">
              Sobre nosotros
            </Link>

            {teamLinks.map(link => (
              <a key={link.href} href={link.href} className="group inline-flex items-center gap-2 hover:text-white">
                {link.label}
                <ArrowUpRight size={15} className="link-arrow" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="@container mt-16 border-t border-border pt-8">
          <p className="whitespace-nowrap font-heading text-[clamp(2rem,15cqi,16rem)] leading-none font-bold tracking-[0.015em] text-white">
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
            Diseñado y desarrollado por RUVIK MEDIA
          </span>
        </div>
      </div>
    </footer>
  )
}
