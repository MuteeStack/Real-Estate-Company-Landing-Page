import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, Mail } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const agents = [
  {
    name: 'Michael Chen',
    title: 'Senior Partner',
    specialization: 'Luxury Estates',
    experience: '22 Years',
    image: '/images/avatar-1.jpg',
    phone: '(555) 234-5681',
    email: 'm.chen@prestige.com',
  },
  {
    name: 'Robert Whitfield',
    title: 'Managing Director',
    specialization: 'Investment Properties',
    experience: '30 Years',
    image: '/images/avatar-2.jpg',
    phone: '(555) 234-5682',
    email: 'r.whitfield@prestige.com',
  },
  {
    name: 'Andrew Torres',
    title: 'Lead Agent',
    specialization: 'Waterfront Homes',
    experience: '15 Years',
    image: '/images/avatar-3.jpg',
    phone: '(555) 234-5683',
    email: 'a.torres@prestige.com',
  },
  {
    name: 'James Harrison',
    title: 'Senior Agent',
    specialization: 'Commercial Real Estate',
    experience: '18 Years',
    image: '/images/avatar-4.jpg',
    phone: '(555) 234-5684',
    email: 'j.harrison@prestige.com',
  },
]

export default function MeetTheAgents() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.agent-card',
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
    <section id="about" ref={sectionRef} className="w-full bg-ivory py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
            OUR TEAM
          </p>
          <h2 className="font-display text-[28px] md:text-[36px] lg:text-[48px] font-normal text-navy leading-tight">
            Meet the Agents
          </h2>
        </div>

        {/* Agents grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className="agent-card bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-500"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-medium text-navy mb-1">
                  {agent.name}
                </h3>
                <p className="font-body text-sm text-gold font-medium mb-1">
                  {agent.title}
                </p>
                <p className="font-body text-xs text-[#6B7280] mb-1">
                  {agent.specialization}
                </p>
                <p className="font-body text-xs text-[#6B7280] mb-4">
                  {agent.experience} Experience
                </p>
                <div className="flex gap-3">
                  <a
                    href={`tel:${agent.phone}`}
                    className="w-9 h-9 bg-navy/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-colors duration-300"
                  >
                    <Phone size={14} />
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="w-9 h-9 bg-navy/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-colors duration-300"
                  >
                    <Mail size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
