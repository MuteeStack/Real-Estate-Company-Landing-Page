import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { Clock, Search, ArrowRight } from 'lucide-react'
import { blogArticles } from '../data/blogData'

const categories = ['All', 'Market Trends', 'Interior Design', 'Investment', 'Technology', 'Landscape', 'Architecture']

export default function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const containerRef = useRef<HTMLDivElement>(null)

  const filtered = blogArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  useEffect(() => {
    // Clean animations for card grid updates
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.grid-blog-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
        }
      )
    }, containerRef)
    return () => ctx.revert()
  }, [selectedCategory, searchTerm])

  return (
    <div className="bg-ivory min-h-screen pt-32 pb-24" ref={containerRef}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-gold mb-3 animate-fade-in">
            PRESTIGE JOURNAL
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-normal text-navy leading-tight mb-4">
            Insights & Perspectives
          </h1>
          <p className="font-body text-base text-[#6B7280]">
            Expert analysis, design inspiration, and investment guides from our team of elite real estate professionals.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 border-b border-gray-200/80 pb-8">
          {/* Categories */}
          <div className="flex gap-2 flex-wrap w-full md:w-auto pb-3 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-body text-xs font-medium uppercase tracking-[0.05em] px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-navy text-white'
                    : 'bg-white text-navy/70 hover:bg-navy/10 border border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full px-5 py-2.5 pl-11 text-navy font-body text-sm placeholder-gray-400 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all duration-300"
            />
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Article Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="grid-blog-card group bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-500 flex flex-col h-full"
              >
                {/* Image */}
                <Link to={`/blog/${article.id}`} className="relative overflow-hidden aspect-[16/10] block">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-navy font-body text-[10px] font-semibold uppercase tracking-[0.08em] px-3 py-1.5 rounded-sm">
                    {article.category}
                  </span>
                </Link>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-gray-400 mb-3">
                      <span className="font-body text-xs">{article.date}</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full" />
                      <span className="font-body text-xs flex items-center gap-1">
                        <Clock size={12} />
                        {article.readTime}
                      </span>
                    </div>

                    <Link to={`/blog/${article.id}`}>
                      <h3 className="font-display text-lg font-medium text-navy mb-3 group-hover:text-gold transition-colors duration-300 leading-snug">
                        {article.title}
                      </h3>
                    </Link>

                    <p className="font-body text-sm text-[#6B7280] leading-[1.7] mb-5 line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${article.id}`}
                    className="inline-flex items-center gap-1 text-gold group/link"
                  >
                    <span className="font-body text-sm font-medium">Read Article</span>
                    <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-lg border border-gray-100 max-w-md mx-auto">
            <p className="font-display text-xl text-navy mb-2">No articles found</p>
            <p className="font-body text-sm text-[#6B7280]">Try adjusting your search query or category filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}
