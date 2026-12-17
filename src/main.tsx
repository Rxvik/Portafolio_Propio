import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider, useLocation } from 'react-router-dom'

import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono/400.css'

import './index.css'
import App from './App.tsx'
import { aboutPath } from './data/team'
import AboutPage from './pages/AboutPage'
import Home from './pages/Home'
import PhotographyPage from './pages/PhotographyPage'
import SectionPage from './pages/SectionPage'

// Give direct visits distinct scroll positions, including visits to anchored URLs.
if (!window.history.state?.key) {
  const key = Math.random().toString(36).slice(2)
  window.history.replaceState({ ...window.history.state, key }, '')
}

function LegacyAboutRedirect() {
  const { search, hash } = useLocation()
  return <Navigate to={{ pathname: aboutPath, search, hash }} replace />
}

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      { index: true, Component: Home },
      {
        path: 'fotografia',
        Component: PhotographyPage,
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
        path: aboutPath,
        Component: AboutPage,
      },
      {
        path: 'sobre-mi',
        Component: LegacyAboutRedirect,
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
