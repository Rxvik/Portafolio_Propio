import type { PortfolioPhoto } from '../data/featuredWorks'

interface PortfolioImageProps {
  photo: PortfolioPhoto
  className?: string
  decorative?: boolean
  objectPosition?: string
  loading?: 'lazy' | 'eager'
}

export default function PortfolioImage({ photo, className, decorative, objectPosition, loading = 'lazy' }: PortfolioImageProps) {
  return (
    <img
      src={photo.src}
      alt={decorative ? '' : photo.alt}
      width={photo.width}
      height={photo.height}
      loading={loading}
      decoding="async"
      className={className}
      style={objectPosition ? { objectPosition } : undefined}
    />
  )
}
