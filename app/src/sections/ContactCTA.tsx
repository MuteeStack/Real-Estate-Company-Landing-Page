import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function ContactCTA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-content',
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" ref={sectionRef} className="w-full bg-navy py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="contact-content grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Form */}
          <div>
            <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
              FREE VALUATION
            </p>
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[48px] font-normal text-white leading-tight mb-4">
              Get a Free Property Valuation
            </h2>
            <p className="font-body text-base text-white/60 leading-[1.7] mb-8 max-w-md">
              Discover the true value of your property. Our experts provide
              comprehensive market analysis with no obligation.
            </p>

            {submitted ? (
              <div className="bg-white/10 rounded-lg p-8 text-center">
                <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-gold" />
                </div>
                <h3 className="font-display text-xl text-white mb-2">
                  Request Received
                </h3>
                <p className="font-body text-sm text-white/60">
                  Our team will contact you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-body text-xs uppercase tracking-[0.08em] text-white/50 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50 transition-colors"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-xs uppercase tracking-[0.08em] text-white/50 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50 transition-colors"
                      placeholder="john@email.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-body text-xs uppercase tracking-[0.08em] text-white/50 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50 transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-xs uppercase tracking-[0.08em] text-white/50 mb-2">
                      Property Address
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50 transition-colors"
                      placeholder="100 Beacon St, Boston"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-body text-xs uppercase tracking-[0.08em] text-white/50 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                    placeholder="Tell us about your property..."
                  />
                </div>
                <button
                  type="submit"
                  className="bg-gold text-navy font-body text-sm font-semibold uppercase tracking-[0.06em] px-10 py-4 rounded-full hover:bg-[#D4B85D] hover:scale-[1.03] transition-all duration-300"
                >
                  Request Valuation
                </button>
              </form>
            )}
          </div>

          {/* Right - Office Info */}
          <div className="lg:pl-8">
            <div className="bg-white/5 rounded-xl p-8 mb-8">
              <h3 className="font-display text-xl text-white mb-6">
                Visit Our Office
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-white mb-1">
                      Address
                    </p>
                    <p className="font-body text-sm text-white/60">
                      100 Beacon Street, Suite 400
                      <br />
                      Boston, MA 02116
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-white mb-1">
                      Phone
                    </p>
                    <p className="font-body text-sm text-white/60">
                      (555) 234-5678
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-white mb-1">
                      Email
                    </p>
                    <p className="font-body text-sm text-white/60">
                      info@prestigerealty.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-white mb-1">
                      Office Hours
                    </p>
                    <p className="font-body text-sm text-white/60">
                      Mon - Fri: 9:00 AM - 6:00 PM
                      <br />
                      Sat: 10:00 AM - 4:00 PM
                      <br />
                      Sun: By Appointment
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map embed */}
            <div className="rounded-xl overflow-hidden aspect-video">
              <iframe
                title="Prestige Realty Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.665!2d-71.0703!3d42.3554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e3709a0e8b3a0f%3A0x6e77d6e3e0e3e0e3!2s100%20Beacon%20St%2C%20Boston%2C%20MA%2002116!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
