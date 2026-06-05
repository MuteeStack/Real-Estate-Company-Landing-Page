import { useParams, Link } from 'react-router'
import { useState } from 'react'
import {
  Bed,
  Bath,
  Square,
  MapPin,
  Calendar,
  Clock,
  Phone,
  Mail,
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  MessageSquare
} from 'lucide-react'
import { propertyListings } from '../data/propertyData'

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>()
  const property = propertyListings.find((p) => p.id === Number(id))
  
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  
  // Booking form state
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('')
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [userPhone, setUserPhone] = useState('')
  const [userMessage, setUserMessage] = useState('I am interested in scheduling a private tour for this property.')
  const [bookingSubmitted, setBookingSubmitted] = useState(false)

  if (!property) {
    return (
      <div className="bg-ivory min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center bg-white p-12 rounded-lg shadow-sm border border-gray-100 max-w-md">
          <h2 className="font-display text-2xl text-navy mb-4">Listing Not Found</h2>
          <p className="font-body text-sm text-[#6B7280] mb-8">
            The property listing you are looking for does not exist or has been removed.
          </p>
          <Link
            to="/#properties"
            className="inline-flex items-center gap-2 bg-navy text-white px-6 py-2.5 rounded-full hover:bg-gold hover:text-navy transition-colors duration-300 font-body text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Back to Listings
          </Link>
        </div>
      </div>
    )
  }

  const nextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % property.images.length)
  }

  const prevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + property.images.length) % property.images.length)
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setBookingSubmitted(true)
    setTimeout(() => {
      // Clear form
      setBookingDate('')
      setBookingTime('')
      setUserName('')
      setUserEmail('')
      setUserPhone('')
      setBookingSubmitted(false)
    }, 5000)
  }

  return (
    <div className="bg-ivory min-h-screen pt-[72px] pb-24">
      {/* Back to listings bar */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-6">
        <Link
          to="/#properties"
          className="inline-flex items-center gap-2 text-navy/70 hover:text-gold font-body text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-300"
        >
          <ArrowLeft size={14} />
          Back to Handpicked Properties
        </Link>
      </div>

      {/* Main Grid: Gallery & Basic Info Header */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Gallery Slider - 7 Columns */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-navy group">
              <img
                src={property.images[activeImageIdx]}
                alt={`${property.name} - View ${activeImageIdx + 1}`}
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />

              {/* Slider Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-navy hover:bg-white transition-colors duration-300 shadow-md opacity-100"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-navy hover:bg-white transition-colors duration-300 shadow-md opacity-100"
              >
                <ChevronRight size={20} />
              </button>

              {/* Zoom Lightbox Trigger */}
              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-navy hover:bg-white transition-colors"
              >
                <ZoomIn size={16} />
              </button>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-navy text-white text-[10px] font-body font-semibold px-3 py-1.5 rounded-sm tracking-[0.05em] uppercase">
                  {property.type === 'buy' ? 'For Sale' : 'For Rent'}
                </span>
                {property.badge && (
                  <span className="bg-gold text-navy text-[10px] font-body font-semibold px-3 py-1.5 rounded-sm tracking-[0.05em] uppercase">
                    {property.badge}
                  </span>
                )}
              </div>

              {/* Slide Counter Indicator */}
              <div className="absolute bottom-4 right-4 bg-navy/80 backdrop-blur-sm text-white font-body text-xs px-3 py-1 rounded-full">
                {activeImageIdx + 1} / {property.images.length}
              </div>
            </div>

            {/* Thumbnail Navigation */}
            <div className="grid grid-cols-4 gap-3">
              {property.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIdx(index)}
                  className={`relative aspect-[4/3] rounded-md overflow-hidden bg-navy transition-all duration-300 border-2 ${
                    activeImageIdx === index ? 'border-gold scale-[0.98]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${property.name} thumb ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Specifications Column - 5 Columns */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-6">
              <div>
                <span className="font-body text-xs font-semibold text-gold uppercase tracking-[0.1em] block mb-2">
                  {property.location.split(',')[1] || property.location}
                </span>
                <h1 className="font-display text-2xl md:text-3xl font-medium text-navy leading-tight mb-2">
                  {property.name}
                </h1>
                <div className="flex items-center gap-1.5 text-[#6B7280]">
                  <MapPin size={14} className="text-gold" />
                  <span className="font-body text-sm">{property.mapCoords.address}</span>
                </div>
              </div>

              <div className="border-y border-gray-100 py-5 flex items-center justify-between">
                <div>
                  <p className="font-body text-xs text-gray-400 uppercase tracking-[0.05em] mb-1">Price</p>
                  <p className="font-display text-2xl md:text-3xl font-normal text-gold">{property.price}</p>
                </div>
                <button
                  onClick={() => setSaved(!saved)}
                  className={`px-5 py-2.5 rounded-full font-body text-xs font-semibold uppercase tracking-[0.05em] transition-all border ${
                    saved
                      ? 'bg-red-50 text-red-500 border-red-100'
                      : 'bg-navy/5 text-navy hover:bg-navy hover:text-white border-transparent'
                  }`}
                >
                  {saved ? 'Saved' : 'Save Property'}
                </button>
              </div>

              {/* Room specs */}
              <div className="grid grid-cols-3 gap-4 text-center bg-ivory/50 p-4 rounded-lg">
                <div className="space-y-1">
                  <div className="flex justify-center text-navy/70"><Bed size={18} /></div>
                  <p className="font-display text-lg text-navy">{property.beds}</p>
                  <p className="font-body text-[10px] text-gray-400 uppercase tracking-[0.05em]">Beds</p>
                </div>
                <div className="space-y-1 border-x border-gray-200">
                  <div className="flex justify-center text-navy/70"><Bath size={18} /></div>
                  <p className="font-display text-lg text-navy">{property.baths}</p>
                  <p className="font-body text-[10px] text-gray-400 uppercase tracking-[0.05em]">Baths</p>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-center text-navy/70"><Square size={18} /></div>
                  <p className="font-display text-lg text-navy">{property.sqft}</p>
                  <p className="font-body text-[10px] text-gray-400 uppercase tracking-[0.05em]">Sq Ft</p>
                </div>
              </div>

              {/* Agent snippet */}
              <div className="flex items-center gap-4 border-t border-gray-100 pt-5">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-12 h-12 rounded-full object-cover border border-gold/30"
                />
                <div>
                  <p className="font-body text-xs text-gray-400">Listing Agent</p>
                  <h4 className="font-display text-sm font-medium text-navy">{property.agent.name}</h4>
                  <p className="font-body text-xs text-gold">{property.agent.title}</p>
                </div>
                <div className="ml-auto flex gap-2">
                  <a
                    href={`tel:${property.agent.phone}`}
                    className="w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors text-navy"
                  >
                    <Phone size={13} />
                  </a>
                  <a
                    href={`mailto:${property.agent.email}`}
                    className="w-8 h-8 rounded-full bg-navy/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors text-navy"
                  >
                    <Mail size={13} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Layout: Description, Specs & Tour Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
          {/* Main Specs and details - 8 columns */}
          <div className="lg:col-span-8 space-y-8">
            {/* Description */}
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-display text-xl text-navy border-b border-gray-100 pb-3">Property Overview</h3>
              <p className="font-body text-base text-[#4B5563] leading-[1.8] font-light">
                {property.description}
              </p>
              <p className="font-body text-base text-[#4B5563] leading-[1.8] font-light">
                Constructed with the highest quality specifications, this residence is situated in a highly coveted setting, offering both privacy and quick access to neighborhood hotspots. Fine custom fixtures, smart home controls, and high-efficiency ventilation combine to offer a contemporary lifestyle that prioritizes wellness, safety, and seamless convenience.
              </p>
            </div>

            {/* Specifications list */}
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-display text-xl text-navy border-b border-gray-100 pb-3">Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pt-2">
                {property.specs.map((spec, i) => (
                  <div key={i} className="flex justify-between py-2.5 border-b border-gray-50">
                    <span className="font-body text-sm text-[#6B7280]">{spec.label}</span>
                    <span className="font-body text-sm font-semibold text-navy">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Features Grid */}
            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-display text-xl text-navy border-b border-gray-100 pb-3">Premium Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {property.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-gold/10 rounded-full flex items-center justify-center text-gold">
                      <Check size={12} />
                    </div>
                    <span className="font-body text-sm text-[#4B5563]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-display text-xl text-navy border-b border-gray-100 pb-3">Location Map</h3>
              <div className="relative aspect-[21/9] rounded-lg overflow-hidden bg-navy/5 border border-gray-100 flex items-center justify-center">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?width=100%25&height=600&hl=en&q=${encodeURIComponent(property.mapCoords.address)}&t=&z=14&ie=UTF8&iwloc=B&output=embed`}
                  title="Property Location Map"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Booking / Tour form - 4 columns */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 bg-navy text-white p-8 rounded-xl shadow-lg space-y-6">
              <h3 className="font-display text-xl text-gold border-b border-white/10 pb-4">Schedule a Private Tour</h3>
              
              {bookingSubmitted ? (
                <div className="bg-gold/10 border border-gold/30 rounded-lg p-6 text-center space-y-3">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center mx-auto text-gold">
                    <Check size={24} />
                  </div>
                  <h4 className="font-display text-lg text-gold">Tour Requested Successfully</h4>
                  <p className="font-body text-xs text-white/70 leading-[1.6]">
                    Thank you, {userName}. Your tour request has been forwarded to {property.agent.name}. They will contact you shortly to confirm your booking.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  {/* Date Input */}
                  <div className="space-y-1.5">
                    <label className="font-body text-xs font-medium uppercase tracking-[0.05em] text-white/70 flex items-center gap-1.5">
                      <Calendar size={13} className="text-gold" /> Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white font-body text-sm focus:outline-none focus:border-gold/50"
                    />
                  </div>

                  {/* Time Selection */}
                  <div className="space-y-1.5">
                    <label className="font-body text-xs font-medium uppercase tracking-[0.05em] text-white/70 flex items-center gap-1.5">
                      <Clock size={13} className="text-gold" /> Preferred Time
                    </label>
                    <select
                      required
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full bg-navy border border-white/10 rounded-lg px-4 py-2.5 text-white font-body text-sm focus:outline-none focus:border-gold/50"
                    >
                      <option value="" disabled className="bg-navy">Select a time slot</option>
                      <option value="09:00 AM" className="bg-navy">09:00 AM - 11:00 AM</option>
                      <option value="11:00 AM" className="bg-navy">11:00 AM - 01:00 PM</option>
                      <option value="01:00 PM" className="bg-navy">01:00 PM - 03:00 PM</option>
                      <option value="03:00 PM" className="bg-navy">03:00 PM - 05:00 PM</option>
                      <option value="05:00 PM" className="bg-navy">05:00 PM - 07:00 PM</option>
                    </select>
                  </div>

                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-1.5">
                    <input
                      type="tel"
                      required
                      placeholder="Your Phone Number"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5">
                    <textarea
                      rows={3}
                      placeholder="Special Requests or Questions"
                      value={userMessage}
                      onChange={(e) => setUserMessage(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white font-body text-sm placeholder-white/30 focus:outline-none focus:border-gold/50 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold text-navy font-body text-xs font-semibold uppercase tracking-[0.06em] py-3.5 rounded-lg hover:bg-[#D4B85D] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={14} />
                    Request Private Tour
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox for large photo display */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white z-10"
          >
            ✕
          </button>
          <div
            className="max-w-5xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors text-white z-10"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors text-white z-10"
            >
              <ChevronRight size={24} />
            </button>

            <img
              src={property.images[activeImageIdx]}
              alt={property.name}
              className="w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="font-display text-lg text-white text-center mt-4 uppercase tracking-[0.05em]">
              {property.name} - View {activeImageIdx + 1} of {property.images.length}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
