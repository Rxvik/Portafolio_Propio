import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ArchiveEntry } from '../data/homeMedia'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import PortfolioImage from './PortfolioImage'
import Reveal from './Reveal'

interface ArchiveLinkProps {
  entry: ArchiveEntry
  aspect: string
}

function ArchiveLink({ entry, aspect }: ArchiveLinkProps) {
  const [hovered, setHovered] = useState(false)
  const reduceMotion = useReducedMotionPreference()
  const previewSrc = entry.previewSrc

  return (
    <Link
      to={entry.to}
      className="group block"
      onPointerEnter={event => {
        if (previewSrc && event.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          setHovered(true)
        }
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <div className={`relative overflow-hidden bg-surface ${aspect}`}>
        <PortfolioImage
          photo={entry.cover}
          objectPosition={entry.objectPosition}
          decorative
          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-visible:scale-[1.035]"
        />

        {previewSrc && hovered && !reduceMotion && (
          <video
            src={previewSrc}
            aria-hidden="true"
            autoPlay
            muted
            playsInline
            loop
            preload="none"
            onPlaying={event => { event.currentTarget.style.opacity = '1' }}
            onError={event => { event.currentTarget.style.opacity = '0' }}
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300"
          />
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4 border-t border-border pt-4">
        <div className="min-w-0">
          <h3 className="font-heading text-[clamp(2.25rem,5vw,4.75rem)] leading-none tracking-[-0.055em]">
            {entry.title}
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted transition-colors group-hover:text-primary group-focus-visible:text-primary">
            {entry.description}
          </p>
        </div>
        <ArrowUpRight size={30} className="link-arrow mt-1 shrink-0" aria-hidden="true" />
      </div>
    </Link>
  )
}

interface VisualArchiveProps {
  photography: ArchiveEntry
  video: ArchiveEntry
}

export default function VisualArchive({ photography, video }: VisualArchiveProps) {
  return (
    <section
      id="trabajos"
      tabIndex={-1}
      aria-labelledby="trabajos-titulo"
      className="border-t border-border py-20 focus:outline-none md:py-28 lg:py-36"
    >
      <div className="site-container">
        <Reveal className="mb-12 md:mb-16">
          <h2 id="trabajos-titulo" className="editorial-heading">Archivo visual.</h2>
        </Reveal>

        <div className="grid items-start gap-x-6 gap-y-12 md:grid-cols-12 lg:gap-x-8">
          <Reveal className="min-w-0 md:col-span-5">
            <ArchiveLink entry={photography} aspect="aspect-[4/5]" />
          </Reveal>

          <Reveal delay={0.07} className="ml-auto w-[92%] min-w-0 md:col-span-6 md:col-start-7 md:mt-20 md:w-full lg:mt-28">
            <ArchiveLink entry={video} aspect="aspect-[8/5]" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
