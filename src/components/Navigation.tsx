const navItems = [
  { label: '概览', href: '#overview', emoji: '🌺' },
  { label: '行程', href: '#itinerary', emoji: '🗓' },
  { label: '贴士', href: '#tips', emoji: '💡' },
  { label: '行李', href: '#packing', emoji: '🧳' },
]

export default function Navigation({ scrollY }: { scrollY: number }) {
  const isScrolled = scrollY > 100

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3 bg-[#FEFCF8]/90 backdrop-blur-xl shadow-[0_2px_30px_rgba(0,0,0,0.06)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className={`font-display font-bold text-xl tracking-tight transition-colors duration-300 ${
            isScrolled ? 'text-[#0A3D62]' : 'text-white'
          }`}
        >
          🌴 Bali Guide
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                isScrolled
                  ? 'text-[#1C1C1C]/70 hover:text-[#0A3D62] hover:bg-[#0A3D62]/5'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <span className="mr-1.5">{item.emoji}</span>
              {item.label}
            </a>
          ))}
        </div>

        <div
          className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium ${
            isScrolled
              ? 'bg-[#E67E22]/10 text-[#E67E22]'
              : 'bg-white/15 text-white/90'
          }`}
        >
          <span>上海 ✈️ 巴厘岛</span>
          <span className="opacity-50">|</span>
          <span>7天5晚</span>
          <span className="opacity-50">|</span>
          <span>4位闺蜜</span>
        </div>
      </div>
    </nav>
  )
}
