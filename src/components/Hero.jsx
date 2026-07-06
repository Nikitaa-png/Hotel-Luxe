import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16 bg-[#f8f7f4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full py-20">
        <div className="max-w-3xl">
          <span className="inline-block text-xs font-medium text-[#c9a96e] tracking-widest uppercase mb-6 animate-fade-up">
            Premium Hotel Search
          </span>

          <h1 className="font-['Sora'] text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1c1c1e] leading-[1.15] mb-6 animate-fade-up delay-100">
            Find calm, curated stays<br />
            <span className="text-[#6b6b6b] font-light">for every journey</span>
          </h1>

          <p className="text-base sm:text-lg text-[#6b6b6b] leading-relaxed mb-10 max-w-xl animate-fade-up delay-200">
            Discover premium hotels with clean details, honest pricing, and a smooth search experience.
          </p>

          <div className="flex flex-wrap gap-3 animate-fade-up delay-300">
            <Link
              to="/hotels"
              className="inline-flex items-center bg-[#1c1c1e] text-white text-sm font-medium px-7 py-3.5 rounded-full hover:bg-[#2d2d2f] transition-colors"
            >
              Explore Hotels
            </Link>
            <Link
              to="/hotels?sort=rating_desc"
              className="inline-flex items-center border border-[#1c1c1e] text-[#1c1c1e] text-sm font-medium px-7 py-3.5 rounded-full hover:bg-[#1c1c1e] hover:text-white transition-all"
            >
              View Top Rated
            </Link>
          </div>
        </div>

        {/* Bento grid */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 animate-slide-up delay-400">
          <div className="bg-white border border-[#e8e2d9] rounded-xl p-6 lg:col-span-1">
            <div className="w-9 h-9 bg-[#f8f7f4] border border-[#e8e2d9] rounded-lg flex items-center justify-center mb-4">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="font-['Sora'] text-sm font-semibold text-[#1c1c1e] mb-1">Verified Stays</h3>
            <p className="text-xs text-[#6b6b6b] leading-relaxed">Every listing is reviewed for quality and accuracy.</p>
          </div>

          <div className="bg-[#1c1c1e] border border-[#1c1c1e] rounded-xl p-6 lg:col-span-1">
            <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center mb-4">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <h3 className="font-['Sora'] text-sm font-semibold text-white mb-1">Calm Locations</h3>
            <p className="text-xs text-white/60 leading-relaxed">Handpicked destinations that feel like a breath of air.</p>
          </div>

          <div className="bg-[#e8e2d9] border border-[#d4cdc2] rounded-xl p-6 lg:col-span-1">
            <div className="w-9 h-9 bg-white/60 rounded-lg flex items-center justify-center mb-4">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5">
                <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
              </svg>
            </div>
            <h3 className="font-['Sora'] text-sm font-semibold text-[#1c1c1e] mb-1">Transparent Pricing</h3>
            <p className="text-xs text-[#6b6b6b] leading-relaxed">No hidden fees. What you see is what you pay.</p>
          </div>

          <div className="bg-white border border-[#e8e2d9] rounded-xl p-6 lg:col-span-1">
            <div className="w-9 h-9 bg-[#f8f7f4] border border-[#e8e2d9] rounded-lg flex items-center justify-center mb-4">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <h3 className="font-['Sora'] text-sm font-semibold text-[#1c1c1e] mb-1">Curated Experiences</h3>
            <p className="text-xs text-[#6b6b6b] leading-relaxed">Stays selected for their unique character and care.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
