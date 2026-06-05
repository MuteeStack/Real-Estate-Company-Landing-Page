import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X, ZoomIn, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const galleryImages = [
  { src: '/images/interior-1.jpg', label: 'Grand Living Room', category: 'Interior', propertyId: 1 },
  { src: '/images/exterior-1.jpg', label: 'Modern Estate Exterior', category: 'Exterior', propertyId: 1 },
  { src: '/images/interior-2.jpg', label: 'Designer Kitchen', category: 'Interior', propertyId: 1 },
  { src: '/images/property-1.jpg', label: 'Beachfront Villa', category: 'Property', propertyId: 1 },
  { src: '/images/interior-3.jpg', label: 'Master Suite', category: 'Interior', propertyId: 2 },
  { src: '/images/property-2.jpg', label: 'Mountain Retreat', category: 'Property', propertyId: 2 },
  { src: '/images/exterior-2.jpg', label: 'Waterfront Mansion', category: 'Exterior', propertyId: 2 },
  { src: '/images/interior-4.jpg', label: 'Private Study', category: 'Interior', propertyId: 2 },
  { src: '/images/property-3.jpg', label: 'Countryside Estate', category: 'Property', propertyId: 3 },
  { src: '/images/property-4.jpg', label: 'Penthouse View', category: 'Property', propertyId: 4 },
  { src: '/images/property-5.jpg', label: 'Garden Residence', category: 'Property', propertyId: 5 },
  { src: '/images/property-6.jpg', label: 'Harbor House', category: 'Property', propertyId: 6 },
]

export default function ParallaxGallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const [lightboxImage, setLightboxImage] = useState<{ src: string; label: string; propertyId?: number } | null>(null)
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'Interior', 'Exterior', 'Property']
  const filteredImages = activeFilter === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeFilter)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
            },
          }
        )
      }

      // Gallery items stagger
      gsap.fromTo(
        '.gallery-item',
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 85%',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [activeFilter])

  // Close lightbox on escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  return (
    <>
      <section
        ref={sectionRef}
        className="relative w-full bg-navy py-24 lg:py-32 overflow-hidden"
      >
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          {/* Header */}
          <div ref={headingRef} className="text-center mb-14">
            <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
              OUR PORTFOLIO
            </p>
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[56px] font-normal text-white leading-tight mb-4">
              Immerse Yourself
            </h2>
            <p className="font-body text-base lg:text-lg text-white/50 max-w-md mx-auto">
              Explore our collection of extraordinary residences and exceptional spaces
            </p>

            {/* Filter tabs */}
            <div className="flex justify-center mt-10">
              <div className="inline-flex items-center gap-1 bg-white/5 backdrop-blur-md p-1.5 rounded-full border border-white/10 flex-wrap justify-center">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`font-body text-[11px] font-semibold uppercase tracking-[0.1em] px-6 py-2.5 rounded-full transition-all duration-300 ${
                      activeFilter === filter
                        ? 'bg-gold text-navy shadow-[0_2px_10px_rgba(201,168,76,0.3)]'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery grid - Masonry-like layout */}
          <div className="gallery-grid columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredImages.map((image, index) => (
              <div
                key={`${image.src}-${activeFilter}`}
                className="gallery-item group relative overflow-hidden rounded-xl cursor-pointer break-inside-avoid"
                onClick={() => setLightboxImage(image)}
              >
                <div className={`overflow-hidden ${
                  index % 5 === 0 ? 'aspect-[4/5]' :
                  index % 5 === 1 ? 'aspect-[3/2]' :
                  index % 5 === 2 ? 'aspect-square' :
                  index % 5 === 3 ? 'aspect-[3/4]' :
                  'aspect-[4/3]'
                }`}>
                  <img
                    src={image.src}
                    alt={image.label}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Always-on overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-100 flex flex-col justify-end p-5 pointer-events-none">
                  <div className="transform translate-y-0 transition-transform duration-500 pointer-events-auto">
                    <span className="inline-block font-body text-[10px] font-medium uppercase tracking-[0.12em] text-gold mb-1.5">
                      {image.category}
                    </span>
                    <p className="font-display text-lg text-white leading-tight mb-2">
                      {image.label}
                    </p>
                    <Link
                      to={`/property/${image.propertyId}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-body text-[11px] uppercase tracking-[0.1em] text-white/80 hover:text-gold transition-colors"
                    >
                      View Details <ArrowRight size={12} />
                    </Link>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 scale-75 group-hover:scale-100">
                    <ZoomIn size={16} className="text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxImage(null)}
          style={{ animation: 'fadeIn 0.3s ease-out' }}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <X size={20} className="text-white" />
          </button>
          <div
            className="max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'scaleIn 0.3s ease-out' }}
          >
            <img
              src={lightboxImage.src}
              alt={lightboxImage.label}
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div className="flex flex-col items-center mt-5">
              <p className="font-display text-lg text-white text-center mb-4">
                {lightboxImage.label}
              </p>
              {lightboxImage.propertyId && (
                <Link
                  to={`/property/${lightboxImage.propertyId}`}
                  className="bg-gold text-navy font-body text-[11px] font-semibold uppercase tracking-[0.06em] px-6 py-2.5 rounded-full hover:bg-[#D4B85D] hover:scale-[1.03] transition-all duration-300 shadow-lg"
                >
                  View Property Details
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  )
}
