import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import type { PortfolioPhoto } from '../data/featuredWorks'
import PhotoLightbox from './PhotoLightbox'
import PortfolioImage from './PortfolioImage'
import Reveal from './Reveal'

const placements = [
  'md:col-span-7',
  'ml-auto w-[86%] md:col-span-4 md:col-start-9 md:mt-16 md:w-full lg:mt-24',
  'w-[88%] md:col-span-4 md:col-start-2 md:mt-12 md:w-full lg:mt-20',
  'ml-auto w-[92%] md:col-span-5 md:col-start-7 md:w-full',
  'w-[92%] md:col-span-5 md:w-full',
  'ml-auto w-[86%] md:col-span-4 md:col-start-8 md:mt-16 md:w-full lg:mt-24',
]

interface PhotoGridProps {
  photos: readonly PortfolioPhoto[]
  editorial?: boolean
}

export default function PhotoGrid({ photos, editorial }: PhotoGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  return (
    <>
      <div className={`grid items-start gap-x-6 gap-y-12 lg:gap-x-8 ${
        editorial ? 'md:grid-cols-12 md:gap-y-16 lg:gap-y-24' : 'sm:grid-cols-2 lg:grid-cols-3'
      }`}>
        {photos.map((photo, index) => (
          <Reveal
            key={photo.id}
            delay={editorial ? (index % 2) * 0.07 : 0}
            className={`min-w-0 ${editorial ? placements[index % placements.length] : ''}`}
          >
            <figure>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Ampliar ${photo.title || photo.alt}`}
                className="group relative block w-full overflow-hidden bg-surface"
                onClick={event => {
                  event.currentTarget.focus({ preventScroll: true })
                  setSelectedIndex(index)
                }}
              >
                <PortfolioImage
                  photo={photo}
                  className="h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-visible:scale-[1.02]"
                />
                <span className="pointer-events-none absolute bottom-3 left-3 grid size-9 place-items-center border border-white/30 bg-background/90 text-white transition-colors group-hover:bg-white group-hover:text-background group-focus-visible:bg-white group-focus-visible:text-background">
                  <Maximize2 size={16} aria-hidden="true" />
                </span>
              </button>

              {(photo.title || photo.category) && (
                <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-border pt-3">
                  {photo.title && <p className="font-heading text-xl leading-tight tracking-tight md:text-2xl">{photo.title}</p>}
                  {photo.category && <p className="font-mono text-xs text-muted">{photo.category}</p>}
                </figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>

      <PhotoLightbox photos={photos} index={selectedIndex} onNavigate={setSelectedIndex} onClose={() => setSelectedIndex(null)} />
    </>
  )
}
