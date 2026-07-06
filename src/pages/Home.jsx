import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import HotelCard from '../components/HotelCard'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
import { fetchHotels } from '../services/api'

function WhySection() {
  const items = [
    {
      title: 'Easy discovery',
      desc: 'Find hotels by location, price, or rating in seconds — no clutter, no noise.',
      icon: (
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      ),
    },
    {
      title: 'Real reviews',
      desc: 'Ratings reflect real guest experiences. No inflated scores, just honest feedback.',
      icon: (
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      ),
    },
    {
      title: 'Clean details',
      desc: 'Every hotel page shows what matters — photos, pricing, location, no distractions.',
      icon: (
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      ),
    },
  ]

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
      <div className="mb-12 animate-fade-up">
        <span className="text-xs font-medium text-[#c9a96e] tracking-widest uppercase">Why LuxeStay</span>
        <h2 className="font-['Sora'] text-3xl sm:text-4xl font-semibold text-[#1c1c1e] mt-2">Simple. Honest. Premium.</h2>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <div
            key={item.title}
            className={`border border-[#e8e2d9] rounded-xl p-7 bg-white animate-fade-up delay-${(i + 1) * 100}`}
          >
            <div className="w-10 h-10 bg-[#f8f7f4] border border-[#e8e2d9] rounded-lg flex items-center justify-center mb-5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5">
                {item.icon}
              </svg>
            </div>
            <h3 className="font-['Sora'] text-base font-semibold text-[#1c1c1e] mb-2">{item.title}</h3>
            <p className="text-sm text-[#6b6b6b] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchHotels()
      .then(data => {
        const topRated = [...data].sort((a, b) => b.rating - a.rating).slice(0, 6)
        setHotels(topRated)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <Hero />

      {/* Featured Hotels */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div className="flex items-end justify-between mb-10 animate-fade-up">
          <div>
            <span className="text-xs font-medium text-[#c9a96e] tracking-widest uppercase">Featured</span>
            <h2 className="font-['Sora'] text-3xl sm:text-4xl font-semibold text-[#1c1c1e] mt-2">Top rated stays</h2>
          </div>
          <Link
            to="/hotels"
            className="hidden sm:inline-flex text-sm font-medium text-[#1c1c1e] border-b border-[#1c1c1e] pb-0.5 hover:text-[#c9a96e] hover:border-[#c9a96e] transition-colors"
          >
            View all →
          </Link>
        </div>

        {loading && <Loader />}
        {error && (
          <div className="text-center py-16">
            <p className="text-sm text-[#6b6b6b]">Could not load hotels. Please try again.</p>
          </div>
        )}
        {!loading && !error && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hotels.map(hotel => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}

        <div className="mt-8 sm:hidden text-center">
          <Link
            to="/hotels"
            className="text-sm font-medium text-[#1c1c1e] border border-[#1c1c1e] px-6 py-3 rounded-full hover:bg-[#1c1c1e] hover:text-white transition-all"
          >
            View all hotels
          </Link>
        </div>
      </section>

      <WhySection />
      <Footer />
    </div>
  )
}
