import { useInView } from '../hooks/useInView'

const tipCategories = [
  {
    icon: '💰',
    title: '费用预估（4人）',
    color: '#D4A017',
    items: [
      { label: '往返机票', value: '¥2,000-4,000/人' },
      { label: '住宿5晚Villa', value: '¥1,200-2,500/人' },
      { label: '餐饮7天', value: '¥1,500-2,500/人' },
      { label: '包车+门票', value: '¥800-1,500/人' },
      { label: 'SPA+活动', value: '¥500-1,000/人' },
      { label: '购物伴手礼', value: '¥500-1,000/人' },
      { label: '总计约', value: '¥6,500-12,500/人', highlight: true },
    ],
  },
  {
    icon: '📋',
    title: '行前准备',
    color: '#1B6CA8',
    items: [
      { label: '护照', value: '有效期>6个月' },
      { label: '签证', value: '中国护照免签30天' },
      { label: '货币', value: '印尼盾(IDR)，建议到当地换' },
      { label: '语言', value: '英语+印尼语，景区英语通用' },
      { label: '电话卡', value: 'Telkomsel或XL，机场购买' },
      { label: '保险', value: '建议购买旅游意外险' },
      { label: '最佳季节', value: '4-10月（干季）' },
    ],
  },
  {
    icon: '⚠️',
    title: '注意事项',
    color: '#E74C3C',
    items: [
      { label: '防晒', value: '巴厘岛紫外线极强，SPF50+必备' },
      { label: '饮水', value: '只喝瓶装水，不喝自来水' },
      { label: '砍价', value: '市场购物从标价1/3开始砍' },
      { label: '寺庙', value: '需穿沙龙，女性生理期不可进入' },
      { label: '交通', value: '包车最便利，用Grab叫车也方便' },
      { label: '小费', value: '酒店/餐厅一般给1-2万IDR' },
      { label: '安全', value: '整体安全，但注意猴子和小偷' },
    ],
  },
  {
    icon: '📱',
    title: '必备APP',
    color: '#27AE60',
    items: [
      { label: 'Grab', value: '东南亚版滴滴，打车+外卖' },
      { label: 'Google Maps', value: '导航必备' },
      { label: 'Klook/KKday', value: '预订一日游和门票' },
      { label: 'Wise', value: '换汇汇率好' },
      { label: 'XE Currency', value: '实时汇率换算' },
      { label: '小红书', value: '查攻略和网红店' },
      { label: '翻译软件', value: '偶尔需要翻译印尼语' },
    ],
  },
]

export default function TipsSection() {
  const [ref, isInView] = useInView(0.05)

  return (
    <section id="tips" className="relative py-28 md:py-36 bg-[#FEFCF8]" ref={ref as any}>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8DFD0] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#27AE60]/5 text-[#27AE60] text-xs font-semibold tracking-[0.2em] uppercase mb-6">
            Travel Tips
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#1C1C1C]">
            实用
            <span className="text-gradient-jungle"> 旅行贴士</span>
          </h2>
          <p className="mt-4 text-[#8B8178] text-lg">
            出发前必看的实用信息，助你轻松玩转巴厘岛
          </p>
        </div>

        {/* Tips grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tipCategories.map((cat, ci) => (
            <div
              key={cat.title}
              className={`rounded-2xl bg-white border border-[#E8DFD0]/40 overflow-hidden hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-shadow duration-500 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${ci * 150 + 200}ms` }}
            >
              {/* Card header */}
              <div className="px-7 pt-7 pb-4 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: `${cat.color}12` }}
                >
                  {cat.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-[#1C1C1C]">
                  {cat.title}
                </h3>
              </div>

              {/* Items */}
              <div className="px-7 pb-7">
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-between py-3 ${
                      i < cat.items.length - 1 ? 'border-b border-[#F5F0E8]' : ''
                    } ${item.highlight ? 'mt-2 pt-4' : ''}`}
                  >
                    <span className={`text-sm ${item.highlight ? 'font-bold text-[#1C1C1C]' : 'text-[#8B8178]'}`}>
                      {item.label}
                    </span>
                    <span
                      className={`text-sm font-semibold ${item.highlight ? 'text-base' : ''}`}
                      style={{ color: item.highlight ? cat.color : '#1C1C1C' }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
