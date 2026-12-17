import { Maximize2 } from 'lucide-react'
import type { PortfolioPhoto } from '../data/featuredWorks'
import PortfolioImage from './PortfolioImage'

interface PhotoCardProps {
  photo: PortfolioPhoto
  onOpen: () => void
  overlay?: boolean
}

export default function PhotoCard({ photo, onOpen, overlay }: PhotoCardProps) {
  const hasCaption = photo.title || photo.category

  return (
    <figure>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Ampliar ${photo.title || photo.alt}`}
        className="group relative block w-full overflow-hidden bg-surface text-left"
        onClick={event => {
          event.currentTarget.focus({ preventScroll: true })
          onOpen()
        }}
      >
        <PortfolioImage
          photo={photo}
          className={overlay ? 'h-auto w-full' : 'h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-visible:scale-[1.02]'}
        />
        <span className={`pointer-events-none absolute left-3 grid size-9 place-items-center border border-white/30 bg-background/90 text-white transition-colors group-hover:bg-white group-hover:text-background group-focus-visible:bg-white group-focus-visible:text-background ${overlay ? 'top-3' : 'bottom-3'}`}>
          <Maximize2 size={16} aria-hidden="true" />
        </span>

        {overlay && hasCaption && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-white/15 bg-background/95 px-3 py-2.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            {photo.title && <span className="font-heading text-base leading-tight">{photo.title}</span>}
            {photo.category && <span className="font-mono text-xs text-muted">{photo.category}</span>}
          </span>
        )}
      </button>

      {!overlay && hasCaption && (
        <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-border pt-3">
          {photo.title && <p className="font-heading text-xl leading-tight tracking-tight md:text-2xl">{photo.title}</p>}
          {photo.category && <p className="font-mono text-xs text-muted">{photo.category}</p>}
        </figcaption>
      )}
    </figure>
  )
}
