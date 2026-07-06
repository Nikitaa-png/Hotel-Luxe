import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Loader from '../components/Loader'
import Footer from '../components/Footer'
import { fetchHotelById } from '../services/api'

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          <svg
            key={i}
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={i <= Math.round(rating) ? '#c9a96e' : 'none'}
            stroke="#c9a96e"
            strokeWidth="1.5"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>
      <span className="text-sm font-medium text-[#1c1c1e]">{rating} / 5</span>
    </div>
  )
}

export default function HotelDetails() {
  const { id } = useParams()
  const [hotel, setHotel] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activePhoto, setActivePhoto] = useState(null)

  useEffect(() => {
    fetchHotelById(id)
      .then(data => {
        setHotel(data)
        setActivePhoto(data.thumbnail)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Loader full />

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f7f4]">
        <div className="text-center">
          <p className="font-['Sora'] text-lg font-semibold text-[#1c1c1e] mb-2">Could not load hotel</p>
          <p className="text-sm text-[#6b6b6b] mb-6">{error}</p>
          <Link to="/hotels" className="text-sm font-medium border border-[#1c1c1e] px-6 py-3 rounded-full hover:bg-[#1c1c1e] hover:text-white transition-all">
            Back to Hotels
          </Link>
        </div>
      </div>
    )
  }

  const allPhotos = hotel.photos?.length
    ? [hotel.thumbnail, ...hotel.photos.filter(p => p !== hotel.thumbnail)]
    : [hotel.thumbnail]

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-sm text-[#9b9b9b] animate-fade-up">
          <Link to="/" className="hover:text-[#1c1c1e] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/hotels" className="hover:text-[#1c1c1e] transition-colors">Hotels</Link>
          <span>/</span>
          <span className="text-[#1c1c1e] truncate max-w-[200px]">{hotel.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Image section */}
          <div className="animate-fade-up">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#e8e2d9]">
              <img
                src={activePhoto}
                alt={hotel.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>

            {allPhotos.length > 1 && (
              <div className="mt-3 grid grid-cols-5 gap-2">
                {allPhotos.slice(0, 5).map((photo, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(photo)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      activePhoto === photo ? 'border-[#c9a96e]' : 'border-transparent hover:border-[#e8e2d9]'
                    }`}
                  >
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info section */}
          <div className="animate-slide-up">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h1 className="font-['Sora'] text-2xl sm:text-3xl font-semibold text-[#1c1c1e] leading-snug">
                {hotel.name}
              </h1>
            </div>

            <div className="flex items-center gap-2 mb-5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9b9b9b" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span className="text-sm text-[#6b6b6b]">{hotel.location}</span>
            </div>

            <StarRating rating={hotel.rating} />

            <div className="mt-6 p-5 border border-[#e8e2d9] rounded-xl bg-white">
              <span className="text-xs text-[#9b9b9b]">Price per night</span>
              <p className="font-['Sora'] text-3xl font-semibold text-[#1c1c1e] mt-1">
                ₹{parseFloat(hotel.price).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
            </div>

            <div className="mt-6">
              <h2 className="font-['Sora'] text-base font-semibold text-[#1c1c1e] mb-3">About this stay</h2>
              <p className="text-sm text-[#6b6b6b] leading-relaxed">{hotel.description}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button className="flex-1 bg-[#1c1c1e] text-white text-sm font-medium py-3.5 rounded-full hover:bg-[#2d2d2f] transition-colors">
                Book Now
              </button>
              <Link
                to="/hotels"
                className="flex-1 text-center border border-[#e8e2d9] text-[#1c1c1e] text-sm font-medium py-3.5 rounded-full hover:border-[#d4cdc2] transition-colors"
              >
                ← Back to Hotels
              </Link>
            </div>
          </div>
        </div>

        {/* Full photo gallery */}
        {allPhotos.length > 5 && (
          <div className="mt-16 animate-fade-up">
            <h2 className="font-['Sora'] text-xl font-semibold text-[#1c1c1e] mb-6">Photo Gallery</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {allPhotos.map((photo, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActivePhoto(photo)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className="aspect-square rounded-xl overflow-hidden border border-[#e8e2d9] hover:border-[#c9a96e] transition-all group"
                >
                  <img
                    src={photo}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}
