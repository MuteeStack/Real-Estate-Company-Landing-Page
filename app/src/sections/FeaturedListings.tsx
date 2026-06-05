import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react'
import { propertyListings } from '../data/propertyData'

gsap.registerPlugin(ScrollTrigger)

const filters = ['All', 'Buy', 'Rent']

export default function FeaturedListings() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [saved, setSaved] = useState<number[]>([])

  const filtered = activeFilter === 'All'
    ? propertyListings
    : propertyListings.filter((p) => p.type === activeFilter.toLowerCase())

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.listing-card',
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

  const toggleSave = (id: number) => {
    setSaved((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  return (
    <section id="properties" ref={sectionRef} className="w-full bg-ivory py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <div>
            <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
              FEATURED LISTINGS
            </p>
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[48px] font-normal text-navy leading-tight">
              Handpicked Properties
            </h2>
          </div>
          {/* Filter tabs */}
          <div className="flex gap-2 flex-wrap mt-6 lg:mt-0">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`font-body text-sm font-medium px-5 py-2 rounded-full transition-all duration-300 ${
                  activeFilter === f
                    ? 'bg-navy text-white'
                    : 'bg-white text-navy/70 hover:bg-navy/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((property) => (
            <div
              key={property.id}
              className="listing-card group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col h-full justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <Link to={`/property/${property.id}`}>
                    <img
                      src={property.image}
                      alt={property.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>
                  {property.badge && (
                    <span className="absolute top-4 left-4 bg-gold text-navy font-body text-[11px] font-semibold uppercase tracking-[0.1em] px-3 py-1.5 rounded-sm">
                      {property.badge}
                    </span>
                  )}
                  <button
                    onClick={() => toggleSave(property.id)}
                    className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-300"
                  >
                    <Heart
                      size={16}
                      className={saved.includes(property.id) ? 'fill-red-500 text-red-500 border-red-500' : 'text-navy'}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <Link to={`/property/${property.id}`}>
                      <h3 className="font-display text-lg font-medium text-navy group-hover:text-gold transition-colors duration-300">
                        {property.name}
                      </h3>
                    </Link>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#6B7280] mb-3">
                    <MapPin size={14} />
                    <span className="font-body text-sm">{property.location}</span>
                  </div>

                  {/* Icons row */}
                  <div className="flex items-center gap-4 mb-4 text-[#6B7280]">
                    <div className="flex items-center gap-1.5">
                      <Bed size={15} />
                      <span className="font-body text-xs">{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath size={15} />
                      <span className="font-body text-xs">{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Square size={15} />
                      <span className="font-body text-xs">{property.sqft} sqft</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-0">
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <p className="font-display text-xl font-normal text-gold">
                    {property.price}
                  </p>
                  <Link
                    to={`/property/${property.id}`}
                    className="font-body text-sm font-medium text-navy hover:text-gold transition-colors duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
