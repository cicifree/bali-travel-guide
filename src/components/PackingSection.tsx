import { useInView } from '../hooks/useInView'

const packingCategories = [
  {
    emoji: '👗',
    title: '衣物',
    items: ['比基尼/泳衣 x2-3', '防晒衣/薄外套', '沙滩裙/长裙', '运动鞋（火山徒步）', '人字拖', '遮阳帽', '沙龙（进寺庙用）', '短袖短裤若干'],
  },
  {
    emoji: '🧴',
    title: '护肤防晒',
    items: ['SPF50+防晒霜', '晒后修复芦荟胶', '防蚊喷雾', '面膜（晒后急救）', '卸妆水', '基础护肤品', '唇膏（防晒款）'],
  },
  {
    emoji: '📸',
    title: '电子设备',
    items: ['手机+充电宝', '相机/GoPro', '防水手机袋', '转换插头（两脚圆头）', '自拍杆/三脚架', '耳机', '数据线'],
  },
  {
    emoji: '💊',
    title: '药品健康',
    items: ['晕车/晕船药', '肠胃药', '创可贴', '驱蚊贴', '感冒药', '个人常用药', '口罩'],
  },
  {
    emoji: '🎒',
    title: '其他必备',
    items: ['护照+复印件', '少量美金/人民币', '信用卡/Visa', '防水袋', '小锁（行李箱用）', '墨镜', '纸巾/湿巾'],
  },
]

export default function PackingSection() {
  const [ref, isInView] = useInView(0.05)

  return (
    <section id="packing" className="relative py-28 md:py-36" ref={ref as any}>
      <div className="absolute inset-0 bg-gradient-to-b from-[#FEFCF8] to-[#F5F0E8]/30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8DFD0] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E67E22]/5 text-[#E67E22] text-xs font-semibold tracking-[0.2em] uppercase mb-6">
            Packing List
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-[#1C1C1C]">
            闺蜜出行
            <span className="text-gradient-gold"> 行李清单</span>
          </h2>
          <p className="mt-4 text-[#8B8178] text-lg">
            收拾行李不焦虑，照着这个清单打勾就对了 ✓
          </p>
        </div>

        {/* Packing grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {packingCategories.map((cat, ci) => (
            <div
              key={cat.title}
              className={`rounded-2xl bg-white border border-[#E8DFD0]/40 p-6 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-1 ${
                isInView ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${ci * 100 + 200}ms` }}
            >
              <div className="text-3xl mb-3">{cat.emoji}</div>
              <h3 className="font-display text-lg font-bold text-[#1C1C1C] mb-4">{cat.title}</h3>
              <ul className="space-y-2.5">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#8B8178] group">
                    <span className="flex-shrink-0 w-4 h-4 mt-0.5 rounded border-2 border-[#E8DFD0] group-hover:border-[#27AE60] group-hover:bg-[#27AE60]/10 transition-colors cursor-pointer" />
                    <span className="group-hover:text-[#1C1C1C] transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
