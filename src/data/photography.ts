import type { TeamMemberId } from './team'

export const photographyCategories = {
  portrait: 'Retratos',
  nature: 'Naturaleza',
  street: 'Fotografía urbana',
  product: 'Productos',
  architecture: 'Arquitectura',
  wildlife: 'Fauna',
  event: 'Eventos',
  automotive: 'Automotriz',
  experimental: 'Experimental',
} as const

export type PhotographyCategory = keyof typeof photographyCategories
export type PhotoOrientation = 'vertical' | 'horizontal' | 'cuadrada'

export interface PhotoExif {
  camera?: string
  lens?: string
  iso?: number
  aperture?: number
  shutterSpeed?: string
  focalLength?: number
}

interface PhotoAsset {
  image: string
  width: number
  height: number
}

export interface Photograph extends PhotoAsset {
  id: number
  authorId?: TeamMemberId
  slug?: string
  duplicateOf?: number
  title?: string
  alt: string
  description?: string
  category: PhotographyCategory
  orientation: PhotoOrientation
  featured: boolean
  hero: boolean
  heroOrder?: number
  featuredOrder?: number
  date?: string
  location?: string
  album?: string
  exif?: PhotoExif
  preview?: PhotoAsset
  heroCategoryLabel?: string
  heroPosition?: string
}

const entries: readonly Omit<Photograph, 'orientation'>[] = [
  {
    id: 1,
    image: '/images/hero/nature.webp',
    title: 'La belleza de lo natural',
    alt: 'Torre iluminada contra un cielo oscuro',
    category: 'nature',
    width: 4577,
    height: 7546,
    featured: false,
    hero: true,
    heroOrder: 1,
    preview: { image: '/images/hero/web/nature.webp', width: 1165, height: 1920 },
    date: '2026-05-09',
    exif: {
      camera: 'FUJIFILM X-T50',
      lens: 'VILTROX AF 35/1.7 XF',
      iso: 4000,
      aperture: 3.2,
      shutterSpeed: '1/30',
      focalLength: 35,
    },
  },
  {
    id: 2,
    image: '/images/hero/portrait.webp',
    title: 'La esencia de una mirada',
    alt: 'Retrato en blanco y negro de una persona sentada',
    category: 'portrait',
    width: 4008,
    height: 5152,
    featured: true,
    featuredOrder: 5,
    hero: true,
    heroOrder: 2,
    heroPosition: 'center 40%',
    preview: { image: '/images/hero/web/portrait.webp', width: 1494, height: 1920 },
    date: '2026-06-20',
    exif: {
      camera: 'FUJIFILM X-T50',
      lens: 'VILTROX AF 35/1.7 XF',
      iso: 64,
      aperture: 1.7,
      shutterSpeed: '1/640',
      focalLength: 35,
    },
  },
  {
    id: 3,
    image: '/images/hero/street.webp',
    title: 'Historias de lo cotidiano',
    alt: 'Teléfono público fotografiado en blanco y negro',
    category: 'street',
    width: 6763,
    height: 5413,
    featured: true,
    featuredOrder: 1,
    hero: true,
    heroOrder: 3,
    heroCategoryLabel: 'Street Photography',
    preview: { image: '/images/hero/web/street.webp', width: 1920, height: 1537 },
    date: '2026-04-30',
    exif: {
      camera: 'FUJIFILM X-T50',
      lens: 'VILTROX AF 35/1.7 XF',
      iso: 64,
      aperture: 1.7,
      shutterSpeed: '1/2000',
      focalLength: 35,
    },
  },
  {
    id: 4,
    image: '/images/hero/product.webp',
    title: 'El valor de los detalles',
    alt: 'Banderines de colores sobre las mesas de una calle',
    category: 'product',
    width: 5152,
    height: 7728,
    featured: false,
    hero: true,
    heroOrder: 4,
    preview: { image: '/images/hero/web/product.webp', width: 1280, height: 1920 },
    date: '2026-09-17',
    exif: {
      camera: 'FUJIFILM X-T50',
      lens: 'VILTROX AF 35/1.7 XF',
      iso: 3200,
      aperture: 11,
      shutterSpeed: '1/100',
      focalLength: 35,
    },
  },
  {
    id: 5,
    image: '/images/hero/street2.webp',
    title: 'Vida en las calles',
    alt: 'Dos boxeadores en el ring',
    category: 'street',
    width: 3242,
    height: 4946,
    featured: false,
    hero: true,
    heroOrder: 5,
    heroCategoryLabel: 'Street Photography',
    preview: { image: '/images/hero/web/street2.webp', width: 1259, height: 1920 },
  },
  {
    id: 6,
    image: '/images/hero/street3.webp',
    title: 'Vida en las calles',
    alt: 'Ring de boxeo iluminado desde arriba',
    category: 'street',
    width: 3394,
    height: 5115,
    featured: true,
    featuredOrder: 3,
    hero: true,
    heroOrder: 6,
    heroCategoryLabel: 'Street Photography',
    preview: { image: '/images/hero/web/street3.webp', width: 1274, height: 1920 },
  },
  {
    id: 7,
    image: '/images/gallery/portrait/portrait-001.webp',
    alt: 'Grupo de personas sentadas detrás de una mesa larga al aire libre',
    category: 'portrait',
    width: 8114,
    height: 6492,
    featured: false,
    hero: false,
  },
  {
    id: 8,
    image: '/images/gallery/portrait/portrait-002.webp',
    alt: 'Retrato de grupo frente a una pared de piedra',
    category: 'portrait',
    width: 8114,
    height: 6492,
    featured: false,
    hero: false,
  },
  {
    id: 9,
    image: '/images/gallery/portrait/portrait-003.webp',
    alt: 'Persona junto a un cartel, en una fotografía en blanco y negro girada de lado',
    category: 'portrait',
    width: 7728,
    height: 5152,
    featured: false,
    hero: false,
  },
  {
    id: 10,
    image: '/images/gallery/portrait/portrait-004.webp',
    alt: 'Retrato con la mano cerca de la boca y luz verde sobre un lado del rostro',
    category: 'portrait',
    width: 4533,
    height: 5152,
    featured: true,
    featuredOrder: 2,
    hero: false,
  },
  {
    id: 11,
    image: '/images/gallery/portrait/portrait-005.webp',
    alt: 'Retrato con la mano en el mentón y luz roja sobre un lado del rostro',
    category: 'portrait',
    width: 4359,
    height: 5152,
    featured: false,
    hero: false,
  },
  {
    id: 12,
    image: '/images/gallery/portrait/portrait-006.webp',
    alt: 'Persona sentada al aire libre entre árboles',
    category: 'portrait',
    width: 5152,
    height: 7728,
    featured: false,
    hero: false,
  },
  {
    id: 13,
    image: '/images/gallery/portrait/portrait-007.webp',
    alt: 'Persona sentada junto al tronco de un árbol',
    category: 'portrait',
    width: 7728,
    height: 5152,
    featured: false,
    hero: false,
  },
  {
    id: 14,
    image: '/images/gallery/portrait/portrait-008.webp',
    alt: 'Persona sonriente con los brazos cruzados, sentada en una banca',
    category: 'portrait',
    width: 5152,
    height: 7728,
    featured: false,
    hero: false,
  },
  {
    id: 15,
    image: '/images/gallery/portrait/portrait-009.webp',
    alt: 'Tres personas con maquillaje de calavera, una con peluca azul',
    category: 'portrait',
    width: 8114,
    height: 5538,
    featured: false,
    hero: false,
  },
  {
    id: 16,
    image: '/images/gallery/portrait/portrait-010.webp',
    alt: 'Persona con maquillaje de calavera, sombrero adornado y abanico',
    category: 'portrait',
    width: 5538,
    height: 8114,
    featured: false,
    hero: false,
  },
  {
    id: 17,
    image: '/images/gallery/portrait/portrait-011.webp',
    alt: 'Persona con maquillaje de calavera y atuendo negro, con franjas rojas detrás',
    category: 'portrait',
    width: 4834,
    height: 7080,
    featured: false,
    hero: false,
  },
  {
    id: 18,
    image: '/images/gallery/portrait/portrait-012.webp',
    alt: 'Persona con vestido rojo, maquillaje de calavera y sombrero adornado',
    category: 'portrait',
    width: 5538,
    height: 8114,
    featured: false,
    hero: false,
  },
  {
    id: 19,
    image: '/images/gallery/portrait/portrait-013.webp',
    alt: 'Persona con maquillaje de calavera, atuendo multicolor y tocado de ramas',
    category: 'portrait',
    width: 5538,
    height: 8114,
    featured: false,
    hero: false,
  },
  {
    id: 20,
    image: '/images/gallery/portrait/portrait-014.webp',
    alt: 'Persona con maquillaje de calavera que extiende una falda negra con ribetes de colores',
    category: 'portrait',
    width: 5538,
    height: 8114,
    featured: false,
    hero: false,
  },
  {
    id: 21,
    duplicateOf: 3,
    image: '/images/gallery/architecture/architecture-001.webp',
    alt: 'Teléfono público fotografiado en blanco y negro',
    category: 'architecture',
    width: 6763,
    height: 5413,
    featured: false,
    hero: false,
  },
  {
    id: 22,
    image: '/images/gallery/architecture/architecture-002.webp',
    alt: 'Campanario de piedra visto desde abajo',
    category: 'architecture',
    width: 5616,
    height: 8192,
    featured: true,
    featuredOrder: 4,
    hero: false,
  },
  {
    id: 23,
    image: '/images/gallery/wildlife/wildlife-001.webp',
    alt: 'Perro de orejas puntiagudas visto de perfil en blanco y negro',
    category: 'wildlife',
    width: 6554,
    height: 8192,
    featured: true,
    featuredOrder: 6,
    hero: false,
  },
]

