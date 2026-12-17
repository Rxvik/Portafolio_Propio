import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PortfolioPhoto } from '../data/featuredWorks'
import PhotoGrid from './PhotoGrid'
import Reveal from './Reveal'

interface FeaturedWorksProps {
  works: readonly PortfolioPhoto[]
}

export default function FeaturedWorks({ works }: FeaturedWorksProps) {
  return (
    <section aria-labelledby="destacados-titulo" className="border-t border-border py-20 md:py-28 lg:py-36">
      <div className="site-container">
        <Reveal className="mb-12 md:mb-16">
          <h2 id="destacados-titulo" className="editorial-heading">Trabajos seleccionados.</h2>
        </Reveal>

        <PhotoGrid photos={works} editorial />

        <Reveal className="mt-12 flex justify-end border-t border-border pt-5 md:mt-16">
          <Link to="/fotografia" className="group inline-flex min-h-11 items-center gap-3 text-sm transition-colors hover:text-muted">
            Explorar la galería completa
            <ArrowUpRight size={19} className="link-arrow" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
