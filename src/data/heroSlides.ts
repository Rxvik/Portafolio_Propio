import { getHeroPhotographs, photographyCategories } from './photography'

export interface HeroSlide {
  id: number
  image: string
  category: string
  title: string
  alt: string
  position: string
}

const heroPhotographs = getHeroPhotographs()

export function getHeroPreview(image: string) {
  return heroPhotographs.find(photo => photo.image === image)?.preview?.image ?? image
}

export const heroSlides: HeroSlide[] = heroPhotographs.map(photo => ({
  id: photo.id,
  image: photo.image,
  category: photo.heroCategoryLabel ?? photographyCategories[photo.category],
  title: photo.title ?? '',
  alt: photo.alt,
  position: photo.heroPosition ?? 'center',
}))
