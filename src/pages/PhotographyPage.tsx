import { useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import AnimatedHeading from '../components/AnimatedHeading'
import GalleryFilters from '../components/GalleryFilters'
import MasonryGallery from '../components/MasonryGallery'
import PhotoLightbox from '../components/PhotoLightbox'
import Reveal from '../components/Reveal'
import { toPortfolioPhoto } from '../data/featuredWorks'
import { getGalleryAlbums, getGalleryCategories, getGalleryPhoto, getGalleryPhotoHref, getGalleryPhotoIdentifier, getGalleryPhotos } from '../data/gallery'
import { photographyCategories, type PhotographyCategory } from '../data/photography'

const albums = getGalleryAlbums()

function setFilter(params: URLSearchParams, key: string, value?: string) {
  if (value) params.set(key, value)
  else params.delete(key)
}

export default function PhotographyPage() {
  const [search, setSearch] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const headingRef = useRef<HTMLElement>(null)
  const closing = useRef(false)
  const identifier = search.get('foto')
  const selectedPhoto = identifier ? getGalleryPhoto(identifier) : undefined
  const album = albums.find(value => value === search.get('album') && (!selectedPhoto || selectedPhoto.albums.has(value)))
  const categories = getGalleryCategories(album)
  const category = categories.find(value => value.id === search.get('categoria') && (!selectedPhoto || selectedPhoto.categories.has(value.id)))?.id
  const photos = getGalleryPhotos(category, album).map(({ photo }) => ({
    ...toPortfolioPhoto(photo),
    category: photographyCategories[category ?? photo.category],
  }))
  const selectedIndex = selectedPhoto ? photos.findIndex(photo => photo.id === selectedPhoto.photo.id) : -1
  const fromGallery = location.state?.photoFromGallery === true

  useEffect(() => {
    closing.current = false
  }, [location.key])

  function withFilters(nextCategory?: PhotographyCategory, nextAlbum?: string) {
    const params = new URLSearchParams(search)
    setFilter(params, 'categoria', nextCategory)
    setFilter(params, 'album', nextAlbum)
    params.delete('foto')
    return params
  }

  function filterCategory(nextCategory?: PhotographyCategory) {
    setSearch(withFilters(nextCategory, album), { preventScrollReset: true })
  }

  function filterAlbum(nextAlbum?: string) {
    const nextCategory = getGalleryCategories(nextAlbum).some(value => value.id === category) ? category : undefined
    setSearch(withFilters(nextCategory, nextAlbum), { preventScrollReset: true })
  }

  function shareHref(id: number) {
    return getGalleryPhotoHref(id, category, album)
  }

  function showPhoto(index: number, replace = false) {
    const identifier = getGalleryPhotoIdentifier(photos[index].id)
    if (!identifier) return

    const params = withFilters(category, album)
    params.set('foto', identifier)
    setSearch(params, {
      replace,
      preventScrollReset: true,
      state: replace ? location.state : { photoFromGallery: true },
    })
  }

  function closePhoto() {
    if (closing.current) return
    closing.current = true

    if (fromGallery) navigate(-1)
    else setSearch(withFilters(category, album), { replace: true, preventScrollReset: true })
  }

  return (
    <section aria-label="Galería fotográfica" className="site-container pt-32 pb-20 md:pt-40 md:pb-28">
      <header ref={headingRef} tabIndex={-1} className="mb-6 border-b border-border pb-5 focus:outline-none md:mb-8 md:pb-7">
        <AnimatedHeading lines={['Fotografía.']} className="editorial-heading" />

        <Reveal>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            Retratos, naturaleza, productos y distintas formas de observar el mundo.
          </p>

          <Link to="/" className="group mt-4 inline-flex min-h-11 items-center gap-3 text-sm transition-colors hover:text-muted">
            <ArrowLeft size={18} className="link-arrow" data-direction="left" aria-hidden="true" />
            Volver al inicio
          </Link>
        </Reveal>
      </header>

      <GalleryFilters
        categories={categories}
        category={category}
        onCategoryChange={filterCategory}
        albums={albums}
        album={album}
        onAlbumChange={filterAlbum}
        count={photos.length}
      />

      {identifier !== null && !selectedPhoto && (
        <p role="status" className="mb-6 text-sm text-muted">No encontramos la fotografía de este enlace.</p>
      )}

      <MasonryGallery photos={photos} onOpen={showPhoto} />

      <PhotoLightbox
        photos={photos}
        index={selectedIndex < 0 ? null : selectedIndex}
        onNavigate={index => showPhoto(index, true)}
        onClose={closePhoto}
        fallbackFocusRef={headingRef}
        shareHref={shareHref}
      />
    </section>
  )
}
