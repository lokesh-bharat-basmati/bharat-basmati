import { primaryNavigation } from '../../data/siteRoutes.js'
import ArrowIcon from '../icons/ArrowIcon.jsx'
import './Footer.css'

function FooterLink({ href, children, onNavigate }) {
  return (
    <a href={href} onClick={(event) => onNavigate(event, href)}>
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  )
}

function Footer({ onNavigate }) {
  const exploreLinks = primaryNavigation.filter(({ href }) =>
    ['/', '/about-us', '/products', '/news'].includes(href),
  )
  const helpLinks = primaryNavigation.filter(({ href }) =>
    ['/careers', '/contact', '/support'].includes(href),
  )

  return (
    <footer className="site-footer">
      <div className="footer-invitation">
        <div className="footer-invitation-inner">
          <div className="footer-invitation-copy">
            <p className="eyebrow">Need a hand?</p>
            <h2>We’re here whenever you need us.</h2>
          </div>
          <a
            className="footer-invitation-link"
            href="/support"
            onClick={(event) => onNavigate(event, '/support')}
          >
            Visit support <ArrowIcon />
          </a>
          <span className="footer-sunburst" aria-hidden="true" />
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-main-inner">
          <div className="footer-brand-column">
            <a
              className="footer-brand-link"
              href="/"
              aria-label="Bharat Basmati home"
              onClick={(event) => onNavigate(event, '/')}
            >
              <img
                src="/brand/bharat-basmati-logo.png"
                className="footer-brand-logo"
                alt="Bharat Basmati"
              />
            </a>
            <p>
              A new name for the rice at the heart of every gathering. We’ll be
              at your table soon.
            </p>
            <span className="footer-coming-soon">
              <span aria-hidden="true" />
              Coming soon
            </span>
          </div>

          <nav className="footer-link-column" aria-label="Explore">
            <h3>Explore</h3>
            {exploreLinks.map(({ label, href }) => (
              <FooterLink href={href} key={href} onNavigate={onNavigate}>
                {label}
              </FooterLink>
            ))}
          </nav>

          <nav className="footer-link-column" aria-label="More">
            <h3>More</h3>
            {helpLinks.map(({ label, href }) => (
              <FooterLink href={href} key={href} onNavigate={onNavigate}>
                {label}
              </FooterLink>
            ))}
          </nav>

          <div className="footer-note-column">
            <span className="footer-note-mark" aria-hidden="true">
              <svg viewBox="0 0 24 40" fill="none">
                <path d="M12 37V14m0 9C5 23 2 18 3 11c6 0 10 4 9 12Zm0-5c7 0 10-5 9-12-6 0-10 4-9 12Z" />
              </svg>
            </span>
            <p>For the long lunches, the second helpings and the stories in between.</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>© {new Date().getFullYear()} Bharat Basmati</span>
          <span>Made for the moments we share.</span>
          <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
