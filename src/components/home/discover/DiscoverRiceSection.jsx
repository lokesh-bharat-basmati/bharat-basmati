import ArrowIcon from '../../icons/ArrowIcon.jsx'
import './DiscoverRiceSection.css'

function DiscoverRiceSection({ onNavigate }) {
  return (
    <section className="discover-section" aria-labelledby="discover-title">
      <div className="discover-section__inner">
        <div className="discover-section__copy">
          <p className="eyebrow discover-section__eyebrow">Discover our rice</p>
          <h2 id="discover-title">Made for every kind of gathering.</h2>
          <p>
            Take a first look at the Bharat Basmati range and the stories we’re
            getting ready to share.
          </p>
        </div>
        <a
          className="discover-section__link"
          href="/products"
          onClick={(event) => onNavigate(event, '/products')}
        >
          Explore the range <ArrowIcon />
        </a>
        <span className="discover-section__rings" aria-hidden="true" />
      </div>
    </section>
  )
}

export default DiscoverRiceSection
