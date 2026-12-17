import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../hooks/useReducedMotionPreference'

const sessionKey = 'ruvik-welcome-seen'

function shouldShowIntro() {
  if (prefersReducedMotion()) return false

  try {
    return window.sessionStorage.getItem(sessionKey) === null
  } catch {
    return false
  }
}

export default function WelcomeIntro() {
  const [visible, setVisible] = useState(shouldShowIntro)

  useEffect(() => {
    if (!visible) return

    try {
      window.sessionStorage.setItem(sessionKey, 'true')
    } catch {
      // The intro can still finish when browser storage is unavailable.
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className="welcome-intro pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-black"
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setVisible(false)
      }}
    >
      <span className="welcome-wordmark whitespace-nowrap font-heading text-[clamp(1.25rem,5vw,2rem)] font-bold tracking-[0.25em] text-white">
        RUVIK MEDIA
      </span>
    </div>
  )
}
