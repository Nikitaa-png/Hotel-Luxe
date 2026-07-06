import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f7f4] px-5">
      <div className="text-center animate-fade-up">
        <p className="font-['Sora'] text-8xl font-semibold text-[#e8e2d9]">404</p>
        <h1 className="font-['Sora'] text-2xl font-semibold text-[#1c1c1e] mt-4 mb-2">Page not found</h1>
        <p className="text-sm text-[#6b6b6b] mb-8">This room doesn't seem to exist.</p>
        <Link
          to="/"
          className="inline-flex items-center bg-[#1c1c1e] text-white text-sm font-medium px-7 py-3.5 rounded-full hover:bg-[#2d2d2f] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
