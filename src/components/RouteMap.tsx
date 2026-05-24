import { useInView } from '../hooks/useInView'

/*
 * Bali Island Illustrated Route Map
 * Cute hand-drawn style with colored dots per day, no crossing lines
 */

interface MapLocation {
  day: number
  label: string
  emoji: string
  x: number
  y: number
}

// Carefully positioned to avoid overlapping labels and crossing routes
const locations: MapLocation[] = [
  // Day 1 — South (Airport area)
  { day: 1, label: '登巴萨机场', emoji: '✈️', x: 395, y: 385 },
  { day: 1, label: '水明漾', emoji: '🏨', x: 248, y: 308 },
  { day: 1, label: '金巴兰', emoji: '🌅', x: 310, y: 380 },
  // Day 2 — Far South
  { day: 2, label: '乌鲁瓦图', emoji: '🛕', x: 275, y: 425 },
  { day: 2, label: '潘达瓦海滩', emoji: '🏖️', x: 345, y: 418 },
  // Day 3 — Nusa Penida (southeast island)
  { day: 3, label: '佩尼达岛', emoji: '🏝️', x: 478, y: 432 },
  { day: 3, label: '精灵坠崖', emoji: '📸', x: 445, y: 462 },
  // Day 4 — Central (Ubud)
  { day: 4, label: '乌布', emoji: '🌿', x: 355, y: 248 },
  { day: 4, label: '德格拉朗梯田', emoji: '🌾', x: 365, y: 205 },
  // Day 5 — North
  { day: 5, label: '巴杜尔火山', emoji: '🌋', x: 385, y: 145 },
  { day: 5, label: '圣泉寺', emoji: '🙏', x: 412, y: 198 },
  { day: 5, label: '水神庙', emoji: '⛩️', x: 282, y: 172 },
  // Day 6 — West coast
  { day: 6, label: '库塔冲浪', emoji: '🏄‍♀️', x: 265, y: 348 },
  { day: 6, label: '海神庙', emoji: '⛩️', x: 195, y: 282 },
]

const dayMeta = [
  { day: 1, color: '#E67E22', label: 'D1 抵达', emoji: '✈️' },
  { day: 2, color: '#1B6CA8', label: 'D2 南岸', emoji: '🌊' },
  { day: 3, color: '#27AE60', label: 'D3 离岛', emoji: '🏝️' },
  { day: 4, color: '#1E8449', label: 'D4 乌布', emoji: '🌿' },
  { day: 5, color: '#D4A017', label: 'D5 火山', emoji: '⛩️' },
  { day: 6, color: '#EC7063', label: 'D6 冲浪', emoji: '🏄‍♀️' },
  { day: 7, color: '#8B8178', label: 'D7 返程', emoji: '🌺' },
]

const getDayColor = (day: number) => dayMeta.find((d) => d.day === day)?.color || '#8B8178'

