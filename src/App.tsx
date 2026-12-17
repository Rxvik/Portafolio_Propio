import { useEffect, useRef } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom'
import { MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollControls from './components/ScrollControls'
import WelcomeIntro from './components/WelcomeIntro'
import usePageScroll from './hooks/usePageScroll'
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference'

export default function App() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previousPathname = useRef(pathname)
  const mainRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotionPreference()
  const { scrolled, navbarHidden, showBackToTop, progress } = usePageScroll()

  useEffect(() => {
    const changedPage = previousPathname.current !== pathname
    previousPathname.current = pathname

    if (navigationType === 'PUSH' && hash === '#trabajos') {
      document.getElementById('trabajos')?.focus({ preventScroll: true })
    } else if (changedPage || hash === '#contenido') {
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key, navigationType])

  function backToTop() {
    mainRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col" data-smooth-anchor={navigationType === 'PUSH' && Boolean(hash)}>
        <Link
          to="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-6 focus:z-[70] focus:bg-background focus:px-4 focus:py-3"
        >
          Saltar al contenido
        </Link>

        <Navbar hidden={navbarHidden} scrolled={scrolled} />

        <main id="contenido" ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
          <div key={pathname} className="route-enter" data-anchored={Boolean(hash)}>
            <Outlet />
          </div>
        </main>

        <Footer />

        <ScrollControls progress={progress} showBackToTop={showBackToTop} onBackToTop={backToTop} />
        <WelcomeIntro />
        <ScrollRestoration storageKey="ruvik-scroll-positions" />
      </div>
    </MotionConfig>
  )
}
