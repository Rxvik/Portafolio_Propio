import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/400.css'

import './index.css'
import App from './App.tsx'
import Home from './pages/Home'
import SectionPage from './pages/SectionPage'

// Give direct visits distinct scroll positions, including visits to anchored URLs.
if (!window.history.state?.key) {
  const key = Math.random().toString(36).slice(2)
  window.history.replaceState({ ...window.history.state, key }, '')
}

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      { index: true, Component: Home },
      {
        path: 'fotografia',
        element: <SectionPage
          number="01"
          title="Fotografía."
          description="Retratos, naturaleza, productos y distintas formas de observar el mundo."
        />,
      },
      {
        path: 'video',
        element: <SectionPage
          number="02"
          title="Video."
          description="Historias en movimiento, producciones audiovisuales y exploración cinematográfica."
        />,
      },
      {
        path: 'sobre-mi',
        element: <SectionPage
          number="03"
          title="Sobre mí."
          description="Fotografía, creatividad y tecnología desde una perspectiva personal."
        />,
      },
      {
        path: 'contacto',
        element: <SectionPage
          number="04"
          title="Contacto."
          description="Un espacio para nuevas ideas, proyectos y colaboraciones."
        />,
      },
      {
        path: '*',
        element: <SectionPage
          number="404"
          title="Fuera de cuadro."
          description="La página que estás buscando no existe o ha cambiado de ubicación."
        />,
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
