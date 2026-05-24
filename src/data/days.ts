export interface DayData {
  day: number
  date: string
  title: string
  subtitle: string
  theme: string
  themeColor: string
  emoji: string
  heroImage: string
  narrative: string
  highlights: HighlightSpot[]
  activities: Activity[]
  dining: DiningItem[]
  accommodation: string
  tips: string[]
}

export interface HighlightSpot {
  name: string
  desc: string
  image: string
  icon: string
  tag?: string
}

export interface Activity {
  time: string
  name: string
  desc: string
  icon: string
  highlight?: boolean
}

export interface DiningItem {
  meal: string
  place: string
  desc: string
  price: string
}

const P = (id: number, w = 1260) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

export const days: DayData[] = [
  {
    day: 1,
    date: 'Day 1',
    title: '上海 → 巴厘岛',
    subtitle: '启程 · 初遇巴厘',
    theme: '抵达日',
    themeColor: '#E67E22',
    emoji: '✈️',
    heroImage: P(1174732),  // tropical sunset beach
    narrative: '从浦东出发，跨越赤道，6.5小时后降落在这座诸神之岛。热带的湿润空气裹挟着鸡蛋花香扑面而来，巴厘岛用一场金巴兰海滩的绝美日落欢迎你们的到来。',
    highlights: [
      {
        name: '金巴兰海滩日落',
        desc: '脚踩细沙，面朝印度洋，在烤海鲜的烟火气中看太阳缓缓坠入海面——这是巴厘岛给你的第一份礼物',
        image: P(1631677),  // beautiful orange sunset sky
        icon: '🌅',
        tag: '必打卡',
      },
      {
        name: '水明漾 Villa',
        desc: '四个人住一整栋私人泳池Villa，热带花园环绕，推开门就是属于你们的度假世界',
        image: P(189296),  // tropical resort pool
        icon: '🏡',
      },
    ],
    activities: [
      { time: '08:00', name: '浦东机场出发', desc: '闺蜜团合影，旅程正式开始', icon: '🛫' },
      { time: '15:30', name: '抵达登巴萨', desc: '落地换汇、买Telkomsel电话卡', icon: '🛬' },
      { time: '17:00', name: '入住水明漾Villa', desc: '四人独栋泳池Villa，放下行李换上裙子', icon: '🏨' },
      { time: '18:30', name: '金巴兰海滩晚餐', desc: '海滩BBQ烤海鲜配绝美落日', icon: '🌅', highlight: true },
    ],
    dining: [
      { meal: '午餐', place: '飞机餐', desc: '航班含餐', price: '含机票' },
      { meal: '晚餐', place: '金巴兰海滩BBQ', desc: '烤龙虾、大虾配落日', price: '人均￥80-120' },
    ],
    accommodation: '水明漾独栋泳池Villa · 人均￥200-400/晚',
    tips: ['提前预约机场包车，约￥60-80', '市区换汇比机场划算', 'Telkomsel电话卡8GB约￥30'],
  },
  {
    day: 2,
    date: 'Day 2',
    title: '南部海岸线',
    subtitle: '悬崖 · 碧海 · 神庙',
    theme: '海岸探索',
    themeColor: '#1B6CA8',
    emoji: '🌊',
    heroImage: P(1320684),  // ocean cliff view
    narrative: '巴厘岛南海岸是一整部关于悬崖与海洋的史诗。70米高的断崖庙俯瞰印度洋，潘达瓦白沙滩藏在石灰岩之间，而OMNIA悬崖俱乐部的无边泳池，让你在云端与海平面之间找到完美的一天。',
    highlights: [
      {
        name: '漂浮早餐',
        desc: '在自家Villa泳池中享用漂浮早餐——热带水果、鲜花、阳光，这就是巴厘岛的早晨',
        image: P(1268855),  // tropical pool/breakfast scene
        icon: '🥞',
        tag: '出片率MAX',
      },
      {
        name: '乌鲁瓦图断崖庙',
        desc: '坐落在70米高悬崖上的千年古庙，脚下是蔚蓝印度洋的惊涛拍岸',
        image: P(2474689),  // Bali temple gate
        icon: '🛕',
        tag: '世界遗产',
      },
      {
        name: 'OMNIA 悬崖俱乐部',
        desc: '全球最炫酷的海崖Day Club，悬浮在碧蓝海面上的无边泳池与DJ台',
        image: P(1268871),  // beach club scene
        icon: '🎶',
        tag: '必体验',
      },
    ],
    activities: [
      { time: '08:00', name: '泳池漂浮早餐', desc: 'Villa泳池中的网红早餐', icon: '🥞', highlight: true },
      { time: '10:00', name: '乌鲁瓦图断崖庙', desc: '70米悬崖上的海上神庙', icon: '🛕' },
      { time: '12:30', name: 'Single Fin 悬崖餐厅', desc: '俯瞰碧蓝海面用餐', icon: '🍽️' },
      { time: '14:30', name: '潘达瓦海滩', desc: '藏在悬崖间的隐秘白沙滩', icon: '🏖️' },
      { time: '17:00', name: 'OMNIA Dayclub', desc: '悬崖无边泳池看日落', icon: '🎶', highlight: true },
    ],
    dining: [
      { meal: '早餐', place: '漂浮早餐', desc: '热带水果+咖啡+吐司', price: '人均￥60-100' },
      { meal: '午餐', place: 'Single Fin', desc: '西式简餐+鸡尾酒', price: '人均￥120-180' },
      { meal: '晚餐', place: "Naughty Nuri's", desc: '网红猪肋排', price: '人均￥100-150' },
    ],
    accommodation: '继续住水明漾Villa',
    tips: ['断崖庙猴子多，收好手机墨镜', '进庙需穿沙龙（门口免费借）', 'OMNIA建议提前官网预约'],
  },
  {
    day: 3,
    date: 'Day 3',
    title: '佩尼达岛',
    subtitle: '精灵坠崖 · 破碎海滩',
    theme: '离岛冒险',
    themeColor: '#27AE60',
    emoji: '🏝️',
    heroImage: P(3225528),  // Nusa Penida cliff / tropical island aerial
    narrative: '乘快艇45分钟抵达佩尼达岛——巴厘岛旁那个还未被过度开发的原始天堂。T-Rex形状的精灵坠崖是全网出片率TOP1的景点，破碎海滩的天然拱桥美到不真实，而与魔鬼鱼同游的浮潜将成为这趟旅行最难忘的记忆。',
    highlights: [
      {
        name: '精灵坠崖 Kelingking',
        desc: '从悬崖顶部俯瞰，T-Rex形状的海岬配上翡翠色海水，巴厘岛出片率TOP1——光是站在这里就值回整趟旅程',
        image: P(1591373),  // aerial ocean / cliff drone view
        icon: '📸',
        tag: '地标级',
      },
      {
        name: '破碎海滩',
        desc: '大自然用亿万年的时间凿出一座天然拱桥，碧绿海水在岩石中央形成完美的圆形泻湖',
        image: P(1450353),  // tropical beach clear water
        icon: '🌀',
      },
      {
        name: '浮潜看Manta',
        desc: '在Manta Point与3-5米翼展的魔鬼鱼同游，遇见率极高，感受海洋的温柔与壮阔',
        image: P(3046637),  // coral reef snorkeling
        icon: '🐠',
        tag: '此生必试',
      },
    ],
    activities: [
      { time: '06:30', name: '快艇出发', desc: '沙努尔码头出发，约45分钟', icon: '🚤' },
      { time: '08:30', name: '精灵坠崖', desc: 'T-Rex悬崖，全网出片TOP1', icon: '📸', highlight: true },
      { time: '10:30', name: '破碎海滩', desc: '天然拱桥+碧绿泻湖', icon: '🌀' },
      { time: '11:30', name: "Angel's Billabong", desc: '悬崖边天然无边泳池', icon: '🤿' },
      { time: '13:00', name: '钻石海滩', desc: '白沙碧海悬崖三重奏', icon: '💎' },
      { time: '15:30', name: 'Manta浮潜', desc: '与魔鬼鱼同游', icon: '🐠', highlight: true },
    ],
    dining: [
      { meal: '早餐', place: '酒店简餐', desc: '早起赶船', price: '含住宿' },
      { meal: '午餐', place: '岛上餐厅', desc: '印尼炒饭+椰子水', price: '人均￥30-50' },
      { meal: '晚餐', place: 'Warung Babi Guling', desc: '烤乳猪名店', price: '人均￥50-80' },
    ],
    accommodation: '继续住水明漾Villa',
    tips: ['一日游报团约￥200-300/人含船票', '岛上路况差建议包车', '防晒SPF50+必备', '备好晕船药'],
  },
  {
    day: 4,
    date: 'Day 4',
    title: '乌布文化之旅',
    subtitle: '梯田 · 猴林 · 艺术',
    theme: '文化探索',
    themeColor: '#1E8449',
    emoji: '🌿',
    heroImage: P(2100804),  // rice terrace
    narrative: '告别海岸线，深入巴厘岛翠绿的心脏——乌布。这里是艺术家的天堂、瑜伽修行者的圣地。层层叠叠的德格拉朗梯田从山顶倾泻而下，圣猴在千年古庙间嬉戏，瀑布在热带雨林中轰鸣，一切都被绿色温柔地包裹。',
    highlights: [
      {
        name: '德格拉朗梯田',
        desc: '巴厘岛的标志性名片——翡翠色的水稻梯田层层叠叠延伸到天际。网红大秋千就在这里，在百米高空荡向丛林深处',
        image: P(2100804),  // rice terrace (same, it's a perfect match)
        icon: '🌾',
        tag: '必打卡',
      },
      {
        name: 'Tegenungan 瀑布',
        desc: '乌布最容易抵达的瀑布，25米高的水帘从岩壁倾泻而下，可以在瀑布下游泳拍照',
        image: P(2404843),  // waterfall
        icon: '💧',
      },
      {
        name: '花瓣SPA',
        desc: '2小时巴厘岛传统SPA：从精油按摩到花瓣浴，走了一天的疲劳在玫瑰与茉莉的花香中彻底消散',
        image: P(3757952),  // spa massage
        icon: '💆‍♀️',
        tag: '必体验',
      },
    ],
    activities: [
      { time: '08:00', name: '包车前往乌布', desc: '约1.5小时车程', icon: '🚗' },
      { time: '10:00', name: '德格拉朗梯田', desc: '网红秋千+鸟巢拍照', icon: '🌾', highlight: true },
      { time: '12:30', name: '乌布皇宫+市场', desc: '皇家建筑+砍价购物', icon: '🏛️' },
      { time: '14:30', name: '圣猴森林', desc: '千年寺庙+数百只猕猴', icon: '🐒' },
      { time: '16:30', name: 'Tegenungan 瀑布', desc: '在瀑布下游泳拍照', icon: '💧' },
      { time: '18:30', name: '花瓣SPA', desc: '精油按摩+花瓣浴', icon: '💆‍♀️', highlight: true },
    ],
    dining: [
      { meal: '早餐', place: 'Villa早餐', desc: '退房前享用', price: '含住宿' },
      { meal: '午餐', place: 'Locavore', desc: '乌布顶级Fine Dining', price: '人均￥200-350' },
      { meal: '晚餐', place: '脏鸭餐厅', desc: '巴厘岛名菜脏鸭饭', price: '人均￥80-120' },
    ],
    accommodation: '乌布丛林无边泳池Villa · 人均￥300-500/晚',
    tips: ['市场砍价从标价1/3开始', '秋千建议早上去人少', '猴林不带食物和亮色饰品', 'SPA推荐Karsa Spa性价比极高'],
  },
  {
    day: 5,
    date: 'Day 5',
    title: '火山与圣泉',
    subtitle: '日出 · 咖啡 · 净化',
    theme: '灵修之旅',
    themeColor: '#D4A017',
    emoji: '⛩️',
    heroImage: P(1658967),  // volcano sunrise
    narrative: '凌晨3点半出发，在星空下徒步登上巴杜尔活火山。当第一缕阳光刺破云海，整个巴厘岛在你脚下苏醒——这是你此生看过最震撼的日出。下山后泡火山温泉、品猫屎咖啡、在千年圣泉中参与净化仪式，感受巴厘岛最深处的灵魂。',
    highlights: [
      {
        name: '巴杜尔火山日出',
        desc: '凌晨徒步2小时登上1717米的活火山顶，在云海之上迎接东方的第一缕金光——此生难忘',
        image: P(3244513),  // volcano with clouds
        icon: '🌋',
        tag: '此生必看',
      },
      {
        name: '圣泉寺',
        desc: '千年圣泉从地下涌出，在石雕龙口中喷洒而出。排队依次接受每一道泉水的洗礼，感受巴厘岛印度教的虔诚与宁静',
        image: P(2587004),  // Bali temple in water
        icon: '🙏',
        tag: '灵性体验',
      },
      {
        name: '水神庙',
        desc: '巴厘岛最"仙"的寺庙，漂浮在布拉坦湖面上，云雾缭绕时宛如仙境',
        image: P(2166559),  // Bali temple tanah lot
        icon: '🛕',
      },
    ],
    activities: [
      { time: '03:30', name: '火山日出徒步', desc: '2小时登顶看云海日出', icon: '🌋', highlight: true },
      { time: '08:00', name: '火山温泉', desc: '天然温泉中放松身心', icon: '♨️' },
      { time: '10:30', name: '猫屎咖啡庄园', desc: '品世界最贵的Luwak咖啡', icon: '☕' },
      { time: '13:00', name: '圣泉寺', desc: '参与千年净化仪式', icon: '🙏', highlight: true },
      { time: '15:30', name: '水神庙', desc: '湖上仙境般的神庙', icon: '🛕' },
      { time: '18:00', name: '梯田下午茶', desc: '面朝稻田的悠闲时光', icon: '🍵' },
    ],
    dining: [
      { meal: '早餐', place: '火山顶', desc: '向导准备的热饮简餐', price: '含登山费' },
      { meal: '午餐', place: 'Bali Pulina', desc: '咖啡庄园自助餐', price: '人均￥50-80' },
      { meal: '晚餐', place: 'Swept Away', desc: '河谷浪漫晚餐', price: '人均￥150-250' },
    ],
    accommodation: '继续住乌布丛林Villa',
    tips: ['登火山穿运动鞋', '凌晨山上冷带外套', '圣泉寺需穿沙龙', '火山团约￥150-250/人'],
  },
  {
    day: 6,
    date: 'Day 6',
    title: '水明漾·库塔',
    subtitle: '冲浪 · Beach Club · 海神庙',
    theme: '活力之日',
    themeColor: '#EC7063',
    emoji: '🏄‍♀️',
    heroImage: P(1295138),  // surf wave
    narrative: '最后的完整一天，用最巴厘岛的方式度过。清晨在库塔海滩学冲浪，午后在Potato Head喝着鸡尾酒晒太阳，傍晚驱车前往海神庙看巴厘岛最标志性的日落，晚上用一顿La Lucciola海景晚餐为这场旅行画上完美句号。',
    highlights: [
      {
        name: '库塔冲浪',
        desc: '巴厘岛是全球冲浪圣地！2小时新手课程，在教练指导下站上浪板的那一刻，你会爱上这项运动',
        image: P(416676),  // surfing
        icon: '🏄‍♀️',
        tag: '必体验',
      },
      {
        name: 'Potato Head Beach Club',
        desc: '巴厘岛最有设计感的Beach Club，整座建筑由回收百叶窗打造。无边泳池、DJ音乐、冰凉鸡尾酒——完美午后',
        image: P(261102),  // beach club / pool
        icon: '🎨',
        tag: '网红地标',
      },
      {
        name: '海神庙日落',
        desc: '巴厘岛最具标志性的海上神庙，涨潮时孤立在海中。落日余晖下的剪影是每个到巴厘岛的人必拍的一张照片',
        image: P(2166559),  // Bali temple tanah lot
        icon: '⛩️',
        tag: '标志性',
      },
    ],
    activities: [
      { time: '07:00', name: '库塔冲浪课', desc: '2小时新手冲浪体验', icon: '🏄‍♀️', highlight: true },
      { time: '10:00', name: '水明漾精品购物', desc: '设计师小店淘伴手礼', icon: '🛍️' },
      { time: '12:00', name: 'Potato Head', desc: '最有设计感的Beach Club', icon: '🎨', highlight: true },
      { time: '15:00', name: 'Finns Beach Club', desc: '无边泳池+DJ+鸡尾酒', icon: '🍹' },
      { time: '17:30', name: '海神庙日落', desc: '巴厘岛标志性日落', icon: '⛩️', highlight: true },
      { time: '20:00', name: '闺蜜告别晚餐', desc: 'La Lucciola海景晚餐', icon: '🥂' },
    ],
    dining: [
      { meal: '早餐', place: '酒店', desc: '退房前享用', price: '含住宿' },
      { meal: '午餐', place: 'Potato Head', desc: 'Beach Club午餐', price: '人均￥150-250' },
      { meal: '晚餐', place: 'La Lucciola', desc: '意大利海景餐厅', price: '人均￥200-300' },
    ],
    accommodation: '库塔/水明漾酒店（近机场）',
    tips: ['冲浪课约￥100-150/人', 'Potato Head周末需预约', '海神庙日落17:30-18:00最佳', '多买精油手工皂做伴手礼'],
  },
  {
    day: 7,
    date: 'Day 7',
    title: '巴厘岛 → 上海',
    subtitle: '再见 · 诸神之岛',
    theme: '返程日',
    themeColor: '#8B8178',
    emoji: '🌺',
    heroImage: P(931177),  // frangipani flower (tropical)
    narrative: '最后的早晨，不设闹钟。慢悠悠吃完最后一顿巴厘风味早餐，在酒店附近买好最后的伴手礼，带着7天的阳光、海盐和满满的照片飞回上海。巴厘岛不说再见，只说下次见。',
    highlights: [
      {
        name: '最后的巴厘早晨',
        desc: '不赶行程的早晨是最奢侈的。在阳台上喝一杯巴厘岛咖啡，听着鸡蛋花树上的鸟鸣，把这份宁静打包带回家',
        image: P(585750),  // coffee plantation / morning scene
        icon: '☀️',
      },
    ],
    activities: [
      { time: '08:00', name: '最后的早餐', desc: '慢慢享受巴厘岛的早晨', icon: '☀️' },
      { time: '09:30', name: '最后购物', desc: '买遗漏的伴手礼', icon: '🛍️' },
      { time: '11:00', name: '前往机场', desc: '提前3小时到达办退税', icon: '🚗' },
      { time: '14:00', name: '登巴萨起飞', desc: '满载回忆飞回上海', icon: '✈️' },
      { time: '21:00', name: '抵达上海', desc: '安全到家！', icon: '🏠' },
    ],
    dining: [
      { meal: '早餐', place: '酒店', desc: '最后的巴厘风味', price: '含住宿' },
      { meal: '午餐', place: '机场', desc: '登机前简餐', price: '人均￥60-100' },
      { meal: '晚餐', place: '飞机餐', desc: '航班含餐', price: '含机票' },
    ],
    accommodation: '飞机上 ✈️',
    tips: ['机场免税店值得逛', '退税需出示购物小票', '注意行李重量', '记得发朋友圈！📸'],
  },
]
