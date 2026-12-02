import { useState } from 'react'
import ArrowIcon from '../../icons/ArrowIcon.jsx'
import MediaCard from './MediaCard.jsx'
import './MediaCarousel.css'

function MediaCarousel({ items }) {
  const [activeSlide, setActiveSlide] = useState(0)

  if (!items.length) return null

  const moveSlide = (direction) => {
    setActiveSlide((current) =>
      Math.max(0, Math.min(items.length - 1, current + direction)),
    )
  }

  return (
    <section
      className="media-carousel"
      aria-labelledby="media-carousel-title"
      aria-roledescription="carousel"
      role="region"
    >
      <div className="media-carousel__inner">
        <div className="media-carousel__heading-copy">
          <p className="eyebrow">Rice, craft &amp; the moments between</p>
          <h2 id="media-carousel-title">A little closer to the grain.</h2>
          <p className="media-carousel__intro">
            Explore our packs and stay close for the films we’re preparing.
          </p>
        </div>

        <div className="media-carousel__stage">
          <div className="media-carousel__viewport" aria-live="polite">
            <div
              className="media-carousel__track"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {items.map((item, index) => (
                <MediaCard
                  key={item.id}
                  item={item}
                  index={index}
                  total={items.length}
                  isActive={index === activeSlide}
                />
              ))}
            </div>
            <button
              type="button"
              className="media-carousel__arrow media-carousel__arrow--previous"
              aria-label="Show previous slide"
              disabled={activeSlide === 0}
              onClick={() => moveSlide(-1)}
            >
              <ArrowIcon />
            </button>
            <button
              type="button"
              className="media-carousel__arrow media-carousel__arrow--next"
              aria-label="Show next slide"
              disabled={activeSlide === items.length - 1}
              onClick={() => moveSlide(1)}
            >
              <ArrowIcon />
            </button>
          </div>
        </div>

        <div className="media-carousel__footer">
          <div className="media-carousel__progress" aria-hidden="true">
            <span>{String(activeSlide + 1).padStart(2, '0')}</span>
            <span className="media-carousel__progress-track">
              <span
                style={{ width: `${((activeSlide + 1) / items.length) * 100}%` }}
              />
            </span>
            <span>{String(items.length).padStart(2, '0')}</span>
          </div>
          <p className="sr-only" aria-live="polite">
            Slide {activeSlide + 1} of {items.length}: {items[activeSlide].title}
          </p>
        </div>
      </div>
    </section>
  )
}

export default MediaCarousel
