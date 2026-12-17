import { useEffect, useState } from 'react'
import type { UseEmblaCarouselType } from 'embla-carousel-react'
import { useMotionValue } from 'motion/react'

const slideDuration = 6000

export default function useCarouselPlayback(
  emblaApi: UseEmblaCarouselType[1],
  paused: boolean,
  loadedImages: ReadonlyMap<number, string | undefined>,
) {
  const progress = useMotionValue(0)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const imageSettled = loadedImages.has(selectedIndex)

  useEffect(() => {
    if (!emblaApi) return

    function select(api: NonNullable<UseEmblaCarouselType[1]>) {
      progress.set(0)
      setSelectedIndex(api.selectedScrollSnap())
    }

    function reset(api: NonNullable<UseEmblaCarouselType[1]>) {
      setDragging(false)
      select(api)
    }

    const startDrag = () => setDragging(true)
    const endDrag = () => setDragging(false)

    select(emblaApi)
    emblaApi.on('select', select).on('reInit', reset).on('pointerDown', startDrag).on('pointerUp', endDrag)

    return () => {
      emblaApi.off('select', select).off('reInit', reset).off('pointerDown', startDrag).off('pointerUp', endDrag)
    }
  }, [emblaApi, progress])

  useEffect(() => {
    if (!emblaApi || paused || dragging || !imageSettled) return

    let frame = 0
    let lastTime = 0

    const tick = (now: number) => {
      const next = progress.get() + Math.max(0, now - lastTime) / slideDuration
      lastTime = now

      if (next >= 1) {
        progress.set(0)
        emblaApi.scrollNext()
      } else {
        progress.set(next)
      }

      frame = window.requestAnimationFrame(tick)
    }

    function updateVisibility() {
      window.cancelAnimationFrame(frame)

      if (!document.hidden) {
        lastTime = performance.now()
        frame = window.requestAnimationFrame(tick)
      }
    }

    document.addEventListener('visibilitychange', updateVisibility)
    updateVisibility()

    return () => {
      document.removeEventListener('visibilitychange', updateVisibility)
      window.cancelAnimationFrame(frame)
    }
  }, [dragging, emblaApi, imageSettled, paused, progress])

  return { selectedIndex, progress }
}
