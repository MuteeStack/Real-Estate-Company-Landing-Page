import { Link } from 'react-router'
import { Instagram, Linkedin, Facebook } from 'lucide-react'

const quickLinks = [
  { label: 'Properties', href: '/#properties' },
  { label: 'Neighborhoods', href: '/#neighborhoods' },
  { label: 'About', href: '/#about' },
  { label: 'Blog', href: '/blog' },
]

const contactInfo = [
  '100 Beacon Street, Suite 400',
  'Boston, MA 02116',
  '(555) 234-5678',
  'info@prestigerealty.com',
]

export default function Footer() {
  // Anchor clicking is handled by the global click handler in App.tsx

  return (
    <footer className="w-full bg-navy border-t border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-20 pb-10">
        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          {/* Logo & tagline */}
          <div>
            <Link
              to="/"
              className="font-body text-sm font-semibold uppercase tracking-[0.12em] text-white inline-block mb-4"
            >
              PRESTIGE REALTY
            </Link>
            <p className="font-body text-sm text-white/60 leading-[1.7]">
              Defining Luxury Real Estate Since 1987. Curating extraordinary
              properties for discerning clients worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-white mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-white/60 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-white mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              {contactInfo.map((item, i) => (
                <li
                  key={i}
                  className="font-body text-sm text-white/60"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-white mb-5">
              Follow Us
            </h4>
            <div className="flex gap-3 mb-8">
              <a
                href="#"
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 text-white/60"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 text-white/60"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300 text-white/60"
              >
                <Facebook size={18} />
              </a>
            </div>

            <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-white mb-3">
              Newsletter
            </h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50"
              />
              <button className="bg-gold text-navy font-body text-xs font-semibold uppercase tracking-[0.06em] px-4 py-2 rounded-lg hover:bg-[#D4B85D] transition-colors duration-300">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="border-t border-white/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-white/40">
            &copy; 2026 Prestige Realty. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="font-body text-sm text-white/40 hover:text-gold transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-body text-sm text-white/40 hover:text-gold transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
