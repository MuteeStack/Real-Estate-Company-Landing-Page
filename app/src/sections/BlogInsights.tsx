import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock, ArrowRight } from 'lucide-react'
import { blogArticles } from '../data/blogData'

gsap.registerPlugin(ScrollTrigger)

export default function BlogInsights() {
  const sectionRef = useRef<HTMLDivElement>(null)
  
  // Show only first 3 articles on the homepage
  const articlesToShow = blogArticles.slice(0, 3)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blog-card',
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
    <section id="blog" ref={sectionRef} className="w-full bg-white py-24 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16">
          <div>
            <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-gold mb-3">
              MARKET INSIGHTS
            </p>
            <h2 className="font-display text-[28px] md:text-[36px] lg:text-[48px] font-normal text-navy leading-tight">
              Latest from Our Blog
            </h2>
          </div>
          <Link
            to="/blog"
            className="hidden lg:flex items-center gap-2 text-gold font-body text-sm font-medium hover:gap-3 transition-all duration-300 mt-4 lg:mt-0"
          >
            View All Articles
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articlesToShow.map((article) => (
            <Link
              key={article.id}
              to={`/blog/${article.id}`}
              className="blog-card group cursor-pointer block text-left"
            >
              <article>
                <div className="relative overflow-hidden rounded-lg aspect-[16/10] mb-5">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-navy font-body text-[11px] font-semibold uppercase tracking-[0.08em] px-3 py-1.5 rounded-sm">
                    {article.category}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[#6B7280] mb-3">
                  <span className="font-body text-xs">{article.date}</span>
                  <span className="w-1 h-1 bg-[#6B7280] rounded-full" />
                  <span className="font-body text-xs flex items-center gap-1">
                    <Clock size={12} />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="font-display text-lg font-medium text-navy mb-3 group-hover:text-gold transition-colors duration-300 leading-snug">
                  {article.title}
                </h3>

                <p className="font-body text-sm text-[#6B7280] leading-[1.7] mb-4">
                  {article.excerpt}
                </p>

                <div className="flex items-center gap-1 text-gold">
                  <span className="font-body text-sm font-medium">Read More</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Mobile view all link */}
        <div className="lg:hidden mt-8 text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-gold font-body text-sm font-medium"
          >
            View All Articles
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

