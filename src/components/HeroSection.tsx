export default function HeroSection({ scrollY }: { scrollY: number }) {
  const parallax = scrollY * 0.4

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background with gradient overlay */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${parallax}px)` }}
      >
        {/* Layered gradient background simulating Bali sunset */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A3D62] via-[#1B6CA8] to-[#E67E22]" />
        {/* Ocean waves pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[#0A3D62]/80 to-transparent" />
        {/* Sun glow */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(244,164,96,0.6) 0%, rgba(230,126,34,0.3) 40%, transparent 70%)',
            bottom: '15%',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        />
        {/* Decorative circles */}
        <div className="absolute top-[15%] right-[10%] w-32 h-32 rounded-full border border-white/10 animate-float" />
        <div className="absolute top-[25%] right-[20%] w-16 h-16 rounded-full border border-white/5 animate-float delay-300" />
        <div className="absolute top-[10%] left-[8%] w-24 h-24 rounded-full bg-white/5 animate-float delay-500" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Top badge */}
        <div className="animate-fade-in-up mb-8">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-white/90 text-sm font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#27AE60] animate-pulse" />
            上海出发 · 4位闺蜜 · 2026年最新版
          </span>
        </div>

        {/* Main title */}
        <h1 className="animate-fade-in-up delay-200">
          <span className="block font-display text-7xl md:text-[120px] font-bold text-white leading-[0.9] tracking-tight">
            BALI
          </span>
          <span className="block font-serif-cn text-3xl md:text-5xl text-white/90 mt-4 font-semibold tracking-[0.15em]">
            巴 厘 岛
          </span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up delay-400 mt-8 font-display text-xl md:text-2xl text-white/70 italic">
          Seven Days, Five Nights — A Journey of Wonder
        </p>

        {/* Decorative divider */}
        <div className="animate-fade-in-up delay-500 mt-8 flex items-center gap-4">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-white/40" />
          <span className="text-white/50 text-2xl">✦</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-white/40" />
        </div>

        {/* Stats row */}
        <div className="animate-fade-in-up delay-600 mt-10 flex flex-wrap justify-center gap-8 md:gap-14">
          {[
            { number: '7', label: '天行程', icon: '📅' },
            { number: '5', label: '晚住宿', icon: '🏨' },
            { number: '15+', label: '热门景点', icon: '📍' },
            { number: '4', label: '闺蜜同行', icon: '👩‍👩‍👧‍👧' },
          ].map((stat) => (
            <div key={stat.label} className="text-center group cursor-default">
              <div className="text-3xl mb-1 group-hover:scale-125 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="font-display text-3xl md:text-4xl font-bold text-white">
                {stat.number}
              </div>
              <div className="text-white/50 text-sm mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in delay-800">
          <a href="#overview" className="flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors">
            <span className="text-xs tracking-[0.3em] uppercase">探索行程</span>
            <div className="w-5 h-8 rounded-full border-2 border-current flex items-start justify-center pt-1.5">
              <div className="w-1 h-2 rounded-full bg-current animate-bounce" />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
