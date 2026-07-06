import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-[#e8e2d9] bg-[#f8f7f4] mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-xs">
            <Link to="/" className="font-['Sora'] text-xl font-semibold text-[#1c1c1e]">
              Luxe<span className="text-[#c9a96e]">Stay</span>
            </Link>
            <p className="mt-3 text-sm text-[#6b6b6b] leading-relaxed">
              A calm, curated way to discover premium hotel stays.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="font-['Sora'] text-xs font-semibold uppercase tracking-widest text-[#9b9b9b] mb-3">Navigate</h4>
              <ul className="flex flex-col gap-2">
                <li><Link to="/" className="text-sm text-[#6b6b6b] hover:text-[#1c1c1e] transition-colors">Home</Link></li>
                <li><Link to="/hotels" className="text-sm text-[#6b6b6b] hover:text-[#1c1c1e] transition-colors">Hotels</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-['Sora'] text-xs font-semibold uppercase tracking-widest text-[#9b9b9b] mb-3">Info</h4>
              <ul className="flex flex-col gap-2">
                <li><span className="text-sm text-[#6b6b6b]">About</span></li>
                <li><span className="text-sm text-[#6b6b6b]">Contact</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#e8e2d9] flex flex-col sm:flex-row justify-between gap-2">
          <p className="text-xs text-[#9b9b9b]">© 2025 LuxeStay. All rights reserved.</p>
          <p className="text-xs text-[#9b9b9b]">Crafted with care.</p>
        </div>
      </div>
    </footer>
  )
}
