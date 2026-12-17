import { getFeaturedPhotographs, getPhotographById, photographyCategories, type Photograph, type PhotoExif } from './photography'
import { teamMembers } from './team'

export interface PortfolioPhoto {
  id: number
  src: string
  alt: string
  width: number
  height: number
  title?: string
  category?: string
  author?: string
  description?: string
  date?: string
  location?: string
  album?: string
  exif?: PhotoExif
  original?: { src: string; width: number; height: number }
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
    author: photo.authorId ? teamMembers.find(member => member.id === photo.authorId)?.name : undefined,
    description: photo.description,
    date: photo.date,
    location: photo.location,
    album: photo.album,
    exif: photo.exif,
    original: photo.preview ? { src: photo.image, width: photo.width, height: photo.height } : undefined,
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
