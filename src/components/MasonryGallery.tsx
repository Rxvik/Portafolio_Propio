import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import type { PortfolioPhoto } from '../data/featuredWorks'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import PhotoCard from './PhotoCard'

interface MasonryGalleryProps {
  photos: readonly PortfolioPhoto[]
  onOpen: (index: number) => void
}

export default function MasonryGallery({ photos, onOpen }: MasonryGalleryProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const reduceMotion = useReducedMotionPreference()
  const [metrics, setMetrics] = useState({ width: 0, columns: 1, gap: 0 })

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return

    function measure() {
      if (!list) return

      const styles = getComputedStyle(list)
      const width = list.getBoundingClientRect().width
      const columns = Number(styles.getPropertyValue('--gallery-columns')) || 1
      const gap = Number.parseFloat(styles.columnGap) || 0

      setMetrics(previous => previous.width === width && previous.columns === columns && previous.gap === gap
        ? previous
        : { width, columns, gap })
    }

    const observer = new ResizeObserver(measure)
    observer.observe(list)
    measure()
    return () => observer.disconnect()
  }, [])

  const { width, columns, gap } = metrics
  const columnWidth = (width - gap * (columns - 1)) / columns
  const heights = Array<number>(columns).fill(0)
  const positions = photos.map(photo => {
    // Place each item at the highest available point, breaking ties from left to right.
    const top = Math.min(...heights)
    const column = heights.indexOf(top)
    heights[column] += columnWidth * photo.height / photo.width + gap
    return { top, insetInlineStart: column * (columnWidth + gap), width: columnWidth }
  })

  return (
    <ul
      ref={listRef}
      role="list"
      className="relative grid grid-cols-[repeat(var(--gallery-columns),minmax(0,1fr))] gap-4 [--gallery-columns:1] min-[480px]:[--gallery-columns:2] md:gap-5 lg:[--gallery-columns:3] xl:[--gallery-columns:4]"
      style={width ? { height: Math.max(0, Math.max(...heights) - gap) } : undefined}
    >
      {photos.map((photo, index) => (
        <motion.li
          key={photo.id}
          layout={reduceMotion ? false : 'position'}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
          className={width ? 'absolute min-w-0' : 'min-w-0'}
          style={width ? positions[index] : undefined}
        >
          <PhotoCard photo={photo} onOpen={() => onOpen(index)} overlay />
        </motion.li>
      ))}
    </ul>
  )
}
