import { ChevronDown } from 'lucide-react'
import type { PortfolioPhoto } from '../data/featuredWorks'

const dateFormat = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' })
const numberFormat = new Intl.NumberFormat('es-MX')

function formatDate(value?: string) {
  if (!value) return undefined

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date)
}

export default function PhotoMetadata({ photo }: { photo: PortfolioPhoto }) {
  const { title, category, description, author, date, location, album, exif } = photo
  const fields = [
    ['Autoría', author],
    ['Fecha', formatDate(date)],
    ['Ubicación', location],
    ['Álbum', album],
    ['Cámara', exif?.camera],
    ['Lente', exif?.lens],
    ['Distancia focal', exif?.focalLength == null ? undefined : `${numberFormat.format(exif.focalLength)} mm`],
    ['Apertura', exif?.aperture == null ? undefined : `f/${numberFormat.format(exif.aperture)}`],
    ['ISO', exif?.iso?.toString()],
    ['Velocidad de obturación', exif?.shutterSpeed ? `${exif.shutterSpeed} s` : undefined],
  ].filter(([, value]) => value)

  const caption = (
    <span className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
      {title && <span className="font-heading text-lg leading-tight tracking-tight md:text-xl">{title}</span>}
      {category && <span className="font-mono text-xs text-muted">{category}</span>}
    </span>
  )

  if (!description && !fields.length) {
    return title || category ? <figcaption className="shrink-0 border-t border-border pt-3">{caption}</figcaption> : null
  }

  return (
    <figcaption className="max-h-[35dvh] shrink-0 overflow-y-auto border-t border-border">
      <details className="group">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
          {caption}
          <span className="inline-flex shrink-0 items-center gap-2 text-xs text-muted">
            Información
            <ChevronDown size={16} className="group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>

        <div className="space-y-3 border-t border-border pt-3 pb-2">
          {description && <p className="max-w-2xl text-sm leading-relaxed text-muted">{description}</p>}

          {fields.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm lg:grid-cols-4">
              {fields.map(([label, value]) => (
                <div key={label} className="min-w-0">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="mt-1 wrap-break-word">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </details>
    </figcaption>
  )
}
