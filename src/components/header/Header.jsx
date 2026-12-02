import { useState } from 'react'
import { primaryNavigation } from '../../data/siteRoutes.js'
import ArrowIcon from '../icons/ArrowIcon.jsx'
import './Header.css'

function BagIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.25 7.25h11.5l.8 9.25H3.45l.8-9.25Z" />
      <path d="M7 7.25V5.5a3 3 0 0 1 6 0v1.75" />
    </svg>
  )
}

function MenuIcon({ open }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      {open ? (
        <path d="m6 6 12 12M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  )
}

function NavigationLinks({ currentPath, onNavigate, onLinkClick }) {
  return primaryNavigation.map((item) => {
    const isCurrent = currentPath === item.href

    return (
      <a
        className={`navigation-link${isCurrent ? ' is-current' : ''}`}
        href={item.href}
        key={item.href}
        aria-current={isCurrent ? 'page' : undefined}
        onClick={(event) => {
          onNavigate(event, item.href)
          onLinkClick?.()
        }}
      >
        {item.label}
      </a>
    )
  })
}

function Header({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navigateAndClose = (event, destination) => {
    onNavigate(event, destination)
    setMenuOpen(false)
  }

  return (
    <header className="site-header" id="top">
      <div className="announcement-bar">
        <div className="announcement-inner">
          <p>
            <span className="announcement-seed" aria-hidden="true" />
            Something beautiful is growing.
          </p>
          <span className="announcement-note">Bharat Basmati · Coming soon</span>
        </div>
      </div>

      <div className="navigation-wrap">
        <div className="navigation-inner">
          <a
            className="brand-link"
            href="/"
            aria-label="Bharat Basmati home"
            onClick={(event) => navigateAndClose(event, '/')}
          >
            <img
              src="/brand/bharat-basmati-logo.png"
              alt="Bharat Basmati"
              className="brand-logo"
            />
          </a>

          <nav className="primary-navigation" aria-label="Main navigation">
            <NavigationLinks
              currentPath={currentPath}
              onNavigate={navigateAndClose}
            />
          </nav>

          <a
            className="shop-link"
            href="/products"
            aria-label="Shop Bharat Basmati rice"
            onClick={(event) => navigateAndClose(event, '/products')}
          >
            <span className="shop-label-desktop">Shop rice</span>
            <span className="shop-label-mobile">Shop</span>
            <BagIcon />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        <div
          className={`mobile-navigation${menuOpen ? ' is-open' : ''}`}
          id="mobile-navigation"
          aria-hidden={!menuOpen}
        >
          <nav aria-label="Mobile navigation">
            <NavigationLinks
              currentPath={currentPath}
              onNavigate={navigateAndClose}
            />
            <a
              className="mobile-shop-link"
              href="/products"
              onClick={(event) => navigateAndClose(event, '/products')}
            >
              Shop rice <ArrowIcon />
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
