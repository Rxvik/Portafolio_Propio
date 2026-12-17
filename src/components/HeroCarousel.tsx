import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  Pause,
  Play,
} from 'lucide-react'
import { heroSlides } from '../data/heroSlides'

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: 35,
    breakpoints: {
      '(prefers-reduced-motion: reduce)': {
        duration: 0,
      },
    },
  })

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const reduceMotion = useReducedMotion()
  const current = heroSlides[selectedIndex]

  useEffect(() => {
    if (!emblaApi) return

    const update = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    update()

    emblaApi.on('select', update)
    emblaApi.on('reInit', update)

    return () => {
      emblaApi.off('select', update)
      emblaApi.off('reInit', update)
    }
  }, [emblaApi])

  useEffect(() => {
    if (
      !emblaApi ||
      !playing ||
      hovered ||
      focused ||
      reduceMotion
    ) return

    const interval = window.setInterval(() => {
      if (!document.hidden) {
        emblaApi.scrollNext()
      }
    }, 6000)

    return () => window.clearInterval(interval)
  }, [
    emblaApi,
    playing,
    hovered,
    focused,
    reduceMotion,
    selectedIndex,
  ])

  const previous = () => {
    emblaApi?.scrollPrev(Boolean(reduceMotion))
  }

  const next = () => {
    emblaApi?.scrollNext(Boolean(reduceMotion))
  }

  return (
    <section
      aria-label="Fotografías destacadas"
      aria-roledescription="carrusel"
      onFocusCapture={() => setFocused(true)}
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
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-background px-6 pt-28 pb-8 md:px-14 lg:px-20"
    >
      <div className="grain pointer-events-none absolute inset-0" />

      {/* Composición editorial */}
      <div className="relative mx-auto grid w-full max-w-400 flex-1 gap-8 md:grid-cols-2 md:grid-rows-[1fr_auto] md:gap-x-12 lg:gap-x-20">

        {/* Fotografía */}
        <div className="min-w-0 md:col-start-2 md:row-start-1 md:row-span-2 md:self-center">

          <div
            ref={emblaRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="h-[clamp(340px,58svh,600px)] overflow-hidden bg-background md:h-[clamp(420px,72svh,850px)]"
          >
            <div className="flex h-full touch-pan-y">
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.id}
                  aria-hidden={index !== selectedIndex}
                  className="flex h-full min-w-0 flex-[0_0_100%] items-center justify-center"
                >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    draggable={false}
                    onError={event => {
                      event.currentTarget.style.visibility = 'hidden'
                    }}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Información de la fotografía */}
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4">

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 5,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: reduceMotion ? 0 : -5,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.2,
                }}
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  {current.category}
                </p>

                <p className="mt-2 text-xs text-primary">
                  {current.title}
                </p>
              </motion.div>
            </AnimatePresence>

            <span className="shrink-0 font-mono text-[10px] tracking-widest text-muted">
              FIG. {String(selectedIndex + 1).padStart(3, '0')}
            </span>
          </div>
        </div>

        {/* Texto principal */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="relative min-w-0 self-center md:col-start-1 md:row-start-1"
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-white" />

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              Portafolio — Ruvik Media
            </p>
          </div>

          <h1 className="font-heading text-[clamp(3rem,5.6vw,7rem)] leading-[0.95] font-medium tracking-[-0.065em] text-primary">
            Más allá
            <br />
            del encuadre.
          </h1>

          <p className="mt-8 text-sm leading-relaxed tracking-wide text-muted md:text-base">
            Fotografía · Video · Perspectiva
          </p>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Una colección de historias, momentos y perspectivas
            a través de una visión personal.
          </p>

          <a
            href="#trabajos"
            className="mt-10 inline-flex items-center gap-4 border-b border-border pb-3 text-xs uppercase tracking-widest text-primary transition-colors hover:text-muted"
          >
            Explorar portafolio

            <ArrowDown size={16} />
          </a>
        </motion.div>

        {/* Controles */}
        <div className="min-w-0 self-end md:col-start-1 md:row-start-2">

          {/* Indicadores */}
          <div className="mb-5 flex gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  emblaApi?.scrollTo(
                    index,
                    Boolean(reduceMotion),
                  )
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
                  className={`h-px w-full transition-colors duration-300 ${
                    index === selectedIndex
                      ? 'bg-white'
                      : 'bg-white/20 group-hover:bg-white/60'
                  }`}
                />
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
                    setPlaying(value => !value)
                  }}
                  aria-label={
                    playing
                      ? 'Pausar carrusel'
                      : 'Reproducir carrusel'
                  }
                  className="mr-1 p-2 text-muted transition-colors hover:text-white"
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
                className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-black md:size-12"
              >
                <ArrowLeft size={19} />
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Fotografía siguiente"
                className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-black md:size-12"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Información inferior */}
      <div className="relative mx-auto mt-10 flex w-full max-w-400 items-center justify-between gap-4 border-t border-border pt-5 font-mono text-[9px] uppercase tracking-widest text-muted">
        <span>Portafolio Creativo</span>

        <span>México — MX</span>
      </div>
    </section>
  )
}