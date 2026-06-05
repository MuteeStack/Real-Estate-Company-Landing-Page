import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Building2, TrendingUp, Scale, Video } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Building2,
    title: 'Expert Agents',
    description:
      'Our seasoned agents bring decades of combined experience in luxury real estate, ensuring you receive expert guidance at every step of your property journey.',
  },
  {
    icon: TrendingUp,
    title: 'Market Analysis',
    description:
      'Comprehensive valuations and market trend insights powered by proprietary data analytics to inform your real estate decisions with confidence.',
  },
  {
    icon: Scale,
    title: 'Legal Support',
    description:
      'In-house legal team handles contracts, negotiations, and due diligence, ensuring a seamless and secure transaction process from start to finish.',
  },
  {
    icon: Video,
    title: 'Virtual Tours Available',
    description:
      'Experience properties from anywhere with immersive 3D virtual tours, high-definition photography, and detailed floor plans for every listing.',
  },
]

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="w-full bg-white py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
            WHY CHOOSE US
          </p>
          <h2 className="font-display text-[28px] md:text-[36px] lg:text-[48px] font-normal text-navy leading-tight">
            A Full-Service Experience
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="service-card bg-[#FAFAFA] rounded-lg p-10 lg:p-12 text-center hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-400"
            >
              <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center">
                <service.icon size={42} strokeWidth={1.2} className="text-gold" />
              </div>
              <h3 className="font-body text-xl font-medium text-navy mb-4">
                {service.title}
              </h3>
              <p className="font-body text-base text-[#6B7280] leading-[1.7]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
