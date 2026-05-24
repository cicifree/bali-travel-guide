export default function Footer() {
  return (
    <footer className="relative py-20 bg-[#0A3D62] text-white overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-12" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-[#F5F0E8]/30" />
        </svg>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #5DADE2, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Logo area */}
        <div className="mb-8">
          <span className="text-5xl mb-4 block">🌴</span>
          <h3 className="font-display text-3xl md:text-4xl font-bold">
            Bali Travel Guide
          </h3>
          <p className="mt-3 text-white/50 text-lg font-display italic">
            Seven Days of Paradise
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-20 h-px bg-white/20" />
          <span className="text-white/30 text-sm">✦</span>
          <div className="w-20 h-px bg-white/20" />
        </div>

        {/* Info */}
        <div className="space-y-3 text-white/40 text-sm">
          <p>上海出发 · 7天5晚 · 4位闺蜜的巴厘岛之旅</p>
          <p>攻略仅供参考，具体价格以实际为准 · 建议出行前再次确认航班和酒店信息</p>
          <p className="mt-6 text-white/25">
            Made with 🤍 for the best trip ever · 2026
          </p>
        </div>

        {/* Emoji decoration */}
        <div className="mt-12 flex justify-center gap-4 text-2xl opacity-30">
          {['🏖️', '🛕', '🌺', '🌊', '🐚', '🌴', '🌅', '🍹'].map((e, i) => (
            <span key={i} className="hover:opacity-100 hover:scale-125 transition-all cursor-default">{e}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
