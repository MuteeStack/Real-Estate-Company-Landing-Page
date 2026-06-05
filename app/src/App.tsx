import { useEffect } from 'react'
import { Routes, Route } from 'react-router'
import Navbar from './sections/Navbar'
import Footer from './sections/Footer'
import Home from './pages/Home'
import BlogsPage from './pages/BlogsPage'
import BlogDetail from './pages/BlogDetail'
import PropertyDetail from './pages/PropertyDetail'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  useEffect(() => {
    // Smooth scroll for anchor links containing hashes, supporting cross-page routes
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a[href*="#"]') // Matches hrefs containing hashes like "/#properties" or "#properties"
      if (anchor) {
        const href = anchor.getAttribute('href')
        if (href) {
          const hashIndex = href.indexOf('#')
          if (hashIndex !== -1) {
            const hash = href.substring(hashIndex) // e.g. "#properties"
            if (hash && hash !== '#') {
              const el = document.querySelector(hash)
              if (el) {
                e.preventDefault()
                // Update URL without reloading page if hash changed
                if (window.location.hash !== hash) {
                  window.history.pushState(null, '', hash)
                }
                el.scrollIntoView({ behavior: 'smooth' })
              }
            }
          }
        }
      }
    }
    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  return (
    <div className="min-h-screen bg-ivory text-navy flex flex-col justify-between">
      <ScrollToTop />
      <Navbar />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogsPage />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/property/:id" element={<PropertyDetail />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
