export default function Header() {
  return (
    <header className="glass-effect sticky top-0 z-50 border-b border-red-500/20">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="text-3xl font-bold boxing-gradient bg-clip-text text-transparent">
            🥊
          </div>
          <h1 className="text-2xl font-bold text-white">The Silver Punch</h1>
        </div>
        <nav className="flex gap-6 text-sm">
          <a href="#boxers" className="hover:text-red-400 transition">الملاكمون</a>
          <a href="#animes" className="hover:text-red-400 transition">الأنميات</a>
        </nav>
      </div>
    </header>
  )
}
