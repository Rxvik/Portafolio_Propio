import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import SectionPage from './pages/SectionPage'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/fotografia"
              element={
                <SectionPage
                  number="01"
                  title="Fotografía."
                  description="Retratos, naturaleza, productos, fotografía urbana y distintas formas de observar el mundo."
                />
              }
            />

            <Route
              path="/video"
              element={
                <SectionPage
                  number="02"
                  title="Video."
                  description="Historias en movimiento, producciones audiovisuales y exploración cinematográfica."
                />
              }
            />

            <Route
              path="/sobre-mi"
              element={
                <SectionPage
                  number="03"
                  title="Sobre mí."
                  description="Fotografía, creatividad y tecnología desde una perspectiva personal."
                />
              }
            />

            <Route
              path="/contacto"
              element={
                <SectionPage
                  number="04"
                  title="Contacto."
                  description="Un espacio para nuevas ideas, proyectos y colaboraciones."
                />
              }
            />

            <Route
              path="*"
              element={
                <SectionPage
                  number="404"
                  title="Fuera de cuadro."
                  description="La página que estás buscando no existe o ha cambiado de ubicación."
                />
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}