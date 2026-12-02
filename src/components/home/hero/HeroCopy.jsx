import ArrowIcon from '../../icons/ArrowIcon.jsx'

function HeroCopy({ onNavigate }) {
  return (
    <div className="hero-copy">
      <p className="eyebrow hero-copy__eyebrow">A new chapter is coming</p>
      <h1 className="hero-copy__title" id="launch-title">
        Made for the
        <br />
        moments that
        <br />
        <em>bring us home.</em>
      </h1>
      <p className="hero-copy__intro">
        Bharat Basmati is getting ready to join your table. We can’t wait to
        share what we’ve been growing.
      </p>
      <div className="hero-copy__actions">
        <a
          className="button button-primary"
          href="/about-us"
          onClick={(event) => onNavigate(event, '/about-us')}
        >
          Meet Bharat Basmati
          <ArrowIcon />
        </a>
        <span className="hero-copy__status">
          <span className="status-dot" aria-hidden="true" />
          Launching soon
        </span>
      </div>
      <p className="hero-copy__note">Good things are worth gathering for.</p>
    </div>
  )
}

export default HeroCopy
