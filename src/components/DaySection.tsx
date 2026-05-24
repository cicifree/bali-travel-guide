import { useInView } from '../hooks/useInView'
import type { DayData } from '../data/days'

interface DaySectionProps {
  day: DayData
  index: number
  isLast: boolean
}

export default function DaySection({ day, index, isLast }: DaySectionProps) {
  const [ref, isInView] = useInView(0.05)
  const isEven = index % 2 === 0

  return (
    <article
      id={`day-${day.day}`}
      ref={ref as any}
      className={`relative ${isLast ? '' : 'border-b border-[#E8DFD0]/40'}`}
      style={{ background: isEven ? '#FEFCF8' : '#FAF7F2' }}
    >
      {/* Day number + connector line for visual flow */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#E8DFD0] to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
        {/* ===== Day Header with Hero Image ===== */}
        <div className={`relative mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* Hero image */}
          <div className="relative rounded-3xl overflow-hidden h-[320px] md:h-[420px] group">
            <img
              src={day.heroImage}
              alt={day.title}
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              loading="lazy"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            {/* Content on image */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-bold tracking-wider"
                  style={{ background: day.themeColor }}
                >
                  {day.emoji} {day.theme}
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight">
                {day.date}
                <span className="opacity-40 mx-3 font-light">|</span>
                {day.title}
              </h2>
              <p className="mt-2 font-display text-xl text-white/70 italic">
                {day.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* ===== Narrative paragraph ===== */}
        <div className={`max-w-3xl mb-16 ${isInView ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          <p className="text-lg md:text-xl leading-[1.9] text-[#5A5550] font-body">
            <span className="font-display text-5xl font-bold float-left mr-3 mt-1 leading-[0.85]" style={{ color: day.themeColor }}>
              {day.narrative.charAt(0)}
            </span>
            {day.narrative.slice(1)}
          </p>
        </div>

        {/* ===== Highlight Spots — magazine-style cards ===== */}
        {day.highlights.length > 0 && (
          <div className={`mb-16 ${isInView ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
            <h3 className="font-display text-2xl font-bold text-[#1C1C1C] mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center text-base" style={{ background: `${day.themeColor}15`, color: day.themeColor }}>
                ✦
              </span>
              今日亮点
            </h3>

            {day.highlights.length === 1 ? (
              /* Single highlight — wide card */
              <SingleHighlight spot={day.highlights[0]} themeColor={day.themeColor} />
            ) : day.highlights.length === 2 ? (
              /* Two highlights — side by side */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {day.highlights.map((spot, i) => (
                  <HighlightCard key={i} spot={spot} themeColor={day.themeColor} />
                ))}
              </div>
            ) : (
              /* Three highlights — 1 large + 2 small */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:row-span-2">
                  <HighlightCard spot={day.highlights[0]} themeColor={day.themeColor} tall />
                </div>
                {day.highlights.slice(1).map((spot, i) => (
                  <HighlightCard key={i} spot={spot} themeColor={day.themeColor} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ===== Timeline + Sidebar ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Timeline — 2 cols */}
          <div className={`lg:col-span-2 ${isInView ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
            <h3 className="font-display text-xl font-bold text-[#1C1C1C] mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center text-base" style={{ background: `${day.themeColor}15`, color: day.themeColor }}>
                📍
              </span>
              时间线
            </h3>
            <div className="relative">
              {/* Vertical connector */}
              <div className="absolute left-[31px] top-4 bottom-4 w-px" style={{ background: `${day.themeColor}20` }} />

              <div className="space-y-2">
                {day.activities.map((act, i) => (
                  <div
                    key={i}
                    className={`group relative flex gap-5 p-4 rounded-2xl transition-all duration-300 ${
                      act.highlight
                        ? 'bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-[#E8DFD0]/40'
                        : 'hover:bg-white/60'
                    }`}
                  >
                    {/* Time dot */}
                    <div className="flex-shrink-0 w-16 flex flex-col items-center pt-1">
                      <div
                        className="w-3 h-3 rounded-full border-2 z-10"
                        style={{
                          borderColor: day.themeColor,
                          background: act.highlight ? day.themeColor : 'white',
                        }}
                      />
                      <div className="text-[11px] font-bold mt-1.5" style={{ color: day.themeColor }}>
                        {act.time}
                      </div>
                    </div>
                    {/* Content */}
                    <div className="flex-1 min-w-0 pb-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-base">{act.icon}</span>
                        <h4 className="font-bold text-[#1C1C1C] text-[15px]">{act.name}</h4>
                        {act.highlight && (
                          <span
                            className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider text-white"
                            style={{ background: day.themeColor }}
                          >
                            必玩
                          </span>
                        )}
                      </div>
                      <p className="text-[#8B8178] text-sm leading-relaxed">{act.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar — 1 col */}
          <div className={`space-y-6 ${isInView ? 'animate-fade-in-up delay-500' : 'opacity-0'}`}>
            {/* Dining */}
            <div className="rounded-2xl bg-white border border-[#E8DFD0]/40 p-6">
              <h4 className="font-display text-base font-bold text-[#1C1C1C] mb-4 flex items-center gap-2">
                🍽️ 美食推荐
              </h4>
              <div className="space-y-4">
                {day.dining.map((d, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#F5F0E8] flex items-center justify-center text-[10px] font-bold text-[#8B8178]">
                      {d.meal}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-[#1C1C1C]">{d.place}</div>
                      <div className="text-xs text-[#8B8178] mt-0.5">{d.desc}</div>
                      <div className="text-xs font-semibold mt-1" style={{ color: day.themeColor }}>{d.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Accommodation */}
            <div className="rounded-2xl bg-white border border-[#E8DFD0]/40 p-6">
              <h4 className="font-display text-base font-bold text-[#1C1C1C] mb-3 flex items-center gap-2">
                🏨 住宿
              </h4>
              <p className="text-sm text-[#8B8178] leading-relaxed">{day.accommodation}</p>
            </div>

            {/* Tips */}
            <div className="rounded-2xl bg-gradient-to-br from-[#FEF9E7] to-[#FEFCF8] border border-[#F0D78C]/30 p-6">
              <h4 className="font-display text-base font-bold text-[#1C1C1C] mb-3 flex items-center gap-2">
                💡 小贴士
              </h4>
              <ul className="space-y-2">
                {day.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2 text-sm text-[#8B8178]">
                    <span className="text-[#D4A017] flex-shrink-0">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

/* ===== Sub-components ===== */

function HighlightCard({
  spot,
  themeColor,
  tall = false,
}: {
  spot: DayData['highlights'][0]
  themeColor: string
  tall?: boolean
}) {
  return (
    <div className={`group relative rounded-2xl overflow-hidden ${tall ? 'h-full min-h-[360px]' : 'h-[280px]'}`}>
      <img
        src={spot.image}
        alt={spot.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      {/* Tag */}
      {spot.tag && (
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-white text-[10px] font-bold tracking-wider" style={{ background: themeColor }}>
            {spot.tag}
          </span>
        </div>
      )}
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">{spot.icon}</span>
          <h4 className="font-display text-xl font-bold text-white">{spot.name}</h4>
        </div>
        <p className="text-white/70 text-sm leading-relaxed line-clamp-3">{spot.desc}</p>
      </div>
    </div>
  )
}

function SingleHighlight({
  spot,
  themeColor,
}: {
  spot: DayData['highlights'][0]
  themeColor: string
}) {
  return (
    <div className="group relative rounded-2xl overflow-hidden h-[280px] md:h-[340px]">
      <img
        src={spot.image}
        alt={spot.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="absolute bottom-0 left-0 p-8 md:p-10 max-w-xl">
        {spot.tag && (
          <span className="inline-block px-3 py-1 rounded-full text-white text-[10px] font-bold tracking-wider mb-3" style={{ background: themeColor }}>
            {spot.tag}
          </span>
        )}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{spot.icon}</span>
          <h4 className="font-display text-2xl font-bold text-white">{spot.name}</h4>
        </div>
        <p className="text-white/75 text-base leading-relaxed">{spot.desc}</p>
      </div>
    </div>
  )
}
