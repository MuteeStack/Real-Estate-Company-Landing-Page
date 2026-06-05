import { useParams, Link } from 'react-router'
import { Clock, ArrowLeft, ArrowRight, Share2, Facebook, Linkedin, Check } from 'lucide-react'
import { useState } from 'react'
import { blogArticles } from '../data/blogData'

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>()
  const article = blogArticles.find((a) => a.id === Number(id))
  const [subscribed, setSubscribed] = useState(false)
  const [copiedShare, setCopiedShare] = useState(false)

  if (!article) {
    return (
      <div className="bg-ivory min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center bg-white p-12 rounded-lg shadow-sm border border-gray-100 max-w-md">
          <h2 className="font-display text-2xl text-navy mb-4">Article Not Found</h2>
          <p className="font-body text-sm text-[#6B7280] mb-8">
            The article you are looking for does not exist or has been removed.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-navy text-white px-6 py-2.5 rounded-full hover:bg-gold hover:text-navy transition-colors duration-300 font-body text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Back to Articles
          </Link>
        </div>
      </div>
    )
  }

  // Get 3 related articles (excluding the current one)
  const relatedArticles = blogArticles
    .filter((a) => a.id !== article.id)
    .slice(0, 3)

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopiedShare(true)
    setTimeout(() => setCopiedShare(false), 2000)
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    setSubscribed(true)
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <article className="bg-ivory min-h-screen pt-[72px] pb-24">
      {/* Hero Banner Section */}
      <div className="relative h-[55vh] min-h-[350px] w-full overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-navy/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 w-full pb-12">
            <div className="max-w-3xl">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-gold font-body text-xs font-semibold uppercase tracking-[0.12em] mb-6 hover:text-white transition-colors duration-300"
              >
                <ArrowLeft size={14} />
                Back to Journal
              </Link>
              <span className="inline-block bg-gold text-navy font-body text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1 mb-4 rounded-sm">
                {article.category}
              </span>
              <h1 className="font-display text-2xl md:text-4xl lg:text-5xl font-normal text-white leading-tight mb-6">
                {article.title}
              </h1>
              <div className="flex items-center gap-6 text-white/80">
                <div className="flex items-center gap-3">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-8 h-8 rounded-full border border-white/20 object-cover"
                  />
                  <span className="font-body text-sm font-medium">{article.author.name}</span>
                </div>
                <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                <span className="font-body text-sm">{article.date}</span>
                <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                <span className="font-body text-sm flex items-center gap-1">
                  <Clock size={14} />
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Article Text Content */}
          <div className="lg:col-span-8 bg-white p-8 md:p-12 rounded-xl border border-gray-100 shadow-sm">
            <div className="prose max-w-none">
              {article.content.map((block, idx) => {
                if (block.type === 'paragraph') {
                  return (
                    <p
                      key={idx}
                      className="font-body text-base md:text-lg text-[#4B5563] leading-[1.8] mb-6 font-light"
                    >
                      {block.text}
                    </p>
                  )
                } else if (block.type === 'heading') {
                  return (
                    <h2
                      key={idx}
                      className="font-display text-xl md:text-2xl font-medium text-navy mt-10 mb-4 leading-tight"
                    >
                      {block.text}
                    </h2>
                  )
                } else if (block.type === 'quote') {
                  return (
                    <blockquote
                      key={idx}
                      className="border-l-4 border-gold pl-6 py-2 my-8 italic font-display text-lg md:text-xl text-navy/80 bg-gold/5 rounded-r-md"
                    >
                      "{block.text}"
                    </blockquote>
                  )
                }
                return null
              })}
            </div>

            {/* Share / Tags footer */}
            <div className="border-t border-gray-100 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex gap-2">
                <span className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-navy px-3 py-1 bg-gray-100 rounded-sm">
                  {article.category}
                </span>
                <span className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-[#6B7280] px-3 py-1 bg-gray-100 rounded-sm">
                  Luxury Estates
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-body text-sm text-[#6B7280]">Share:</span>
                <button
                  onClick={handleShare}
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#6B7280] hover:border-gold hover:text-gold transition-colors duration-300"
                  title="Copy link"
                >
                  {copiedShare ? <Check size={14} className="text-green-500" /> : <Share2 size={14} />}
                </button>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#6B7280] hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  <Facebook size={14} />
                </a>
                <a
                  href="#"
                  className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#6B7280] hover:border-gold hover:text-gold transition-colors duration-300"
                >
                  <Linkedin size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-8">
            {/* Author Profile */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
              <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-gold mb-4 text-left border-b border-gray-100 pb-2">
                ABOUT THE AUTHOR
              </h4>
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-gold/20 mb-4"
              />
              <h3 className="font-display text-lg font-medium text-navy">{article.author.name}</h3>
              <p className="font-body text-xs text-gold font-medium mb-3">{article.author.role}</p>
              <p className="font-body text-sm text-[#6B7280] leading-[1.6] mb-5">
                Specialized in luxury real estate investment portfolios, providing clients with analytical advisory services and market insights for over two decades.
              </p>
              <Link
                to="/#about"
                className="inline-flex items-center gap-1.5 text-navy font-body text-xs font-semibold uppercase tracking-[0.05em] hover:text-gold transition-colors duration-300"
              >
                Contact Agent
                <ArrowRight size={12} />
              </Link>
            </div>

            {/* Newsletter Subscription */}
            <div className="bg-navy p-6 rounded-xl text-white">
              <h4 className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-gold mb-3">
                NEWSLETTER
              </h4>
              <h3 className="font-display text-lg mb-2 font-normal leading-snug">
                Stay updated with the latest trends
              </h3>
              <p className="font-body text-xs text-white/60 mb-5 leading-[1.6]">
                Subscribe to get private invitations to luxury listings and exclusive market summaries.
              </p>
              {subscribed ? (
                <div className="bg-white/10 rounded-lg p-3 text-center border border-gold/30">
                  <p className="font-body text-sm text-gold">Thank you for subscribing!</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50"
                  />
                  <button
                    type="submit"
                    className="w-full bg-gold text-navy font-body text-xs font-semibold uppercase tracking-[0.06em] py-3 rounded-lg hover:bg-[#D4B85D] transition-colors duration-300"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles Section */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 mt-24">
        <h2 className="font-display text-2xl text-navy mb-8 border-b border-gray-200 pb-4">
          Recommended Reading
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedArticles.map((rel) => (
            <Link
              key={rel.id}
              to={`/blog/${rel.id}`}
              className="group bg-white rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={rel.image}
                  alt={rel.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <span className="font-body text-[10px] font-semibold text-gold uppercase tracking-[0.08em] block mb-2">
                    {rel.category}
                  </span>
                  <h4 className="font-display text-base font-medium text-navy line-clamp-2 leading-snug group-hover:text-gold transition-colors duration-300 mb-2">
                    {rel.title}
                  </h4>
                </div>
                <div className="flex items-center justify-between text-gray-400 mt-4 pt-3 border-t border-gray-50">
                  <span className="font-body text-xs">{rel.date}</span>
                  <span className="font-body text-xs flex items-center gap-1">
                    <Clock size={11} />
                    {rel.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </article>
  )
}
