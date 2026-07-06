export default function Filters({ filters, onChange, locations, maxPrice }) {
  return (
    <div className="bg-white border border-[#e8e2d9] rounded-xl p-5 flex flex-col gap-5">
      <div>
        <label className="block text-xs font-medium text-[#6b6b6b] mb-2 uppercase tracking-wide">Search</label>
        <input
          type="text"
          placeholder="Hotel name or location..."
          value={filters.search}
          onChange={e => onChange({ ...filters, search: e.target.value })}
          className="w-full text-sm border border-[#e8e2d9] rounded-lg px-3 py-2.5 bg-[#f8f7f4] text-[#1c1c1e] placeholder-[#b0aaa3] focus:outline-none focus:border-[#c9a96e] transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[#6b6b6b] mb-2 uppercase tracking-wide">Location</label>
        <select
          value={filters.location}
          onChange={e => onChange({ ...filters, location: e.target.value })}
          className="w-full text-sm border border-[#e8e2d9] rounded-lg px-3 py-2.5 bg-[#f8f7f4] text-[#1c1c1e] focus:outline-none focus:border-[#c9a96e] transition-colors"
        >
          <option value="">All locations</option>
          {locations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#6b6b6b] mb-2 uppercase tracking-wide">
          Max Price — ₹{parseInt(filters.maxPrice).toLocaleString('en-IN')}
        </label>
        <input
          type="range"
          min={500}
          max={maxPrice}
          step={100}
          value={filters.maxPrice}
          onChange={e => onChange({ ...filters, maxPrice: e.target.value })}
          className="w-full accent-[#c9a96e]"
        />
        <div className="flex justify-between text-xs text-[#9b9b9b] mt-1">
          <span>₹500</span>
          <span>₹{parseInt(maxPrice).toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#6b6b6b] mb-2 uppercase tracking-wide">Min Rating</label>
        <div className="flex gap-2">
          {[0, 3, 4, 4.5].map(val => (
            <button
              key={val}
              onClick={() => onChange({ ...filters, minRating: val })}
              className={`flex-1 text-xs py-2 rounded-lg border transition-all ${
                filters.minRating === val
                  ? 'bg-[#1c1c1e] text-white border-[#1c1c1e]'
                  : 'border-[#e8e2d9] text-[#6b6b6b] hover:border-[#d4cdc2]'
              }`}
            >
              {val === 0 ? 'All' : `${val}+`}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#6b6b6b] mb-2 uppercase tracking-wide">Sort By</label>
        <select
          value={filters.sort}
          onChange={e => onChange({ ...filters, sort: e.target.value })}
          className="w-full text-sm border border-[#e8e2d9] rounded-lg px-3 py-2.5 bg-[#f8f7f4] text-[#1c1c1e] focus:outline-none focus:border-[#c9a96e] transition-colors"
        >
          <option value="">Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating_desc">Rating: High to Low</option>
          <option value="rating_asc">Rating: Low to High</option>
        </select>
      </div>

      <button
        onClick={() => onChange({ search: '', location: '', maxPrice: maxPrice, minRating: 0, sort: '' })}
        className="text-xs text-[#6b6b6b] underline underline-offset-2 hover:text-[#1c1c1e] transition-colors text-left"
      >
        Clear all filters
      </button>
    </div>
  )
}
