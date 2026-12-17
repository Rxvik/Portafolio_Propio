import { useState } from 'react'
import type { PortfolioPhoto } from '../data/featuredWorks'

interface PortfolioImageProps {
  photo: Pick<PortfolioPhoto, 'src' | 'width' | 'height' | 'alt'>
  className?: string
  decorative?: boolean
  objectPosition?: string
  loading?: 'lazy' | 'eager'
  hideOnError?: boolean
}

export default function PortfolioImage({ photo, className, decorative, objectPosition, loading = 'lazy', hideOnError }: PortfolioImageProps) {
  const [failedSource, setFailedSource] = useState<string | null>(null)

  if (failedSource === photo.src) {
    if (hideOnError) return null

    return (
      <div
        role={decorative ? undefined : 'img'}
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : `Imagen no disponible. ${photo.alt}`}
        className={`grid place-items-center bg-surface px-3 text-center text-xs text-muted ${className ?? ''}`}
        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
      >
        Imagen no disponible
      </div>
    )
  }

  return (
    <img
      src={photo.src}
      alt={decorative ? '' : photo.alt}
      width={photo.width}
      height={photo.height}
      loading={loading}
      decoding="async"
      draggable={false}
      onError={() => setFailedSource(photo.src)}
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  )
}
