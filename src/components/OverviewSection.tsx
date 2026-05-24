import { useInView } from '../hooks/useInView'

const highlights = [
  {
    icon: '🛕',
    title: '千庙之岛',
    desc: '巴厘岛拥有超过2万座印度教神庙，海神庙、圣泉寺、乌鲁瓦图断崖庙都是必打卡圣地',
    color: 'from-[#D4A017] to-[#F0D78C]',
  },
  {
    icon: '🏄‍♀️',
    title: '冲浪天堂',
    desc: '库塔、水明漾和乌鲁瓦图海域拥有世界级浪点，新手和高手都能找到属于自己的浪',
    color: 'from-[#1B6CA8] to-[#5DADE2]',
  },
  {
    icon: '🌿',
    title: '乌布秘境',
    desc: '梯田瑜伽、猴林漫步、瀑布跳水，在乌布你可以找到巴厘岛最原始的自然之美',
    color: 'from-[#1E8449] to-[#27AE60]',
  },
  {
    icon: '🍹',
    title: '网红Beach Club',
    desc: 'Potato Head、Finns、OMNIA，在无边泳池边喝着鸡尾酒看日落是巴厘岛的正确打开方式',
    color: 'from-[#E67E22] to-[#F1948A]',
  },
  {
    icon: '💆‍♀️',
    title: 'SPA圣地',
    desc: '巴厘岛传统SPA全球闻名，花瓣浴、热石按摩、精油护理，人均￥100享受奢华级服务',
    color: 'from-[#EC7063] to-[#F5B7B1]',
  },
  {
    icon: '📸',
    title: '出片率MAX',
    desc: '天空之门、网红秋千、悬崖餐厅、漂浮早餐，每一个角落都是天然的摄影棚',
    color: 'from-[#8E44AD] to-[#BB8FCE]',
  },
]

export default function OverviewSection() {
  const [ref, isInView] = useInView(0.1)

  return (
    <section id="overview" className="relative py-28 md:py-36 bg-[#FEFCF8]" ref={ref as any}>
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8DFD0] to-transparent" />
      <div
        className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #D4A017, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className={`text-center mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#0A3D62]/5 text-[#0A3D62] text-xs font-semibold tracking-[0.2em] uppercase mb-6">
            Trip Overview
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#1C1C1C] leading-tight">
            为什么选择
            <span className="text-gradient-ocean"> 巴厘岛</span>
            ？
          </h2>
          <p className="mt-6 text-lg text-[#8B8178] max-w-2xl mx-auto leading-relaxed font-body">
            这座印度洋上的明珠，集合了碧海蓝天、热带雨林、千年神庙与极致SPA，
            是闺蜜旅行的终极目的地
          </p>
        </div>

        {/* Highlights grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <div
              key={item.title}
              className={`group relative p-8 rounded-2xl bg-white border border-[#E8DFD0]/60 hover:border-transparent hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-500 cursor-default ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 100 + 200}ms` }}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

              <div className="relative z-10">
                <span className="text-4xl mb-5 block group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
                <h3 className="font-display text-xl font-bold text-[#1C1C1C] mb-3">
                  {item.title}
                </h3>
                <p className="text-[#8B8178] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Corner decoration */}
              <div className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br ${item.color} opacity-10 group-hover:opacity-20 group-hover:scale-150 transition-all duration-500`} />
            </div>
          ))}
        </div>

        {/* Flight info card */}
        <div className={`mt-20 relative rounded-3xl overflow-hidden ${isInView ? 'animate-fade-in-up delay-800' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A3D62] to-[#1B6CA8]" />
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm-24 24v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative z-10 p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
                ✈️ 上海 → 巴厘岛（登巴萨）
              </h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-lg">
                直飞约6.5小时 · 多家航空公司可选（印尼鹰航/南航/东航/春秋航空）· 
                提前1-2个月订票性价比最高 · 印尼对中国护照免签30天
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              {[
                { label: '直飞', value: '6.5h', sub: '浦东/虹桥出发' },
                { label: '免签', value: '30天', sub: '持中国护照' },
                { label: '时差', value: '0h', sub: '与北京同区' },
                { label: '参考', value: '¥2-4k', sub: '往返含税' },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl px-5 py-4 text-center min-w-[100px]">
                  <div className="text-white/50 text-xs mb-1">{item.label}</div>
                  <div className="font-display text-xl font-bold text-white">{item.value}</div>
                  <div className="text-white/40 text-[10px] mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
