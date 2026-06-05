import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const neighborhoods = [
  {
    name: 'Downtown',
    description: 'Urban sophistication with penthouses and luxury condos steps from world-class dining and entertainment.',
    image: '/images/property-2.jpg',
    listingCount: 24,
  },
  {
    name: 'Suburbs',
    description: 'Family-friendly estates with spacious grounds, top-rated schools, and a welcoming community atmosphere.',
    image: '/images/property-1.jpg',
    listingCount: 18,
  },
  {
    name: 'Waterfront',
    description: 'Breathtaking coastal properties with private docks, panoramic ocean views, and exclusive beach access.',
    image: '/images/property-3.jpg',
    listingCount: 12,
  },
  {
    name: 'Golf Community',
    description: 'Premium homes overlooking manicured fairways, clubhouses, and resort-style amenities.',
    image: '/images/exterior-1.jpg',
    listingCount: 9,
  },
]

export default function Neighborhoods() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.neighborhood-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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

  return (
    <section id="neighborhoods" ref={sectionRef} className="w-full bg-white py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
            NEIGHBORHOODS
          </p>
          <h2 className="font-display text-[28px] md:text-[36px] lg:text-[48px] font-normal text-navy leading-tight">
            Explore Premier Locations
          </h2>
        </div>

        {/* Map placeholder + cards */}
        <div className="relative mb-12 rounded-xl overflow-hidden bg-navy/5 aspect-[21/9]">
          <img
            src="/images/exterior-1.jpg"
            alt="Map overview"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={40} className="text-gold mx-auto mb-3" />
              <p className="font-display text-xl text-navy">Interactive Map</p>
              <p className="font-body text-sm text-[#6B7280]">Explore properties by location</p>
            </div>
          </div>
        </div>

        {/* Neighborhood cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {neighborhoods.map((n) => (
            <a
              key={n.name}
              href="#properties"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="neighborhood-card group cursor-pointer block"
            >
              <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-4">
                <img
                  src={n.image}
                  alt={n.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-xl text-white mb-1">{n.name}</h3>
                  <p className="font-body text-xs text-white/70">{n.listingCount} Listings</p>
                </div>
              </div>
              <p className="font-body text-sm text-[#6B7280] leading-[1.6] mb-3">
                {n.description}
              </p>
              <div className="flex items-center gap-1 text-gold group-hover:gap-2 transition-all duration-300">
                <span className="font-body text-sm font-medium">Explore</span>
                <ArrowRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
