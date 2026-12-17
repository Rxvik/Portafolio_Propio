import AboutPreview from '../components/AboutPreview'
import FeaturedWorks from '../components/FeaturedWorks'
import HeroCarousel from '../components/HeroCarousel'
import Showreel from '../components/Showreel'
import VisualArchive from '../components/VisualArchive'
import { featuredWorks } from '../data/featuredWorks'
import { aboutMedia, archiveMedia, showreelMedia } from '../data/homeMedia'

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <VisualArchive {...archiveMedia} />
      <FeaturedWorks works={featuredWorks} />
      <Showreel media={showreelMedia} />
      <AboutPreview {...aboutMedia} />
    </>
  )
}
