import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion() {
  return window.matchMedia(query).matches
}

function subscribe(onChange: () => void) {
  const preference = window.matchMedia(query)
  preference.addEventListener('change', onChange)
  return () => preference.removeEventListener('change', onChange)
}

export function useReducedMotionPreference() {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => true)
}
