import type { PhotographyCategory } from '../data/photography'

interface GalleryFiltersProps {
  categories: readonly { id: PhotographyCategory; label: string }[]
  category?: PhotographyCategory
  onCategoryChange: (category?: PhotographyCategory) => void
  albums: readonly string[]
  album?: string
  onAlbumChange: (album?: string) => void
  count: number
}

export default function GalleryFilters({ categories, category, onCategoryChange, albums, album, onAlbumChange, count }: GalleryFiltersProps) {
  const options = [{ id: undefined, label: 'Todas' }, ...categories]

  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b border-border pb-5 md:mb-9">
      <div role="group" aria-label="Categorías de fotografía" className="flex flex-wrap gap-x-2 gap-y-1">
        {options.map(option => (
          <button
            key={option.label}
            type="button"
            aria-pressed={category === option.id}
            onClick={() => onCategoryChange(option.id)}
            className="min-h-11 border-b border-transparent px-2.5 py-2 text-sm text-muted transition-colors hover:text-primary aria-pressed:border-primary aria-pressed:text-primary"
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        {albums.length > 0 && (
          <label className="flex items-center gap-2 text-sm text-muted">
            Álbum
            <select
              value={album ?? ''}
              onChange={event => onAlbumChange(event.target.value || undefined)}
              className="min-h-11 max-w-full border border-border bg-surface px-2 text-primary"
            >
              <option value="">Todos los álbumes</option>
              {albums.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
        )}

        <p role="status" className="font-mono text-xs text-muted tabular-nums">
          {count} {count === 1 ? 'fotografía' : 'fotografías'}
        </p>
      </div>
    </div>
  )
}
