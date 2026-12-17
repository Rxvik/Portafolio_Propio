import { getCategoriesWithPhotographs, getPhotographs, type Photograph, type PhotographyCategory } from './photography'

interface GalleryEntry {
  photo: Photograph
  categories: Set<PhotographyCategory>
  albums: Set<string>
}

const catalog = getPhotographs()
const catalogById = new Map(catalog.map(photo => [photo.id, photo]))
const galleryByImage = new Map<string, GalleryEntry>()
const galleryById = new Map<number, GalleryEntry>()

for (const photo of catalog) {
  const original = catalogById.get(photo.duplicateOf ?? photo.id) ?? photo
  let entry = galleryByImage.get(original.image)

  if (!entry) {
    entry = { photo: original, categories: new Set(), albums: new Set() }
    galleryByImage.set(original.image, entry)
  }

  entry.categories.add(photo.category)
  if (photo.album) entry.albums.add(photo.album)
  galleryById.set(photo.id, entry)
}

function photoSlug(photo: Photograph) {
  return photo.slug ?? photo.image.slice(photo.image.lastIndexOf('/') + 1).replace(/\.[^.]+$/, '')
}

const slugCounts = new Map<string, number>()
for (const photo of catalog) {
  const slug = photoSlug(photo)
  slugCounts.set(slug, (slugCounts.get(slug) ?? 0) + 1)
}

function shareIdentifier(photo: Photograph) {
  const slug = photoSlug(photo)
  return slugCounts.get(slug) === 1 && !/^\d+$/.test(slug) ? slug : String(photo.id)
}

const gallery = Array.from(galleryByImage.values())

export function getGalleryPhotos(category?: PhotographyCategory, album?: string) {
  return gallery.filter(entry => (!category || entry.categories.has(category)) && (!album || entry.albums.has(album)))
}

export function getGalleryPhoto(identifier: string) {
  const photo = catalog.find(item => String(item.id) === identifier || shareIdentifier(item) === identifier)
  return photo && galleryById.get(photo.id)
}

export function getGalleryCategories(album?: string) {
  const entries = getGalleryPhotos(undefined, album)
  return getCategoriesWithPhotographs().filter(category => entries.some(entry => entry.categories.has(category.id)))
}

export function getGalleryAlbums() {
  return [...new Set(gallery.flatMap(entry => [...entry.albums]))].sort((first, second) => first.localeCompare(second, 'es'))
}

export function getGalleryPhotoIdentifier(id: number) {
  const entry = galleryById.get(id)
  return entry && shareIdentifier(entry.photo)
}

export function getGalleryPhotoHref(id: number, category?: PhotographyCategory, album?: string) {
  const entry = galleryById.get(id)
  if (!entry) return undefined

  const params = new URLSearchParams()
  if (category && entry.categories.has(category)) params.set('categoria', category)
  if (album && entry.albums.has(album)) params.set('album', album)
  params.set('foto', shareIdentifier(entry.photo))
  return `/fotografia?${params}`
}