function getOrientation(width: number, height: number): PhotoOrientation {
  if (width === height) return 'cuadrada'
  return width > height ? 'horizontal' : 'vertical'
}

const photography: readonly Photograph[] = entries.map(photo => ({
  ...photo,
  orientation: getOrientation(photo.width, photo.height),
}))

function sortByOrder(photos: Photograph[], order: 'featuredOrder' | 'heroOrder') {
  return photos.sort((first, second) => (
    (first[order] ?? Number.MAX_SAFE_INTEGER) - (second[order] ?? Number.MAX_SAFE_INTEGER)
  ))
}

export function getPhotographs() {
  return photography
}

export function getPhotographsByCategory(category: PhotographyCategory) {
  return photography.filter(photo => photo.category === category)
}

export function getFeaturedPhotographs() {
  return sortByOrder(photography.filter(photo => photo.featured), 'featuredOrder')
}

export function getHeroPhotographs() {
  return sortByOrder(photography.filter(photo => photo.hero), 'heroOrder')
}

export function getPhotographById(id: number) {
  return photography.find(photo => photo.id === id)
}

export function getCategoriesWithPhotographs() {
  const populated = new Set(photography.map(photo => photo.category))
  const categories = Object.keys(photographyCategories) as PhotographyCategory[]

  return categories.filter(id => populated.has(id)).map(id => ({ id, label: photographyCategories[id] }))
}
