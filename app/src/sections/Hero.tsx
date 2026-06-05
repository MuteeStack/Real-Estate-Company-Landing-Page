import { useEffect, useRef } from 'react'
import { Search, MapPin, Home, DollarSign } from 'lucide-react'
import gsap from 'gsap'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const overlineRef = useRef<HTMLParagraphElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })
    tl.fromTo(overlineRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.4')
      .fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .fromTo(ctaRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo(searchRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
    return () => { tl.kill() }
  }, [])

  return (
    <section ref={heroRef} className="relative w-full h-screen overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/images/interior-1.jpg"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(11, 20, 38, 0.7) 0%, rgba(11, 20, 38, 0.2) 40%, transparent 70%)',
        }}
      />

      {/* Hero content */}
      <div className="absolute bottom-[380px] sm:bottom-[280px] lg:bottom-[160px] left-6 lg:left-12 z-10 max-w-xl">
        <p
          ref={overlineRef}
          className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/70 mb-4 opacity-0"
        >
          LUXURY REAL ESTATE
        </p>
        <h1
          ref={titleRef}
          className="font-display text-[32px] md:text-[42px] lg:text-[64px] font-normal leading-[1.1] tracking-[-0.02em] text-white opacity-0"
          style={{ textShadow: '0 2px 30px rgba(0,0,0,0.5)' }}
        >
          Exceptional Properties,
          <br />
          Extraordinary Living
        </h1>
        <p
          ref={subtitleRef}
          className="font-body text-base lg:text-lg font-light text-white/80 max-w-[480px] mt-5 opacity-0"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
        >
          Curated residences for discerning clients. From historic estates to contemporary penthouses.
        </p>
        <a
          ref={ctaRef}
          href="#properties"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="inline-block mt-6 bg-gold text-navy font-body text-sm font-semibold uppercase tracking-[0.06em] px-9 py-3.5 rounded-full hover:bg-[#D4B85D] hover:scale-[1.03] transition-all duration-300 opacity-0"
        >
          Explore Listings
        </a>
      </div>

      {/* Search panel */}
      <div
        ref={searchRef}
        className="absolute bottom-0 left-0 w-full glass-panel z-10 opacity-0"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex items-stretch gap-4 lg:gap-0">
            {/* Location */}
            <div className="flex-1 lg:pr-6 lg:border-r border-white/10">
              <label className="flex items-center gap-1.5 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 mb-1.5">
                <MapPin size={12} />
                Location
              </label>
              <input
                type="text"
                placeholder="Enter city or neighborhood"
                className="w-full bg-transparent text-white text-[15px] font-body placeholder-white/40 outline-none"
              />
            </div>
            {/* Property Type */}
            <div className="flex-1 lg:px-6 lg:border-r border-white/10">
              <label className="flex items-center gap-1.5 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 mb-1.5">
                <Home size={12} />
                Property Type
              </label>
              <select className="w-full bg-transparent text-white text-[15px] font-body outline-none appearance-none cursor-pointer">
                <option value="" className="text-navy">All Types</option>
                <option value="house" className="text-navy">Single Family</option>
                <option value="condo" className="text-navy">Condominium</option>
                <option value="penthouse" className="text-navy">Penthouse</option>
                <option value="estate" className="text-navy">Estate</option>
              </select>
            </div>
            {/* Price Range */}
            <div className="flex-1 lg:px-6 lg:border-r border-white/10">
              <label className="flex items-center gap-1.5 font-body text-[11px] font-medium uppercase tracking-[0.1em] text-white/50 mb-1.5">
                <DollarSign size={12} />
                Price Range
              </label>
              <select className="w-full bg-transparent text-white text-[15px] font-body outline-none appearance-none cursor-pointer">
                <option value="" className="text-navy">Any Price</option>
                <option value="1m-3m" className="text-navy">$1M - $3M</option>
                <option value="3m-5m" className="text-navy">$3M - $5M</option>
                <option value="5m-10m" className="text-navy">$5M - $10M</option>
                <option value="10m+" className="text-navy">$10M+</option>
              </select>
            </div>
            {/* Search button */}
            <div className="lg:pl-6 flex items-end sm:col-span-2 lg:col-span-1 pt-2 lg:pt-0">
              <button className="w-full lg:w-auto bg-gold text-navy font-body text-sm font-semibold uppercase tracking-[0.06em] px-8 py-3 rounded-full hover:bg-[#D4B85D] hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2">
                <Search size={16} />
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
