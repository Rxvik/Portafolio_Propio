export interface HeroSlide {
  id: number
  image: string
  category: string
  title: string
  alt: string
  position: string
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: '/images/hero/nature.webp',
    category: 'Naturaleza',
    title: 'La belleza de lo natural',
    alt: 'Fotografía de naturaleza',
    position: 'center',
  },
  {
    id: 2,
    image: '/images/hero/portrait.webp',
    category: 'Retratos',
    title: 'La esencia de una mirada',
    alt: 'Fotografía de retrato',
    position: 'center 40%',
  },
  {
    id: 3,
    image: '/images/hero/street.webp',
    category: 'Street Photography',
    title: 'Historias de lo cotidiano',
    alt: 'Fotografía urbana',
    position: 'center',
  },
  {
    id: 4,
    image: '/images/hero/product.webp',
    category: 'Productos',
    title: 'El valor de los detalles',
    alt: 'Fotografía de producto',
    position: 'center',
  },
]