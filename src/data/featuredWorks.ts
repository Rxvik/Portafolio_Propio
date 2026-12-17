import { getFeaturedPhotographs, getPhotographById, photographyCategories, type Photograph } from './photography'

export interface PortfolioPhoto {
  id: number
  src: string
  alt: string
  width: number
  height: number
  title?: string
  category?: string
}

export function toPortfolioPhoto(photo: Photograph): PortfolioPhoto {
  const asset = photo.preview ?? photo

  return {
    id: photo.id,
    src: asset.image,
    alt: photo.alt,
    width: asset.width,
    height: asset.height,
    title: photo.title,
    category: photographyCategories[photo.category],
  }
}

function fromCatalog(id: number): PortfolioPhoto {
  const photo = getPhotographById(id)

  if (!photo) throw new Error(`No se encontró la fotografía ${id} en el catálogo`)

  return toPortfolioPhoto(photo)
}

export const portfolioPhotos = {
  portrait: fromCatalog(2),
  boxers: fromCatalog(5),
  ring: fromCatalog(6),
}

export const featuredWorks = getFeaturedPhotographs().map(toPortfolioPhoto)
