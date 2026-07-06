export default function Loader({ full = false }) {
  if (full) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f7f4]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 rounded-full border-2 border-[#e8e2d9] border-t-[#c9a96e] animate-spin" />
          <p className="text-sm text-[#6b6b6b] font-['Inter']">Loading stays...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center py-20">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-[#e8e2d9] border-t-[#c9a96e] animate-spin" />
        <p className="text-sm text-[#6b6b6b]">Loading stays...</p>
      </div>
    </div>
  )
}
