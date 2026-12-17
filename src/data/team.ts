export const aboutPath = '/sobre-nosotros'

export const siteMetadata = {
  title: 'RUVIK MEDIA — Fotografía y producción audiovisual',
  description: 'Portafolio creativo de Rainnier Vera y Adán Martínez. Fotografía y producción audiovisual.',
}

export const aboutMetadata = {
  title: 'Sobre nosotros — RUVIK MEDIA',
  description: 'Conoce a Rainnier Vera y Adán Martínez, el equipo de RUVIK MEDIA dedicado a la fotografía y la producción audiovisual.',
}

export type TeamMemberId = 'rainnier' | 'adan'

interface TeamLink {
  label: string
  href: string
}

interface PortraitAsset {
  src: string
  width: number
  height: number
}

export interface TeamMember {
  id: TeamMemberId
  name: string
  role: string
  biography: readonly string[]
  education?: {
    degree: string
    institution: string
    period: string
  }
  specialties: readonly string[]
  software: readonly string[]
  equipment: readonly string[]
  portrait?: PortraitAsset & { alt: string; preview?: PortraitAsset }
  links?: readonly TeamLink[]
}

export const aboutHeading = ['Dos perspectivas.', 'Una visión compartida.']

export const teamPresentation = [
  'Somos un equipo creativo independiente dedicado a la fotografía y la producción audiovisual. Combinamos nuestras habilidades, experiencias y perspectivas para desarrollar proyectos visuales con identidad propia.',
  'Nos caracteriza la versatilidad, la capacidad de adaptarnos a diferentes proyectos y el compromiso de ofrecer un trabajo profesional, manteniendo una relación cercana y de confianza con quienes colaboran con nosotros.',
]

export const teamMembers: readonly TeamMember[] = [
  {
    id: 'rainnier',
    name: 'Rainnier Vera',
    role: 'Fotografía y producción visual',
    biography: [
      'Con formación en Ingeniería en Sistemas Computacionales por la Universidad de Guanajuato, Rainnier comenzó su trayectoria en la fotografía y la producción audiovisual en abril de 2026.',
      'Su trabajo se centra principalmente en el retrato, la fotografía urbana y la naturaleza, explorando diferentes estilos, composiciones y perspectivas. Ha desarrollado proyectos freelance de fotografía y edición visual, además de colaborar en grabaciones y montaje de sets audiovisuales.',
      'Su formación tecnológica también le ha permitido desarrollar la presencia digital de RUVIK MEDIA mediante herramientas como React y TypeScript.',
    ],
    specialties: ['Retratos', 'Fotografía urbana', 'Naturaleza', 'Edición fotográfica', 'Producción visual'],
    software: ['Adobe Lightroom', 'Adobe Photoshop', 'Adobe Premiere Pro'],
    equipment: ['Fujifilm X-T50', 'Viltrox 35 mm', 'Fujinon 15-45 mm'],
    portrait: {
      src: '/images/about/rainnier.webp',
      width: 4008,
      height: 5152,
      alt: 'Retrato de Rainnier Vera',
      preview: { src: '/images/hero/web/portrait.webp', width: 1494, height: 1920 },
    },
  },
  {
    id: 'adan',
    name: 'Adán Martínez',
    role: 'Producción audiovisual y diseño sonoro',
    biography: [
      'Licenciado en Artes Digitales por la Universidad de Guanajuato, Adán está especializado en producción audiovisual, grabación de audio y diseño sonoro, con experiencia en proyectos de cortometrajes, videojuegos y documentales.',
      'Desde 2025 realiza trabajos de Foley y diseño sonoro en Panaderos Studio, además de desarrollar proyectos independientes de fotografía, video y diseño.',
      'Su experiencia también incluye la gestión de recursos multimedia, la producción de podcasts y la participación en procesos de grabación, dirección y edición audiovisual.',
    ],
    education: {
      degree: 'Licenciatura en Artes Digitales',
      institution: 'Universidad de Guanajuato',
      period: '2020–2024',
    },
    specialties: ['Producción audiovisual', 'Fotografía', 'Grabación de video', 'Grabación de audio', 'Edición de video', 'Diseño sonoro', 'Foley', 'Dirección'],
    software: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop', 'Adobe Illustrator'],
    equipment: ['Sony ZV-E10', 'Lente kit', 'Dos micrófonos DJI', 'Equipo de iluminación variado'],
    portrait: {
      src: '/images/about/adan.webp',
      width: 4008,
      height: 5152,
      alt: 'Retrato de Adán Martínez',
      preview: { src: '/images/about/adan.webp', width: 1494, height: 1920 },
    },
  },
]

export const teamValues = [
  { title: 'Versatilidad', description: 'Exploramos diferentes estilos y posibilidades creativas.' },
  { title: 'Adaptabilidad', description: 'Ajustamos nuestro enfoque a las necesidades de cada proyecto.' },
  { title: 'Confianza', description: 'Construimos relaciones cercanas mediante una comunicación transparente.' },
  { title: 'Profesionalismo', description: 'Cuidamos cada etapa del proceso creativo y de producción.' },
]

export const teamLinks: readonly TeamLink[] = []
