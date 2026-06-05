import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Quote } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'William Sterling',
    role: 'Estate Owner, Beverly Hills',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&q=80',
    quote:
      "Prestige Realty's market insights gave us the confidence to expand our portfolio. Their professionalism is world-class.",
    rating: 5,
  },
  {
    name: 'Eleanor Vance',
    role: 'Tech Executive, Silicon Valley',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&q=80',
    quote:
      'Their attention to detail and understanding of the luxury market is unparalleled. They found us a property that exceeded every expectation.',
    rating: 5,
  },
  {
    name: 'Jonathan Reyes',
    role: 'International Investor',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&q=80',
    quote:
      'From initial consultation to closing, the experience was seamless. They truly understand architectural significance.',
    rating: 5,
  },
  {
    name: 'Sophia Laurent',
    role: 'Architect, Manhattan',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&q=80',
    quote:
      'The level of discretion and expertise provided by the team was exactly what we needed for our cross-border relocation.',
    rating: 5,
  },
  {
    name: 'Marcus Thorne',
    role: 'CEO, Global Equities',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80',
    quote:
      "Unmatched dedication. They didn't just sell us a house; they curated a lifestyle that perfectly aligns with our family's needs.",
    rating: 5,
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonial-left',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
      gsap.fromTo(
        '.testimonial-card',
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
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
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left */}
          <div className="testimonial-left lg:w-[45%] lg:sticky lg:top-32 lg:self-start">
            <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
              CLIENT STORIES
            </p>
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[48px] font-normal text-navy leading-tight mb-6">
              What Our Clients Say
            </h2>
            <p className="font-body text-base text-[#6B7280] leading-[1.7] max-w-[360px]">
              We take pride in building lasting relationships. Here&apos;s what our
              clients have to say about their experience with Prestige Realty.
            </p>
          </div>

          {/* Right */}
          <div className="lg:w-[55%] flex flex-col gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="testimonial-card bg-white rounded-lg p-8 shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-body text-base font-semibold text-navy">
                      {t.name}
                    </p>
                    <p className="font-body text-sm text-[#6B7280]">{t.role}</p>
                  </div>
                  {/* Stars */}
                  <div className="ml-auto flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-gold text-gold"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Quote size={20} className="text-gold/40 flex-shrink-0 mt-1" />
                  <p className="font-body text-base text-[#1A1A1A] leading-[1.7] italic border-l-[3px] border-gold pl-5">
                    {t.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
