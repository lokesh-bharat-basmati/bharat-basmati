import HeroCopy from './HeroCopy.jsx'
import FieldNote from './FieldNote.jsx'
import HeroImageCard from './HeroImageCard.jsx'
import './HeroSection.css'

function HeroSection({ onNavigate }) {
  return (
    <>
      <section className="hero-section" aria-labelledby="launch-title">
        <HeroCopy onNavigate={onNavigate} />
        <HeroImageCard />
      </section>
      <FieldNote />
    </>
  )
}

export default HeroSection