export default function RouteMap() {
  const [ref, isInView] = useInView(0.1)

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-[#FEFCF8] to-[#F5F0E8]/40" ref={ref as any}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className={`text-center mb-14 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1B6CA8]/5 text-[#1B6CA8] text-xs font-semibold tracking-[0.2em] uppercase mb-6">
            Route Overview
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#1C1C1C]">
            行程
            <span className="text-gradient-ocean"> 路线总览</span>
          </h2>
          <p className="mt-4 text-[#8B8178] text-lg max-w-2xl mx-auto">
            7天横跨巴厘岛南北，从海岸悬崖到火山之巅，从热带雨林到离岛秘境
          </p>
        </div>

        <div className={`relative ${isInView ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
          <div className="relative max-w-4xl mx-auto bg-white rounded-3xl border border-[#E8DFD0]/60 shadow-[0_20px_60px_rgba(0,0,0,0.06)] overflow-hidden">
            <svg viewBox="0 0 620 540" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
              {/* ====== Ocean background ====== */}
              <rect width="620" height="540" fill="#EFF8FF" rx="0" />
              {/* Subtle wave pattern */}
              <defs>
                <pattern id="waves" x="0" y="0" width="80" height="16" patternUnits="userSpaceOnUse">
                  <path d="M0 8 Q20 2 40 8 Q60 14 80 8" stroke="#D6ECFA" strokeWidth="0.8" fill="none" />
                </pattern>
                <filter id="softglow">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                {/* Hand-drawn dashed line style */}
                <filter id="handdrawn">
                  <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="3" result="noise" seed="2" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="1" xChannelSelector="R" yChannelSelector="G" />
                </filter>
              </defs>
              <rect width="620" height="540" fill="url(#waves)" opacity="0.6" />

              {/* ====== Bali main island — hand-drawn style ====== */}
              <path
                d="M170,295 C165,275 172,252 188,232 C200,218 215,207 232,198 
                   C248,190 264,183 280,177 C296,172 312,168 328,164 
                   C344,160 360,158 376,160 C392,162 406,168 418,178 
                   C428,188 436,200 440,214 C443,228 440,242 434,254 
                   C428,266 420,276 415,286 C410,296 408,306 412,316 
                   C416,326 422,336 424,346 C426,356 422,366 416,374 
                   C408,386 394,394 380,400 C366,406 350,410 334,412 
                   C318,414 302,412 288,408 C274,404 262,396 252,386 
                   C242,376 234,366 226,358 C218,350 208,344 198,340 
                   C188,336 180,334 174,328 C168,320 164,310 166,300 
                   C167,296 168,294 170,295 Z"
                fill="#E8DFC8"
                stroke="#C8BFA8"
                strokeWidth="2"
                strokeLinejoin="round"
                filter="url(#handdrawn)"
              />
              {/* Green interior terrain */}
              <path
                d="M220,310 C230,285 258,262 290,248 C315,238 342,232 365,235 
                   C385,238 400,248 405,265 C408,280 400,295 385,308 
                   C368,322 345,330 320,335 C295,338 272,335 255,325 
                   C240,316 228,310 220,310 Z"
                fill="#D4E8C4"
                opacity="0.5"
                filter="url(#handdrawn)"
              />
              {/* Mountain peaks (north) — cute triangles */}
              <path d="M335,170 L345,150 L355,170 Z" fill="#B8C8A8" opacity="0.7" stroke="#A0B090" strokeWidth="0.8" />
              <path d="M365,162 L378,138 L391,162 Z" fill="#A8B898" opacity="0.8" stroke="#90A880" strokeWidth="0.8" />
              <path d="M350,165 L360,148 L370,165 Z" fill="#B0C0A0" opacity="0.6" stroke="#98B088" strokeWidth="0.8" />
              {/* Small clouds near mountains */}
              <ellipse cx="335" cy="142" rx="18" ry="6" fill="white" opacity="0.5" />
              <ellipse cx="402" cy="135" rx="14" ry="5" fill="white" opacity="0.4" />

              {/* ====== Nusa Penida island ====== */}
              <path
                d="M415,418 C428,412 448,415 468,422 C482,428 492,438 496,450 
                   C498,460 494,470 484,476 C474,482 460,483 448,480 
                   C436,476 426,468 420,458 C414,448 410,436 408,426 
                   C407,420 410,416 415,418 Z"
                fill="#E8DFC8"
                stroke="#C8BFA8"
                strokeWidth="1.5"
                strokeLinejoin="round"
                filter="url(#handdrawn)"
              />
              {/* Nusa Penida green */}
              <ellipse cx="456" cy="445" rx="25" ry="15" fill="#D4E8C4" opacity="0.4" />

              {/* ====== Tiny palm trees decoration ====== */}
              {[[200,270], [415,280], [340,340], [230,340], [380,220]].map(([tx, ty], i) => (
                <g key={`tree-${i}`} transform={`translate(${tx},${ty}) scale(0.5)`}>
                  <line x1="0" y1="0" x2="0" y2="-14" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
                  <path d="M0,-14 C-8,-20 -12,-14 -8,-10" fill="#5B8C3C" opacity="0.7" />
                  <path d="M0,-14 C8,-20 12,-14 8,-10" fill="#6B9C4C" opacity="0.7" />
                  <path d="M0,-16 C-6,-24 -10,-18 -6,-14" fill="#4B7C2C" opacity="0.6" />
                </g>
              ))}

              {/* ====== Small boat between islands ====== */}
              <g transform="translate(388,415) rotate(-15)">
                <path d="M-8,0 Q0,-5 8,0 Q0,3 -8,0 Z" fill="#C8BFA8" stroke="#A09880" strokeWidth="0.5" />
                <line x1="0" y1="0" x2="0" y2="-8" stroke="#A09880" strokeWidth="0.5" />
                <path d="M0,-8 Q4,-6 0,-3" fill="#EEE" opacity="0.6" />
              </g>

              {/* ====== Location dots — each day has its own color ====== */}
              {locations.map((loc, i) => {
                const color = getDayColor(loc.day)
                return (
                  <g key={i}>
                    {/* Outer glow ring */}
                    <circle cx={loc.x} cy={loc.y} r="14" fill={color} opacity="0.08">
                      <animate attributeName="r" values="14;20;14" dur="4s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
                      <animate attributeName="opacity" values="0.1;0;0.1" dur="4s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
                    </circle>
                    {/* Dot with white border */}
                    <circle cx={loc.x} cy={loc.y} r="7" fill={color} stroke="white" strokeWidth="2.5" filter="url(#softglow)" />
                    {/* Inner highlight */}
                    <circle cx={loc.x - 1.5} cy={loc.y - 1.5} r="2" fill="white" opacity="0.5" />
                    {/* Emoji + label */}
                    <text
                      x={loc.x}
                      y={loc.y - 16}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      fill="#4A4540"
                      fontFamily="'DM Sans', 'Noto Serif SC', sans-serif"
                    >
                      {loc.emoji} {loc.label}
                    </text>
                  </g>
                )
              })}

              {/* ====== Compass rose — cute style ====== */}
              <g transform="translate(556, 58)">
                <circle r="24" fill="white" opacity="0.85" stroke="#D4CFC5" strokeWidth="0.8" />
                <text y="-9" textAnchor="middle" fontSize="9" fill="#8B8178" fontWeight="bold" fontFamily="'Playfair Display',serif">N</text>
                <text y="15" textAnchor="middle" fontSize="7" fill="#C8C0B8" fontFamily="'Playfair Display',serif">S</text>
                <text x="-12" y="3" textAnchor="middle" fontSize="7" fill="#C8C0B8" fontFamily="'Playfair Display',serif">W</text>
                <text x="12" y="3" textAnchor="middle" fontSize="7" fill="#C8C0B8" fontFamily="'Playfair Display',serif">E</text>
                <polygon points="0,-6 -2.5,0 2.5,0" fill="#E74C3C" opacity="0.8" />
                <polygon points="0,6 -2.5,0 2.5,0" fill="#C8C0B8" opacity="0.6" />
              </g>

              {/* ====== Decorative labels ====== */}
              <text x="100" y="470" fontSize="16" fill="#A0C8E8" fontStyle="italic" fontFamily="'Playfair Display', serif" opacity="0.5" letterSpacing="3">
                Indian Ocean
              </text>
              <text x="85" y="210" fontSize="11" fill="#A0C8E8" fontStyle="italic" fontFamily="'Playfair Display', serif" opacity="0.4" transform="rotate(-25 85 210)" letterSpacing="2">
                Bali Strait
              </text>
              <text x="440" y="408" fontSize="10" fill="#A0C8E8" fontStyle="italic" fontFamily="'Playfair Display', serif" opacity="0.4" letterSpacing="1">
                Nusa Penida
              </text>

              {/* ====== Title in map ====== */}
              <text x="30" y="38" fontSize="18" fontWeight="700" fill="#4A4540" fontFamily="'Playfair Display', 'Noto Serif SC', serif" letterSpacing="1">
                🌴 Bali Island
              </text>
              <text x="30" y="56" fontSize="10" fill="#8B8178" fontFamily="'DM Sans', sans-serif">
                7天5晚行程路线图
              </text>
            </svg>

            {/* Legend bar */}
            <div className="px-6 py-5 border-t border-[#E8DFD0]/40 bg-[#FEFCF8]/80">
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
                {dayMeta.map((dm) => (
                  <a
                    key={dm.day}
                    href={`#day-${dm.day}`}
                    className="flex items-center gap-2 text-xs font-medium text-[#8B8178] hover:text-[#1C1C1C] transition-colors group"
                  >
                    <span
                      className="w-3 h-3 rounded-full group-hover:scale-125 transition-transform shadow-sm"
                      style={{ background: dm.color }}
                    />
                    <span>{dm.emoji} {dm.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
