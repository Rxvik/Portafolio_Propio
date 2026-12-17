import { useState } from 'react'
import type { PortfolioPhoto } from '../data/featuredWorks'
import PhotoCard from './PhotoCard'
import PhotoLightbox from './PhotoLightbox'
import Reveal from './Reveal'

const placements = [
  'md:col-span-7',
  'ml-auto w-[86%] md:col-span-4 md:col-start-9 md:mt-16 md:w-full lg:mt-24',
  'w-[88%] md:col-span-4 md:col-start-2 md:mt-12 md:w-full lg:mt-20',
  'ml-auto w-[92%] md:col-span-5 md:col-start-7 md:w-full',
  'w-[92%] md:col-span-5 md:w-full',
  'ml-auto w-[86%] md:col-span-4 md:col-start-8 md:mt-16 md:w-full lg:mt-24',
]

interface PhotoGridProps {
  photos: readonly PortfolioPhoto[]
  editorial?: boolean
}

export default function PhotoGrid({ photos, editorial }: PhotoGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  return (
    <>
      <div className={`grid items-start gap-x-6 gap-y-12 lg:gap-x-8 ${
        editorial ? 'md:grid-cols-12 md:gap-y-16 lg:gap-y-24' : 'sm:grid-cols-2 lg:grid-cols-3'
      }`}>
        {photos.map((photo, index) => (
          <Reveal
            key={photo.id}
            delay={editorial ? (index % 2) * 0.07 : 0}
            className={`min-w-0 ${editorial ? placements[index % placements.length] : ''}`}
          >
            <PhotoCard photo={photo} onOpen={() => setSelectedIndex(index)} />
          </Reveal>
        ))}
      </div>

      <PhotoLightbox photos={photos} index={selectedIndex} onNavigate={setSelectedIndex} onClose={() => setSelectedIndex(null)} />
    </>
  )
}
