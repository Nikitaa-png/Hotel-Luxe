import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f8f7f4]/90 backdrop-blur-sm border-b border-[#e8e2d9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-16">
        <Link to="/" className="font-['Sora'] text-xl font-600 tracking-tight text-[#1c1c1e]">
          Luxe<span className="text-[#c9a96e]">Stay</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${isActive ? 'text-[#1c1c1e]' : 'text-[#6b6b6b] hover:text-[#1c1c1e]'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/hotels"
            className={({ isActive }) =>
              `text-sm font-medium transition-colors ${isActive ? 'text-[#1c1c1e]' : 'text-[#6b6b6b] hover:text-[#1c1c1e]'}`
            }
          >
            Hotels
          </NavLink>
        </div>

        <Link
          to="/hotels"
          className="hidden md:inline-flex items-center gap-2 bg-[#1c1c1e] text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-[#2d2d2f] transition-colors"
        >
          Browse Stays
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md text-[#1c1c1e]"
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-px bg-current transition-all ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`block h-px bg-current transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px bg-current transition-all ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#e8e2d9] bg-[#f8f7f4] px-5 py-4 flex flex-col gap-4">
          <NavLink to="/" onClick={() => setOpen(false)} className="text-sm font-medium text-[#1c1c1e]">Home</NavLink>
          <NavLink to="/hotels" onClick={() => setOpen(false)} className="text-sm font-medium text-[#1c1c1e]">Hotels</NavLink>
          <Link
            to="/hotels"
            onClick={() => setOpen(false)}
            className="inline-flex w-fit items-center bg-[#1c1c1e] text-white text-sm font-medium px-5 py-2.5 rounded-full"
          >
            Browse Stays
          </Link>
        </div>
      )}
    </nav>
  )
}
