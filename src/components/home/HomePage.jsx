import { homeMedia } from '../../data/homeMedia.js'
import DiscoverRiceSection from './discover/DiscoverRiceSection.jsx'
import HeroSection from './hero/HeroSection.jsx'
import MediaCarousel from './media/MediaCarousel.jsx'
import './HomePage.css'

function HomePage({ onNavigate }) {
  return (
    <main className="home-main">
      <HeroSection onNavigate={onNavigate} />
      <DiscoverRiceSection onNavigate={onNavigate} />
      <MediaCarousel items={homeMedia} />
    </main>
  )
}

export default HomePage
