import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Hero from '../sections/Hero'
import Stats from '../sections/Stats'
import FeaturedListings from '../sections/FeaturedListings'
import WhyChooseUs from '../sections/WhyChooseUs'
import HowItWorks from '../sections/HowItWorks'
import ParallaxGallery from '../sections/ParallaxGallery'
import Neighborhoods from '../sections/Neighborhoods'
import MeetTheAgents from '../sections/MeetTheAgents'
import Testimonials from '../sections/Testimonials'
import BlogInsights from '../sections/BlogInsights'
import ContactCTA from '../sections/ContactCTA'
import CallToAction from '../sections/CallToAction'

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      // Small timeout to allow sections to load and trigger standard viewport scroll
      const timer = setTimeout(() => {
        const id = location.hash.replace('#', '')
        const element = document.getElementById(id)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [location])

  return (
    <main className="overflow-hidden">
      <Hero />
      <Stats />
      <FeaturedListings />
      <WhyChooseUs />
      <HowItWorks />
      <ParallaxGallery />
      <Neighborhoods />
      <MeetTheAgents />
      <Testimonials />
      <BlogInsights />
      <ContactCTA />
      <CallToAction />
    </main>
  )
}
