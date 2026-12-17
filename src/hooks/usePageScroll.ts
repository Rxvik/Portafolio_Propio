import { useEffect, useState } from 'react'
import { useMotionValue } from 'motion/react'

const NAVBAR_HIDE_OFFSET = 96
const DIRECTION_THRESHOLD = 12
const BACK_TO_TOP_OFFSET = 480

export default function usePageScroll() {
  const progress = useMotionValue(0)
  const [scrollState, setScrollState] = useState({
    scrolled: false,
    navbarHidden: false,
    showBackToTop: false,
  })

  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    let directionPoint = 0
    let navbarHidden = false

    function update() {
      frame = 0
      const maxScroll = Math.max(0, root.scrollHeight - root.clientHeight)
      const position = Math.min(maxScroll, Math.max(0, window.scrollY))
      progress.set(maxScroll > 0 ? position / maxScroll : 0)

      // Measure direction from the last high or low point to ignore small reversals.
      if (position <= NAVBAR_HIDE_OFFSET || position <= directionPoint - DIRECTION_THRESHOLD) {
        navbarHidden = false
        directionPoint = position
      } else if (position >= directionPoint + DIRECTION_THRESHOLD) {
        navbarHidden = true
        directionPoint = position
      }

      directionPoint = navbarHidden
        ? Math.max(directionPoint, position)
        : Math.min(directionPoint, position)

      const scrolled = position > 8
      const backToTopThreshold = Math.max(NAVBAR_HIDE_OFFSET, Math.min(BACK_TO_TOP_OFFSET, maxScroll / 2))
      const showBackToTop = position >= backToTopThreshold
      const nextState = { scrolled, navbarHidden, showBackToTop }

      setScrollState(current => (
        current.scrolled === scrolled &&
        current.navbarHidden === nextState.navbarHidden &&
        current.showBackToTop === showBackToTop
          ? current
          : nextState
      ))
    }

    function scheduleUpdate() {
      if (frame === 0) frame = window.requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.body)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    scheduleUpdate()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [progress])

  return { ...scrollState, progress }
}
