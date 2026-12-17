import { Fragment, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { ArrowLeft, ArrowRight, Link2, X } from 'lucide-react'
import type { PortfolioPhoto } from '../data/featuredWorks'
import { getGalleryPhotoHref } from '../data/gallery'
import PhotoMetadata from './PhotoMetadata'
import PhotoZoom from './PhotoZoom'

const control = 'press-feedback grid size-11 shrink-0 place-items-center border border-border text-white hover:border-white hover:bg-white hover:text-background'

interface PhotoLightboxProps {
  photos: readonly PortfolioPhoto[]
  index: number | null
  onNavigate: (index: number) => void
  onClose: () => void
  fallbackFocusRef?: RefObject<HTMLElement | null>
  shareHref?: (id: number) => string | undefined
}

export default function PhotoLightbox({ photos, index, onNavigate, onClose, fallbackFocusRef, shareHref = getGalleryPhotoHref }: PhotoLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnPoint = useRef<{ focus: Element | null; left: number; top: number } | null>(null)
  const [copyFeedback, setCopyFeedback] = useState<{ id: number; url: string; copied: boolean } | null>(null)
  const photo = index === null ? undefined : photos[index]
  const open = Boolean(photo)
  const canNavigate = photos.length > 1
  const href = photo && shareHref(photo.id)
  const feedback = photo && copyFeedback?.id === photo.id ? copyFeedback : null

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      returnPoint.current = { focus: document.activeElement, left: window.scrollX, top: window.scrollY }
      dialog.showModal()
      closeRef.current?.focus({ preventScroll: true })
    } else if (!open && returnPoint.current) {
      const { focus, left, top } = returnPoint.current
      returnPoint.current = null
      dialog.close()

      const target = focus instanceof HTMLElement && focus !== document.body && focus.isConnected
        ? focus
        : fallbackFocusRef?.current
      target?.focus({ preventScroll: true })
      window.scrollTo({ left, top, behavior: 'instant' })
    }
  }, [open, fallbackFocusRef])

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (photo?.id !== undefined && dialog?.open && !dialog.contains(document.activeElement)) {
      closeRef.current?.focus({ preventScroll: true })
    }
  }, [photo?.id])

  function close() {
    setCopyFeedback(null)
    onClose()
  }

  function step(offset: number) {
    if (index === null || !canNavigate) return

    setCopyFeedback(null)
    onNavigate((index + offset + photos.length) % photos.length)
  }

  async function copyLink() {
    if (!photo || !href) return

    const url = new URL(href, window.location.href).href

    try {
      await navigator.clipboard.writeText(url)
      setCopyFeedback({ id: photo.id, url, copied: true })
    } catch {
      setCopyFeedback({ id: photo.id, url, copied: false })
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Visor de fotografías"
      onCancel={event => {
        event.preventDefault()
        close()
      }}
      onKeyDown={event => {
        if (!canNavigate || event.altKey || event.ctrlKey || event.metaKey || event.target instanceof HTMLInputElement) return
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

        event.preventDefault()
        step(event.key === 'ArrowLeft' ? -1 : 1)
      }}
      className="photo-lightbox fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-black text-primary backdrop:bg-black"
    >
      {photo && index !== null && (
        <div className="mx-auto flex h-full min-h-72 w-full max-w-[100rem] flex-col gap-3 px-4 py-4 md:gap-4 md:px-8 md:py-6">
          <div className="flex shrink-0 items-center justify-between gap-2">
            <p aria-live="polite" aria-atomic="true" className="font-mono text-xs text-muted tabular-nums">
              <span className="sr-only">Fotografía </span>
              {index + 1} de {photos.length}
              <span className="sr-only">. {photo.alt}</span>
            </p>

            <div className="flex shrink-0 gap-2">
              {href && (
                <button type="button" onClick={copyLink} aria-label="Copiar enlace" title="Copiar enlace" className={control}>
                  <Link2 size={19} aria-hidden="true" />
                </button>
              )}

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

              <button ref={closeRef} type="button" onClick={close} aria-label="Cerrar visor" className={control}>
                <X size={21} aria-hidden="true" />
              </button>
            </div>
          </div>

          {feedback?.copied && <p role="status" className="shrink-0 text-right text-xs text-muted">Enlace copiado.</p>}
          {feedback && !feedback.copied && (
            <label className="block shrink-0 text-xs text-muted">
              Copia el enlace de la fotografía
              <input
                type="url"
                readOnly
                autoFocus
                value={feedback.url}
                onFocus={event => event.currentTarget.select()}
                className="mt-1 block w-full border border-border bg-surface px-2 py-1.5 text-sm text-primary"
              />
            </label>
          )}

          <figure className="flex min-h-0 flex-1 flex-col gap-3">
            <Fragment key={photo.id}>
              <PhotoZoom photo={photo} onSwipe={canNavigate ? step : undefined} />
              <PhotoMetadata photo={photo} />
            </Fragment>
          </figure>
        </div>
      )}
    </dialog>
  )
}
