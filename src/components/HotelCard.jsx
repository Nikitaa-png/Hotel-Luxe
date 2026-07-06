import { Link } from 'react-router-dom'

function StarRating({ rating }) {
  return (
    <span className="flex items-center gap-1 text-[#c9a96e]">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      <span className="text-xs font-medium text-[#1c1c1e]">{rating}</span>
    </span>
  )
}

export default function HotelCard({ hotel }) {
  return (
    <div className="group bg-white border border-[#e8e2d9] rounded-xl overflow-hidden hover:border-[#d4cdc2] hover:shadow-sm transition-all duration-300 animate-fade-up">
      <div className="overflow-hidden aspect-[4/3]">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-['Sora'] text-[15px] font-semibold text-[#1c1c1e] leading-snug line-clamp-1">
            {hotel.name}
          </h3>
          <StarRating rating={hotel.rating} />
        </div>

        <div className="flex items-center gap-1 mb-4">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9b9b9b] shrink-0">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span className="text-xs text-[#6b6b6b]">{hotel.location}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-[#9b9b9b]">per night</span>
            <p className="font-['Sora'] text-base font-semibold text-[#1c1c1e]">
              ₹{parseFloat(hotel.price).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <Link
            to={`/hotels/${hotel.id}`}
            className="text-xs font-medium text-[#1c1c1e] border border-[#1c1c1e] px-4 py-2 rounded-full hover:bg-[#1c1c1e] hover:text-white transition-all duration-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
