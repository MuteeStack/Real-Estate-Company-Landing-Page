import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MessageSquare, Search, Calendar, CheckCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    icon: MessageSquare,
    title: 'Tell Us Your Needs',
    description:
      'Share your vision, preferences, and requirements with our dedicated team during a personalized consultation.',
  },
  {
    icon: Search,
    title: 'Browse Curated Listings',
    description:
      'We handpick properties that match your criteria, presenting only the finest options that meet our exacting standards.',
  },
  {
    icon: Calendar,
    title: 'Schedule Viewing',
    description:
      'Visit your selected properties at your convenience, accompanied by an expert agent who provides detailed insights.',
  },
  {
    icon: CheckCircle,
    title: 'Close the Deal',
    description:
      'Our team manages all paperwork, negotiations, and legalities, ensuring a smooth and stress-free closing process.',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.step-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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
    <section ref={sectionRef} className="w-full bg-ivory py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
            HOW IT WORKS
          </p>
          <h2 className="font-display text-[28px] md:text-[36px] lg:text-[48px] font-normal text-navy leading-tight">
            Your Path to the Perfect Property
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="step-card relative text-center"
            >
              {/* Connector line - desktop only */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-[1px] bg-gold/30" />
              )}

              {/* Step number & icon */}
              <div className="relative inline-flex items-center justify-center w-20 h-20 mb-6">
                <div className="absolute inset-0 rounded-full border-2 border-gold/20" />
                <div className="absolute -top-1 -right-1 w-7 h-7 bg-gold rounded-full flex items-center justify-center">
                  <span className="font-body text-xs font-semibold text-navy">
                    {index + 1}
                  </span>
                </div>
                <step.icon size={28} strokeWidth={1.5} className="text-gold" />
              </div>

              <h3 className="font-body text-xl font-medium text-navy mb-3">
                {step.title}
              </h3>
              <p className="font-body text-base text-[#6B7280] leading-[1.7]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
