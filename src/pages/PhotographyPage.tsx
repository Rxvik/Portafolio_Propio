import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedHeading from '../components/AnimatedHeading'
import PhotoGrid from '../components/PhotoGrid'
import Reveal from '../components/Reveal'
import { toPortfolioPhoto } from '../data/featuredWorks'
import { getPhotographs } from '../data/photography'

const photos = getPhotographs().map(toPortfolioPhoto)

export default function PhotographyPage() {
  return (
    <section aria-label="Galería fotográfica" className="site-container pt-32 pb-20 md:pt-40 md:pb-28">
      <header className="mb-10 border-b border-border pb-7 md:mb-14 md:pb-9">
        <AnimatedHeading lines={['Fotografía.']} className="editorial-heading" />

        <Reveal>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            Retratos, naturaleza, productos y distintas formas de observar el mundo.
          </p>

          <Link to="/" className="group mt-4 inline-flex min-h-11 items-center gap-3 text-sm transition-colors hover:text-muted">
            <ArrowLeft size={18} className="link-arrow" data-direction="left" aria-hidden="true" />
            Volver al inicio
          </Link>
        </Reveal>
      </header>

      <PhotoGrid photos={photos} />
    </section>
  )
}
