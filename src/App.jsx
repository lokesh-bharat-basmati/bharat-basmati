import { useEffect, useState } from 'react'
import Header from './components/header/Header.jsx'
import Footer from './components/footer/Footer.jsx'
import HomePage from './components/home/HomePage.jsx'
import EnquiryWidget from './components/enquiry-widget/EnquiryWidget.jsx'
import PagePlaceholder from './components/pages/PagePlaceholder.jsx'
import { pageContent } from './data/siteRoutes.js'
import './App.css'

function getPage(pathname) {
  return pageContent[pathname] ?? {
    title: 'Page not found',
    description: 'This page could not be found.',
  }
}

function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const page = getPage(pathname)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (event, destination) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()
    if (destination !== window.location.pathname) {
      window.history.pushState({}, '', destination)
      setPathname(destination)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="site-shell">
      <Header currentPath={pathname} onNavigate={navigate} />
      {pathname === '/' ? (
        <HomePage onNavigate={navigate} />
      ) : (
        <PagePlaceholder page={page} onNavigate={navigate} />
      )}
      <Footer onNavigate={navigate} />
      {pathname === '/' && <EnquiryWidget />}
    </div>
  )
}

export default App
