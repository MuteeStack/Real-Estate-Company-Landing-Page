import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Properties', href: '/#properties' },
  { label: 'Neighborhoods', href: '/#neighborhoods' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Nav click handling is managed by global click listener and react-router routing

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 h-[72px] flex items-center transition-all duration-500 ${
          scrolled ? 'bg-navy/95 backdrop-blur-[12px]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto w-full px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          {/* Logo */}
          <Link
            to="/"
            className="font-body text-sm font-semibold uppercase tracking-[0.12em] text-white"
          >
            PRESTIGE REALTY
          </Link>

          {/* Center nav - desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="font-body text-sm font-normal text-white/85 hover:text-gold transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-2 text-white/85">
              <Phone size={15} />
              <span className="font-body text-sm">(555) 234-5678</span>
            </div>
            <Link
              to="/#contact"
              className="bg-gold text-navy font-body text-[13px] font-semibold uppercase tracking-[0.06em] px-6 py-2.5 rounded-full hover:bg-[#D4B85D] hover:scale-[1.03] transition-all duration-300"
            >
              Schedule Tour
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-navy flex flex-col items-center justify-center gap-8 lg:hidden animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-display text-2xl text-white/85 hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 text-white/85 mt-4">
            <Phone size={15} />
            <span className="font-body text-sm">(555) 234-5678</span>
          </div>
          <Link
            to="/#contact"
            onClick={() => setMobileOpen(false)}
            className="bg-gold text-navy font-body text-sm font-semibold uppercase tracking-[0.06em] px-8 py-3 rounded-full hover:bg-[#D4B85D] transition-all duration-300 mt-4"
          >
            Schedule Tour
          </Link>
        </div>
      )}
    </>
  )
}
