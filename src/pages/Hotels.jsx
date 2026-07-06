import { useEffect, useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import HotelCard from '../components/HotelCard'
import Filters from '../components/Filters'
import Loader from '../components/Loader'
import Footer from '../components/Footer'
import { fetchHotels } from '../services/api'

export default function Hotels() {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showFilters, setShowFilters] = useState(false)
  const [searchParams] = useSearchParams()

  const [filters, setFilters] = useState({
    search: '',
    location: '',
    maxPrice: 10000,
    minRating: 0,
    sort: searchParams.get('sort') || '',
  })

  useEffect(() => {
    fetchHotels()
      .then(data => {
        setHotels(data)
        const max = Math.ceil(Math.max(...data.map(h => parseFloat(h.price))))
        setFilters(f => ({ ...f, maxPrice: max }))
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const locations = useMemo(() => {
    return [...new Set(hotels.map(h => h.location))].sort()
  }, [hotels])

  const maxPrice = useMemo(() => {
    if (!hotels.length) return 10000
    return Math.ceil(Math.max(...hotels.map(h => parseFloat(h.price))))
  }, [hotels])

  const filtered = useMemo(() => {
    let result = [...hotels]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        h => h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q)
      )
    }

    if (filters.location) {
      result = result.filter(h => h.location === filters.location)
    }

    result = result.filter(h => parseFloat(h.price) <= parseFloat(filters.maxPrice))
    result = result.filter(h => h.rating >= filters.minRating)

    if (filters.sort === 'price_asc') result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
    else if (filters.sort === 'price_desc') result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
    else if (filters.sort === 'rating_desc') result.sort((a, b) => b.rating - a.rating)
    else if (filters.sort === 'rating_asc') result.sort((a, b) => a.rating - b.rating)

    return result
  }, [hotels, filters])

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 animate-fade-up">
          <div>
            <span className="text-xs font-medium text-[#c9a96e] tracking-widest uppercase">Browse</span>
            <h1 className="font-['Sora'] text-3xl sm:text-4xl font-semibold text-[#1c1c1e] mt-1">All Hotels</h1>
          </div>
          <div className="flex items-center gap-3">
            {!loading && (
              <span className="text-sm text-[#9b9b9b]">{filtered.length} stays</span>
            )}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden text-sm font-medium border border-[#e8e2d9] px-4 py-2 rounded-full text-[#1c1c1e] hover:border-[#d4cdc2] transition-colors flex items-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
              Filters
            </button>
          </div>
        </div>

        {loading && <Loader />}
        {error && (
          <div className="text-center py-20">
            <p className="font-['Sora'] text-lg font-semibold text-[#1c1c1e] mb-2">Something went wrong</p>
            <p className="text-sm text-[#6b6b6b]">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="flex gap-6">
            {/* Sidebar filters */}
            <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 shrink-0`}>
              <div className="sticky top-24">
                <Filters
                  filters={filters}
                  onChange={setFilters}
                  locations={locations}
                  maxPrice={maxPrice}
                />
              </div>
            </aside>

            {/* Grid */}
            <main className="flex-1 min-w-0">
              {filtered.length === 0 ? (
                <div className="text-center py-20 border border-[#e8e2d9] rounded-xl bg-white">
                  <p className="font-['Sora'] text-lg font-semibold text-[#1c1c1e] mb-2">No stays found</p>
                  <p className="text-sm text-[#6b6b6b]">Try adjusting your filters.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.map(hotel => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                  ))}
                </div>
              )}
            </main>
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
