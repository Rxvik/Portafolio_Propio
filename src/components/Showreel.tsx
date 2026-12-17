import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import type { ShowreelMedia } from '../data/homeMedia'
import PortfolioImage from './PortfolioImage'
import Reveal from './Reveal'

interface ShowreelProps {
  media: ShowreelMedia
}

export default function Showreel({ media }: ShowreelProps) {
  const { poster, objectPosition, video } = media
  const playerRef = useRef<HTMLVideoElement>(null)
  const playButtonRef = useRef<HTMLButtonElement>(null)
  const [status, setStatus] = useState<'poster' | 'active' | 'error'>('poster')
  const active = status === 'active'

  useEffect(() => {
    if (status === 'active') playerRef.current?.focus({ preventScroll: true })
    if (status === 'error') playButtonRef.current?.focus({ preventScroll: true })
  }, [status])

  function startPlayback() {
    const player = playerRef.current
    if (!video || !player) return

    player.src = video.src
    setStatus('active')
    void player.play().catch(() => {
      // Native controls stay available if the browser blocks the play request.
    })
  }

  return (
    <section aria-labelledby="showreel-titulo" className="border-y border-border bg-surface py-20 md:py-28 lg:py-32">
      <div className="site-container">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-12">
          <h2 id="showreel-titulo" className="editorial-heading">Showreel.</h2>
          {!video && <p className="pb-1 font-mono text-xs uppercase tracking-widest text-muted">En preparación</p>}
        </Reveal>

        <Reveal>
          <div className="relative aspect-video overflow-hidden bg-background">
            {!active && (
              <PortfolioImage photo={poster} objectPosition={objectPosition} className="h-full w-full object-cover" />
            )}

            {video && (
              <video
                ref={playerRef}
                aria-label="Showreel de Ruvik Media"
                hidden={!active}
                controls
                playsInline
                preload="none"
                onError={() => setStatus('error')}
                className="absolute inset-0 size-full object-contain focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              >
                {active && video.captions && (
                  <track kind="captions" {...video.captions} />
                )}
              </video>
            )}

            {video && !active && (
              <div className="absolute inset-0 grid place-items-center">
                <button
                  ref={playButtonRef}
                  type="button"
                  onClick={startPlayback}
                  className="press-feedback inline-flex min-h-12 items-center gap-3 border border-white/50 bg-background px-4 py-3 text-sm text-white hover:bg-white hover:text-background"
                >
                  <Play size={18} aria-hidden="true" />
                  Reproducir showreel
                </button>
              </div>
            )}
          </div>

          {status === 'error' && <p role="status" className="mt-3 text-sm text-muted">No se pudo cargar el showreel.</p>}
        </Reveal>
      </div>
    </section>
  )
}
