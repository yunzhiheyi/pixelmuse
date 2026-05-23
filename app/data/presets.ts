export interface Preset {
  id: string
  title: string
  description: string
  prompt: string
  size: string
  quality: string
  icon: string
  gradient: string
}

export interface Category {
  id: string
  name: string
  icon: string
  color: string
  description: string
  presets: Preset[]
}

export const categories: Category[] = [
  {
    id: 'ecommerce',
    name: '电商详情图',
    icon: '🛍️',
    color: 'from-orange-500 to-red-500',
    description: '高转化率的电商产品视觉',
    presets: [
      { id: 'ecom-white-bg', title: '白底产品图', description: '纯白背景，适合淘宝/京东主图', prompt: 'Product photography, [your product] centered on pure white background, studio lighting, soft shadows, high resolution, commercial photography, clean and minimal, 8k quality', size: '1024x1024', quality: 'high', icon: '⬜', gradient: 'from-gray-100 via-white to-gray-50' },
      { id: 'ecom-lifestyle', title: '场景化产品图', description: '生活场景中的产品展示', prompt: 'Lifestyle product photography, [your product] in a cozy modern home setting, natural window light, warm tones, depth of field, editorial style, premium feel, 8k', size: '1024x1536', quality: 'high', icon: '🏠', gradient: 'from-amber-200 via-orange-100 to-yellow-50' },
      { id: 'ecom-sale-poster', title: '促销海报', description: '节日大促活动海报', prompt: 'E-commerce sale promotional poster, vibrant gradient background with geometric shapes, bold typography area for discount text, festive atmosphere, gold and red tones, modern design, eye-catching layout', size: '1024x1536', quality: 'high', icon: '🏷️', gradient: 'from-red-500 via-rose-400 to-orange-400' },
      { id: 'ecom-packaging', title: '包装展示图', description: '产品包装盒效果图', prompt: 'Product packaging mockup, premium [your product] box design on marble surface, elegant studio lighting, luxury feel, gold foil details, minimalist design, professional commercial photography', size: '1024x1024', quality: 'high', icon: '📦', gradient: 'from-stone-300 via-amber-100 to-stone-200' },
      { id: 'ecom-detail', title: '产品细节特写', description: '突出材质和工艺的微距特写', prompt: 'Extreme close-up macro photography of [your product], showing texture and material details, shallow depth of field, studio rim lighting, premium quality feel, commercial product photography', size: '1024x1024', quality: 'high', icon: '🔍', gradient: 'from-slate-400 via-slate-300 to-zinc-200' },
      { id: 'ecom-flatlay', title: '平铺摆拍', description: '俯拍平铺构图，适合多产品展示', prompt: 'Flat lay product photography, top-down view, [your products] arranged aesthetically on light background, props and decorations, Instagram style, clean composition, soft natural light', size: '1024x1024', quality: 'high', icon: '📐', gradient: 'from-pink-100 via-rose-50 to-orange-50' },
    ],
  },
  {
    id: 'xiaohongshu',
    name: '小红书封面',
    icon: '📕',
    color: 'from-red-500 to-pink-500',
    description: '高点击率的种草笔记封面',
    presets: [
      { id: 'xhs-scenic', title: '景区打卡封面', description: '旅游景点打卡风格封面图', prompt: 'Stunning travel photography, beautiful scenic landscape of [location], golden hour lighting, a young woman in stylish outfit seen from behind looking at the view, dreamy atmosphere, travel blog cover style, vibrant colors, cinematic composition', size: '1024x1536', quality: 'high', icon: '🏔️', gradient: 'from-sky-400 via-cyan-300 to-emerald-200' },
      { id: 'xhs-food', title: '美食探店封面', description: '餐厅美食打卡封面', prompt: 'Food photography for social media, beautifully plated [dish name] on stylish restaurant table, warm ambient lighting, bokeh background showing cozy restaurant interior, overhead angle, appetizing colors, Instagram worthy shot', size: '1024x1536', quality: 'high', icon: '🍽️', gradient: 'from-orange-400 via-amber-300 to-yellow-200' },
      { id: 'xhs-fashion', title: '穿搭分享封面', description: 'OOTD 每日穿搭展示', prompt: 'Fashion OOTD photography, full body shot of a stylish outfit, [clothing description], urban street background, natural daylight, fashion magazine style, clean composition with space for text overlay, trendy aesthetic', size: '1024x1536', quality: 'high', icon: '👗', gradient: 'from-fuchsia-400 via-pink-300 to-rose-200' },
      { id: 'xhs-cafe', title: '咖啡探店封面', description: '文艺咖啡店打卡图', prompt: 'Aesthetic cafe photography, artisan latte art coffee cup on wooden table, cozy indie cafe interior background with warm lighting, plants and books, film photography style, soft warm tones, lifestyle aesthetic', size: '1024x1536', quality: 'high', icon: '☕', gradient: 'from-amber-600 via-orange-300 to-yellow-100' },
      { id: 'xhs-travel', title: '旅行日记封面', description: '旅行vlog日记风格封面', prompt: 'Travel diary cover photo, vintage film photography style, [destination] landmark at sunset, dreamy pastel sky, retro color grading, nostalgic atmosphere, journal-style composition with visual space for text', size: '1024x1536', quality: 'high', icon: '✈️', gradient: 'from-violet-400 via-purple-300 to-indigo-200' },
      { id: 'xhs-skincare', title: '护肤美妆封面', description: '护肤品/化妆品种草图', prompt: 'Beauty product flat lay, skincare and cosmetics arranged artistically on pink marble surface, rose petals and dried flowers as props, soft pastel lighting, clean minimal aesthetic, beauty blog cover style', size: '1024x1536', quality: 'high', icon: '💄', gradient: 'from-pink-300 via-rose-200 to-pink-100' },
    ],
  },
  {
    id: 'social-media',
    name: '社交媒体',
    icon: '📱',
    color: 'from-blue-500 to-cyan-500',
    description: '吸引眼球的社交平台配图',
    presets: [
      { id: 'social-avatar', title: '个人头像', description: '社交平台个性头像', prompt: 'Professional portrait avatar, [person description], soft studio lighting, clean solid color background, friendly expression, modern and approachable, high quality headshot, suitable for social media profile picture', size: '1024x1024', quality: 'high', icon: '👤', gradient: 'from-blue-400 via-indigo-300 to-purple-300' },
      { id: 'social-wechat-cover', title: '公众号封面', description: '微信公众号文章头图', prompt: 'WeChat article cover image, modern graphic design, [topic] themed illustration, clean layout with visual hierarchy, bold colors, minimalist style, professional and eye-catching, landscape format', size: '1536x1024', quality: 'high', icon: '💬', gradient: 'from-green-400 via-emerald-300 to-teal-200' },
      { id: 'social-event', title: '活动宣传图', description: '线下活动/直播预告海报', prompt: 'Event promotional poster, modern design with geometric elements, vibrant gradient background, space for event title and details, dynamic composition, professional typography layout, energetic and exciting feel', size: '1024x1536', quality: 'high', icon: '🎉', gradient: 'from-yellow-400 via-orange-400 to-red-400' },
      { id: 'social-quote', title: '金句配图', description: '励志/情感语录背景图', prompt: 'Inspirational quote background, beautiful minimalist landscape photography, soft dreamy atmosphere, pastel colors, large clean area for text overlay, calm and peaceful mood, high quality wallpaper style', size: '1024x1024', quality: 'high', icon: '💭', gradient: 'from-slate-300 via-blue-100 to-indigo-100' },
    ],
  },
  {
    id: 'branding',
    name: 'Logo & 品牌',
    icon: '✨',
    color: 'from-purple-500 to-indigo-500',
    description: '专业的品牌视觉设计',
    presets: [
      { id: 'brand-logo', title: '品牌 Logo', description: '简洁现代的品牌标志', prompt: 'Minimalist brand logo design, [brand name/concept], clean vector style, single color on white background, modern and memorable, geometric shapes, professional corporate identity, scalable design', size: '1024x1024', quality: 'high', icon: '🎯', gradient: 'from-indigo-500 via-purple-400 to-violet-400' },
      { id: 'brand-mascot', title: '品牌吉祥物', description: '可爱的品牌IP形象', prompt: 'Cute brand mascot character design, [animal/character description], 3D cartoon style, friendly expression, vibrant colors, simple clean background, suitable for brand identity, multiple poses reference sheet', size: '1024x1024', quality: 'high', icon: '🧸', gradient: 'from-amber-300 via-yellow-200 to-lime-200' },
      { id: 'brand-card', title: '名片设计', description: '高端商务名片效果图', prompt: 'Premium business card mockup, elegant minimalist design on [color] background, gold foil details, textured paper, realistic shadows, professional corporate style, front view on dark surface', size: '1536x1024', quality: 'high', icon: '💳', gradient: 'from-gray-700 via-gray-600 to-gray-500' },
      { id: 'brand-badge', title: '徽章/图标', description: '品牌徽章或应用图标', prompt: 'App icon or badge design, [concept] themed, modern gradient colors, rounded square shape, clean symbolic illustration, material design style, vibrant and recognizable, white background', size: '1024x1024', quality: 'high', icon: '🛡️', gradient: 'from-cyan-400 via-blue-400 to-indigo-500' },
    ],
  },
  {
    id: 'illustration',
    name: '插画设计',
    icon: '🎨',
    color: 'from-green-500 to-teal-500',
    description: '多种风格的创意插画',
    presets: [
      { id: 'illust-flat', title: '扁平风插画', description: '现代扁平设计风格', prompt: 'Flat design illustration, [scene description], modern minimalist style, bold geometric shapes, limited color palette, clean lines, digital art, suitable for web design and app UI', size: '1536x1024', quality: 'high', icon: '📊', gradient: 'from-teal-400 via-cyan-300 to-sky-200' },
      { id: 'illust-watercolor', title: '水彩风插画', description: '柔和水彩画风格', prompt: 'Watercolor illustration, [subject], soft flowing colors, artistic brush strokes, white paper texture background, delicate and dreamy, botanical style, hand-painted feel, gentle pastel tones', size: '1024x1024', quality: 'high', icon: '🖌️', gradient: 'from-rose-200 via-pink-100 to-purple-100' },
      { id: 'illust-3d', title: '3D 卡通', description: 'Pixar 风格 3D 卡通', prompt: '3D cartoon illustration, [character/scene description], Pixar style rendering, soft lighting, vibrant colors, cute and playful, smooth surfaces, cinematic quality, studio lighting setup', size: '1024x1024', quality: 'high', icon: '🧊', gradient: 'from-blue-300 via-sky-200 to-cyan-100' },
      { id: 'illust-pixel', title: '像素风', description: '复古像素艺术风格', prompt: 'Pixel art illustration, [scene description], retro 16-bit game style, limited color palette, crisp pixels, nostalgic gaming aesthetic, detailed sprite work, clean pixel grid', size: '1024x1024', quality: 'medium', icon: '👾', gradient: 'from-green-500 via-lime-400 to-yellow-300' },
      { id: 'illust-isometric', title: '等距插画', description: '2.5D 等距视角场景', prompt: 'Isometric illustration, [scene description], 2.5D perspective, colorful and detailed, clean vector style, miniature world feel, geometric precision, modern digital illustration', size: '1024x1024', quality: 'high', icon: '🏗️', gradient: 'from-violet-400 via-fuchsia-300 to-pink-200' },
    ],
  },
  {
    id: 'food',
    name: '美食摄影',
    icon: '🍜',
    color: 'from-amber-500 to-orange-500',
    description: '令人垂涎的美食视觉',
    presets: [
      { id: 'food-chinese', title: '中式美食', description: '中华料理美食摄影', prompt: 'Chinese cuisine food photography, [dish name], traditional ceramic plate, chopsticks, steaming hot, moody dark background, dramatic side lighting, appetizing colors, restaurant menu style', size: '1024x1024', quality: 'high', icon: '🥢', gradient: 'from-red-700 via-red-500 to-orange-400' },
      { id: 'food-dessert', title: '甜品蛋糕', description: '精致甜品特写', prompt: 'Pastry and dessert photography, [dessert description], elegant plating on fine china, soft pastel background, macro detail shots, powdered sugar dusting, bakery style, dreamy lighting', size: '1024x1024', quality: 'high', icon: '🍰', gradient: 'from-pink-200 via-rose-100 to-cream-50' },
      { id: 'food-coffee', title: '饮品咖啡', description: '咖啡/奶茶/饮品摄影', prompt: 'Beverage photography, artisan [drink name] in beautiful glass/cup, cafe table setting, latte art, ice cubes or steam visible, warm ambient lighting, lifestyle aesthetic, advertisement quality', size: '1024x1536', quality: 'high', icon: '🧋', gradient: 'from-amber-700 via-amber-500 to-yellow-300' },
      { id: 'food-japanese', title: '日式料理', description: '日本料理精致摆盘', prompt: 'Japanese cuisine photography, [dish name], traditional ceramic tableware, wooden table, zen minimalist presentation, natural light, wasabi and soy sauce details, kaiseki style plating', size: '1024x1024', quality: 'high', icon: '🍣', gradient: 'from-stone-500 via-amber-200 to-red-200' },
    ],
  },
  {
    id: 'realestate',
    name: '房产家居',
    icon: '🏡',
    color: 'from-emerald-500 to-green-500',
    description: '高品质的空间视觉展示',
    presets: [
      { id: 'real-modern-living', title: '现代简约客厅', description: '现代风格客厅室内设计', prompt: 'Modern minimalist living room interior design, open floor plan, large windows with natural light, neutral color palette with warm accents, designer furniture, indoor plants, architectural photography, wide angle lens', size: '1536x1024', quality: 'high', icon: '🛋️', gradient: 'from-stone-200 via-amber-50 to-white' },
      { id: 'real-nordic-bedroom', title: '北欧风卧室', description: '温馨北欧风格卧室', prompt: 'Scandinavian style bedroom interior, cozy and bright, white walls, light wood floors, hygge atmosphere, soft textiles, minimal decoration, morning sunlight through sheer curtains, interior design photography', size: '1536x1024', quality: 'high', icon: '🛏️', gradient: 'from-blue-50 via-sky-50 to-white' },
      { id: 'real-villa', title: '别墅外观', description: '高端别墅建筑效果图', prompt: 'Luxury modern villa exterior, architectural visualization, [style] design, swimming pool, landscaped garden, blue sky, golden hour lighting, real estate photography, drone aerial perspective', size: '1536x1024', quality: 'high', icon: '🏰', gradient: 'from-sky-400 via-blue-300 to-emerald-200' },
      { id: 'real-office', title: '商业办公空间', description: '现代办公室/商业空间设计', prompt: 'Modern office space interior design, open plan workspace, industrial chic style, exposed brick, designer lighting, collaborative areas, green plants, professional architectural photography', size: '1536x1024', quality: 'high', icon: '🏢', gradient: 'from-gray-400 via-slate-300 to-blue-200' },
    ],
  },
  {
    id: 'portrait',
    name: '人物肖像',
    icon: '🧑‍🎨',
    color: 'from-pink-500 to-rose-500',
    description: '专业的人像与角色设计',
    presets: [
      { id: 'portrait-pro', title: '职业形象照', description: '商务/职业形象照片', prompt: 'Professional corporate headshot, [person description], wearing business attire, confident expression, soft studio lighting, neutral grey background, sharp focus, LinkedIn profile photo style', size: '1024x1024', quality: 'high', icon: '💼', gradient: 'from-gray-500 via-gray-400 to-slate-300' },
      { id: 'portrait-artistic', title: '艺术写真', description: '文艺风格个人写真', prompt: 'Artistic portrait photography, [person description], creative lighting with rim light, cinematic color grading, emotional expression, shallow depth of field, fine art photography, magazine editorial style', size: '1024x1536', quality: 'high', icon: '📸', gradient: 'from-amber-400 via-orange-300 to-rose-300' },
      { id: 'portrait-anime', title: '动漫风头像', description: '日式动漫风格头像', prompt: 'Anime style character portrait, [character description], Japanese anime art style, detailed eyes, colorful hair, clean line art, cel shading, vibrant colors, manga illustration quality', size: '1024x1024', quality: 'high', icon: '🎌', gradient: 'from-blue-400 via-purple-400 to-pink-400' },
      { id: 'portrait-chibi', title: 'Q版形象', description: '可爱 Q 版卡通形象', prompt: 'Chibi character illustration, [person/character description], super deformed cute proportions, big head small body, kawaii style, pastel colors, simple clean background, sticker design quality', size: '1024x1024', quality: 'high', icon: '🎀', gradient: 'from-pink-300 via-purple-200 to-blue-200' },
    ],
  },
]
