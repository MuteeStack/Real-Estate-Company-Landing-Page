import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CallToAction() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-content',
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

  return (
    <section ref={sectionRef} className="w-full bg-navy py-24 lg:py-32">
      <div className="cta-content max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <h2 className="font-display text-[36px] md:text-[48px] lg:text-[56px] font-normal text-white leading-[1.15]">
          Ready to Find Your
          <br />
          Perfect Property?
        </h2>
        <p className="font-body text-base lg:text-lg text-white/70 max-w-[520px] mx-auto mt-6">
          Our team of expert agents is ready to guide you through every step of
          your real estate journey.
        </p>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="inline-block mt-10 bg-gold text-navy font-body text-sm font-semibold uppercase tracking-[0.06em] px-10 py-4 rounded-full hover:bg-[#D4B85D] hover:scale-[1.03] transition-all duration-300"
        >
          Schedule a Consultation
        </a>
        <p className="mt-5">
          <a
            href="tel:+15552345678"
            className="font-body text-[15px] text-white/50 hover:underline transition-all duration-300"
          >
            Or call us at (555) 234-5678
          </a>
        </p>
      </div>
    </section>
  )
}
