import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import useEmblaCarousel from 'embla-carousel-react'
import { motion, useInView } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  Pause,
  Play,
} from 'lucide-react'
import AnimatedHeading from './AnimatedHeading'
import { getHeroPreview, heroSlides } from '../data/heroSlides'
import useCarouselPlayback from '../hooks/useCarouselPlayback'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'

const arrowButton = 'press-feedback group flex size-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-white hover:bg-white hover:text-black md:size-12'

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: 30,
    breakpoints: {
      '(prefers-reduced-motion: reduce)': {
        duration: 0,
      },
    },
  })

  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [loadedImages, setLoadedImages] = useState<ReadonlyMap<number, string | undefined>>(() => new Map())
  const photoColumnRef = useRef<HTMLDivElement>(null)
  const photosInView = useInView(photoColumnRef, { amount: 0.2 })
  const reduceMotion = useReducedMotionPreference()
  const autoplayPaused = !playing || hovered || focused || !photosInView || reduceMotion
  const { selectedIndex, progress } = useCarouselPlayback(emblaApi, autoplayPaused, loadedImages)
  const current = heroSlides[selectedIndex]
  const previousImage = loadedImages.get(emblaApi?.previousScrollSnap() ?? 0)
  const backdrop = previousImage ?? [...loadedImages.values()].find(Boolean)

  function markImageSettled(index: number, source?: string) {
    setLoadedImages(images => new Map(images).set(index, source))
  }

  function previous() {
    progress.set(0)
    emblaApi?.scrollPrev(reduceMotion)
  }

  function next() {
    progress.set(0)
    emblaApi?.scrollNext(reduceMotion)
  }

  return (
    <section
      aria-label="Fotografías destacadas"
      aria-roledescription="carrusel"
      onFocusCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(true)
      }}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false)
        }
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          previous()
        }

        if (event.key === 'ArrowRight') {
          event.preventDefault()
          next()
        }
      }}
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-background pt-28 pb-8"
    >
      <div className="grain pointer-events-none absolute inset-0" />

      {/* Composición editorial */}
      <div className="site-container relative grid flex-1 gap-8 md:grid-cols-2 md:grid-rows-[1fr_auto] md:gap-x-12 lg:gap-x-20">

        {/* Fotografía */}
        <div ref={photoColumnRef} className="min-w-0 md:col-start-2 md:row-start-1 md:row-span-2 md:self-center">

          <div
            ref={emblaRef}
            onPointerEnter={event => {
              if (event.pointerType === 'mouse') setHovered(true)
            }}
            onPointerLeave={event => {
              if (event.pointerType === 'mouse') setHovered(false)
            }}
            style={{ backgroundImage: backdrop ? `url("${backdrop}")` : undefined }}
            className="h-[clamp(340px,58svh,600px)] overflow-hidden bg-background bg-contain bg-center bg-no-repeat md:h-[clamp(420px,72svh,850px)]"
          >
            <div className="flex h-full touch-pan-y">
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.id}
                  aria-hidden={index !== selectedIndex}
                  className="flex h-full min-w-0 flex-[0_0_100%] items-center justify-center"
                >
                  <img
                    src={getHeroPreview(slide.image)}
                    alt={slide.alt}
                    fetchPriority={index === 0 ? 'high' : 'low'}
                    decoding="async"
                    draggable={false}
                    onLoad={event => {
                      const image = event.currentTarget
                      const source = image.currentSrc

                      void image.decode().catch(() => {}).then(() => {
                        if (image.currentSrc === source) markImageSettled(index, source)
                      })
                    }}
                    onError={event => {
                      const image = event.currentTarget

                      if (image.getAttribute('src') !== slide.image) {
                        image.src = slide.image
                      } else {
                        markImageSettled(index)
                      }
                    }}
                    className={`h-full w-full object-contain ${loadedImages.get(index) ? 'bg-background' : 'invisible'}`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Información de la fotografía */}
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4">
            <div aria-live={autoplayPaused ? 'polite' : 'off'} aria-atomic="true" className="min-w-0">
              <motion.div
                key={current.id}
                initial={reduceMotion ? false : { opacity: 0.45, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {current.category}
                </p>

                <p className="mt-2 text-xs text-primary">
                  {current.title}
                </p>
              </motion.div>
            </div>

            <span className="shrink-0 font-mono text-[10px] tracking-widest text-muted">
              FIG. {String(selectedIndex + 1).padStart(3, '0')}
            </span>
          </div>
        </div>

        {/* Texto principal */}
        <div className="relative min-w-0 self-center md:col-start-1 md:row-start-1">
          <div className="mb-8 flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-white" />

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              Portafolio — Ruvik Media
            </p>
          </div>

          <AnimatedHeading
            lines={['Más allá', 'del encuadre.']}
            className="font-heading text-[clamp(3rem,5.6vw,7rem)] leading-[0.95] font-medium tracking-[-0.065em] text-primary"
          />

          <p className="mt-8 text-sm leading-relaxed tracking-wide text-muted md:text-base">
            Fotografía · Video · Perspectiva
          </p>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Una colección de historias, momentos y perspectivas
            a través de una visión personal.
          </p>

          <Link
            to="#trabajos"
            className="group mt-10 inline-flex items-center gap-4 border-b border-border pb-3 text-xs uppercase tracking-widest text-primary transition-colors hover:text-muted"
          >
            Explorar portafolio

            <ArrowDown size={16} className="link-arrow" data-direction="down" aria-hidden="true" />
          </Link>
        </div>

        {/* Controles */}
        <div className="min-w-0 self-end md:col-start-1 md:row-start-2">

          {/* Indicadores */}
          <div className="mb-5 flex gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  progress.set(0)
                  emblaApi?.scrollTo(index, reduceMotion)
                }}
                aria-label={`Mostrar fotografía ${index + 1}`}
                aria-current={
                  index === selectedIndex
                    ? 'true'
                    : undefined
                }
                className="group flex h-6 flex-1 items-center"
              >
                <span
                  aria-hidden="true"
                  className={`relative h-px w-full overflow-hidden transition-colors duration-200 ${
                    index === selectedIndex
                      ? 'bg-white/50'
                      : 'bg-white/20 group-hover:bg-white/60'
                  }`}
                >
                  {index === selectedIndex && (
                    <motion.span
                      style={{ scaleX: reduceMotion ? 1 : progress }}
                      className="absolute inset-0 origin-left bg-white"
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">

            {/* Numeración */}
            <div className="font-mono text-sm tracking-widest">
              {String(selectedIndex + 1).padStart(2, '0')}

              <span className="mx-2 text-muted">/</span>

              <span className="text-muted">
                {String(heroSlides.length).padStart(2, '0')}
              </span>
            </div>

            {/* Botones */}
            <div className="flex items-center gap-3">

              {!reduceMotion && (
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(!playing)
                    if (!playing) setFocused(false)
                  }}
                  aria-label={
                    playing
                      ? 'Pausar carrusel'
                      : 'Reproducir carrusel'
                  }
                  className="press-feedback mr-1 grid size-9 shrink-0 place-items-center text-muted hover:text-white"
                >
                  {playing ? (
                    <Pause size={17} />
                  ) : (
                    <Play size={17} />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={previous}
                aria-label="Fotografía anterior"
                className={arrowButton}
              >
                <ArrowLeft size={19} className="link-arrow" data-direction="left" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Fotografía siguiente"
                className={arrowButton}
              >
                <ArrowRight size={19} className="link-arrow" data-direction="right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Información inferior */}
      <div className="site-container relative mt-10 flex items-center justify-between gap-4 border-t border-border pt-5 font-mono text-[9px] uppercase tracking-widest text-muted">
        <span>Portafolio Creativo</span>

        <span>México — MX</span>
      </div>
    </section>
  )
}
