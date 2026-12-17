import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { PortfolioPhoto } from '../data/featuredWorks'
import PortfolioImage from './PortfolioImage'

const control = 'press-feedback grid size-11 shrink-0 place-items-center border border-border text-white hover:border-white hover:bg-white hover:text-background'

interface PhotoLightboxProps {
  photos: readonly PortfolioPhoto[]
  index: number | null
  onNavigate: (index: number) => void
  onClose: () => void
}

export default function PhotoLightbox({ photos, index, onNavigate, onClose }: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const photo = index === null ? undefined : photos[index]
  const open = Boolean(photo)
  const canNavigate = photos.length > 1

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      closeRef.current?.focus({ preventScroll: true })
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  function step(offset: number) {
    if (index === null || !canNavigate) return

    onNavigate((index + offset + photos.length) % photos.length)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Visor de fotografías"
      onClose={onClose}
      onKeyDown={event => {
        if (!canNavigate || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return

        event.preventDefault()
        step(event.key === 'ArrowLeft' ? -1 : 1)
      }}
      className="photo-lightbox fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background text-primary backdrop:bg-background"
    >
      {photo && index !== null && (
        <div className="site-container flex h-full min-h-64 flex-col gap-4 py-4 md:py-6">
          <div className="flex shrink-0 items-center justify-between gap-3">
            <p aria-live="polite" aria-atomic="true" className="font-mono text-xs text-muted">
              <span className="sr-only">Fotografía </span>
              {index + 1} de {photos.length}
              <span className="sr-only">. {photo.alt}</span>
            </p>

            <div className="flex shrink-0 gap-2">
              {canNavigate && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Fotografía anterior" className={control}>
                    <ArrowLeft size={20} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Fotografía siguiente" className={control}>
                    <ArrowRight size={20} aria-hidden="true" />
                  </button>
                </>
              )}

              <button ref={closeRef} type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar visor" className={control}>
                <X size={21} aria-hidden="true" />
              </button>
            </div>
          </div>

          <figure className="flex min-h-0 flex-1 flex-col gap-4">
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <PortfolioImage key={photo.id} photo={photo} loading="eager" className="h-full w-full object-contain" />
            </div>

            {(photo.title || photo.category) && (
              <figcaption className="flex shrink-0 flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-border pt-3">
                {photo.title && <p className="font-heading text-xl tracking-tight">{photo.title}</p>}
                {photo.category && <p className="font-mono text-xs text-muted">{photo.category}</p>}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </dialog>
  )
}
