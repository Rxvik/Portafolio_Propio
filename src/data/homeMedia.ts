import { portfolioPhotos, type PortfolioPhoto } from './featuredWorks'

export interface ArchiveEntry {
  title: string
  description: string
  to: string
  cover: PortfolioPhoto
  objectPosition?: string
  previewSrc?: string
}

interface Captions {
  src: string
  label: string
  srcLang: string
}

export interface ShowreelMedia {
  poster: PortfolioPhoto
  objectPosition?: string
  video?: {
    src: string
    captions?: Captions
  }
}

export const archiveMedia: { photography: ArchiveEntry; video: ArchiveEntry } = {
  photography: {
    title: 'Fotografía',
    description: 'Retratos, naturaleza, productos y momentos cotidianos.',
    to: '/fotografia',
    cover: portfolioPhotos.portrait,
  },
  video: {
    title: 'Video',
    description: 'Historias en movimiento y experiencias audiovisuales.',
    to: '/video',
    cover: portfolioPhotos.ring,
    objectPosition: 'center 82%',
  },
}

export const showreelMedia: ShowreelMedia = {
  poster: portfolioPhotos.boxers,
  objectPosition: 'center 45%',
}

export const aboutMedia: { portrait?: PortfolioPhoto } = {}
