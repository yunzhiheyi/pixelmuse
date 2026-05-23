<script setup lang="ts">
definePageMeta({ layout: 'default' })

const tok = useTokens()
const router = useRouter()

const pmCategories = [
  { id: 'all', name: '全部', icon: '◇' },
  { id: 'ecom', name: '电商详情', icon: '🛍', hot: true },
  { id: 'xhs', name: '小红书封面', icon: '📕' },
  { id: 'social', name: '社交媒体', icon: '📱' },
  { id: 'logo', name: 'Logo & 品牌', icon: '◆' },
  { id: 'illust', name: '插画设计', icon: '🎨' },
  { id: 'food', name: '美食摄影', icon: '🍽' },
  { id: 'home', name: '房产家居', icon: '🏠' },
  { id: 'portrait', name: '人物肖像', icon: '👤' },
]

interface Template {
  id: string
  cat: string
  name: string
  sub: string
  ratio: string
  uses: number
  prompt: string
  preview: { gradient: string; accent: string; icon: string }
  cover?: string
}

const pmTemplates: Template[] = [
  // ─── 电商详情 (ecom) ×8 ───
  { id: 't-001', cat: 'ecom', name: '白底产品图', sub: '纯白背景 · 适合主图', ratio: '1:1', uses: 4240,
    prompt: '纯白色背景的专业产品摄影，影棚三点式灯光，主体居中，锐利对焦产品细节，柔和均匀的阴影，电商主图风格，超高分辨率，干净极简的美学，色彩准确还原，8K品质',
    preview: { gradient: 'linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 40%, #d5d5d5 100%)', accent: 'rgba(0,0,0,0.06)', icon: '📦' },
    cover: '/templates/t-001.webp' },
  { id: 't-002', cat: 'ecom', name: '场景化产品图', sub: '生活场景 · 氛围感', ratio: '4:5', uses: 3180,
    prompt: '生活方式产品摄影，温馨的现代客厅场景，柔和自然窗光从左侧照入，产品自然摆放在木质表面上，周围搭配生活感道具，浅景深虚化背景，暖色调，编辑级商业风格，温馨邀请的氛围，叙事感构图',
    preview: { gradient: 'linear-gradient(135deg, #2d3a28 0%, #5a7a4a 40%, #8aaa6a 100%)', accent: 'rgba(255,220,160,0.2)', icon: '🏡' },
    cover: '/templates/t-002.webp' },
  { id: 't-003', cat: 'ecom', name: '促销海报', sub: '节日大促 · 视觉冲击', ratio: '2:3', uses: 3910,
    prompt: '充满活力的促销海报设计，大胆的对角线几何构图，醒目的折扣文字区域，红金配色方案，节日庆典氛围，彩带和火花效果，视觉层次分明，专业平面设计，高对比度，注意力聚焦的排版，产品展示区域突出',
    preview: { gradient: 'linear-gradient(135deg, #8a1a1a 0%, #d4442a 40%, #f0a020 100%)', accent: 'rgba(255,255,255,0.15)', icon: '🎉' },
    cover: '/templates/t-003.webp' },
  { id: 't-004', cat: 'ecom', name: '包装展示图', sub: '产品包装 · 立体效果', ratio: '1:1', uses: 2730,
    prompt: '高端产品包装盒效果图，30度角3D透视视图，哑光材质质感，浮雕logo区域，精致极简设计，深色背景微妙渐变，专业影棚灯光营造优雅反射，悬浮阴影效果，品牌识别展示，高端拆箱美学',
    preview: { gradient: 'linear-gradient(135deg, #1a1a2e 0%, #2a2a4a 40%, #3a3a6a 100%)', accent: 'rgba(180,160,255,0.15)', icon: '📋' },
    cover: '/templates/t-004.webp' },
  { id: 't-005', cat: 'ecom', name: '产品细节特写', sub: '微距摄影 · 工艺质感', ratio: '1:1', uses: 2612,
    prompt: '极致微距产品细节摄影，超锐对焦呈现表面纹理和材质品质，戏剧性侧光强调工艺细节，浅景深奶油般虚化背景，可见材质纹理和缝线细节，高端品质感，匠心工艺展示，100mm微距镜头视角',
    preview: { gradient: 'linear-gradient(135deg, #2a1d3a 0%, #4a3060 40%, #6a4a8a 100%)', accent: 'rgba(255,200,255,0.12)', icon: '🔍' },
    cover: '/templates/t-005.webp' },
  { id: 't-006', cat: 'ecom', name: '平铺摆拍', sub: '俯拍平铺 · 多产品组合', ratio: '1:1', uses: 2540,
    prompt: '俯拍平铺产品摄影，多件产品按美学网格排列，鸟瞰正上方视角，对称有序的布局，大理石或浅色木质台面，均匀柔光无硬影，搭配互补道具和配饰，Instagram风格构图，编辑级造型，物品之间留白干净',
    preview: { gradient: 'linear-gradient(135deg, #e8ddd0 0%, #d4c8b8 40%, #baa898 100%)', accent: 'rgba(120,80,40,0.1)', icon: '📐' },
    cover: '/templates/t-006.webp' },
  { id: 't-007', cat: 'ecom', name: '悬浮产品图', sub: '悬浮效果 · 科技感', ratio: '1:1', uses: 2100,
    prompt: '产品悬浮在空中的创意摄影，干净渐变背景从深到浅，产品下方自然投射的柔和阴影，侧面补光突出产品轮廓，科技感十足的展示方式，产品360度无死角呈现，超现实悬浮感，高端商业广告级品质',
    preview: { gradient: 'linear-gradient(135deg, #1a2a4a 0%, #2a4a7a 40%, #4a7aaa 100%)', accent: 'rgba(100,200,255,0.15)', icon: '✨' },
    cover: '/templates/t-007.webp' },
  { id: 't-008', cat: 'ecom', name: '对比展示图', sub: '使用前后 · 效果对比', ratio: '16:9', uses: 1890,
    prompt: '产品使用前后效果对比图，左右分屏对比布局，清晰的分割线，before和after标注，统一的拍摄角度和光线，效果差异明显突出，专业广告级品质，干净的背景，文字排版区域预留，商业说服力强',
    preview: { gradient: 'linear-gradient(135deg, #3a2828 0%, #5a4040 40%, #8a6a6a 100%)', accent: 'rgba(255,150,150,0.12)', icon: '↔️' },
    cover: '/templates/t-008.webp' },

  // ─── 小红书封面 (xhs) ×8 ───
  { id: 't-009', cat: 'xhs', name: '种草分享', sub: '好物推荐 · 清新风格', ratio: '3:4', uses: 5120,
    prompt: '小红书风格好物推荐封面图，明亮通透的画面，粉色系柔和色调，产品居中高亮展示，周围散落可爱装饰贴纸元素，干净白色或浅粉背景，手写风文字预留区，圆润柔和的形状，清新少女感美学',
    preview: { gradient: 'linear-gradient(135deg, #fce4ec 0%, #f8bbd0 40%, #f48fb1 100%)', accent: 'rgba(255,255,255,0.3)', icon: '💕' },
    cover: '/templates/t-009.webp' },
  { id: 't-010', cat: 'xhs', name: '穿搭日记', sub: 'OOTD · 时尚搭配', ratio: '3:4', uses: 4680,
    prompt: '时尚OOTD每日穿搭照，全身搭配展示，干净极简背景，时尚编辑风格，自然柔光，潮流现代感服装搭配，配饰细节可见，自信姿态，暖色中性色调，杂志级时尚摄影品质，色彩搭配协调统一',
    preview: { gradient: 'linear-gradient(135deg, #2a2428 0%, #5a4a50 40%, #8a7a80 100%)', accent: 'rgba(255,200,180,0.15)', icon: '👗' },
    cover: '/templates/t-010.webp' },
  { id: 't-011', cat: 'xhs', name: '旅行打卡', sub: '旅游景点 · 氛围感', ratio: '3:4', uses: 3900,
    prompt: '梦幻旅行目的地封面照，黄金时段温暖光线，壮观风景或标志性地标为背景，前景融入当地特色元素，旅行博主美学风格，鲜艳但不过饱和的色彩，电影级色彩调度，镜头光晕效果，冒险探索的感觉',
    preview: { gradient: 'linear-gradient(135deg, #1a3a5a 0%, #2a6a8a 40%, #f0a050 100%)', accent: 'rgba(255,200,100,0.2)', icon: '✈️' },
    cover: '/templates/t-011.webp' },
  { id: 't-012', cat: 'xhs', name: '美妆教程', sub: '妆容分享 · 对比图', ratio: '3:4', uses: 4200,
    prompt: '美妆教程封面图，分屏布局展示化妆前后对比，近距离人像无瑕肌肤，专业蝴蝶光美妆灯光，精致彩妆产品自然出镜，粉色和裸色调为主，美妆编辑级品质，光滑肌肤质感，自然精致的妆容展示',
    preview: { gradient: 'linear-gradient(135deg, #3a1a2a 0%, #8a4a6a 40%, #e8a0b0 100%)', accent: 'rgba(255,180,200,0.2)', icon: '💄' },
    cover: '/templates/t-012.webp' },
  { id: 't-013', cat: 'xhs', name: '美食探店', sub: '餐厅打卡 · 烟火气', ratio: '3:4', uses: 3750,
    prompt: '餐厅美食打卡摄影，俯拍角度展示精美摆盘，温暖的餐厅环境光，精致餐具和桌面布置，有人手入画增加生活感，舒适用餐氛围，食物造型搭配装饰，热气腾腾的菜品，令人食欲大开的色调',
    preview: { gradient: 'linear-gradient(135deg, #3a2818 0%, #7a5a38 40%, #d4a060 100%)', accent: 'rgba(255,200,100,0.15)', icon: '🍜' },
    cover: '/templates/t-013.webp' },
  { id: 't-014', cat: 'xhs', name: '居家好物', sub: '家居装饰 · 生活美学', ratio: '3:4', uses: 3100,
    prompt: '极简家居生活方式照片，北欧风室内设计美学，干净有序的生活空间，天然材质如木头和亚麻，暖中性色调加一个点缀色，晨光透过薄纱窗帘，hygge风舒适氛围，生活美学好物排列，平静祥和的心情',
    preview: { gradient: 'linear-gradient(135deg, #e8e0d4 0%, #d0c4b0 40%, #b8a890 100%)', accent: 'rgba(100,80,60,0.08)', icon: '🕯' },
    cover: '/templates/t-014.webp' },
  { id: 't-015', cat: 'xhs', name: '健身打卡', sub: '运动日常 · 活力感', ratio: '3:4', uses: 2800,
    prompt: '运动健身打卡封面，活力满满的运动场景，动感姿态定格瞬间，运动服饰和装备展示，明亮高对比度画面，汗水和努力的美感，健身房或户外运动场景，阳光活力的色调，运动美学，正能量满满',
    preview: { gradient: 'linear-gradient(135deg, #1a3a2a 0%, #2a6a4a 40%, #4aaa7a 100%)', accent: 'rgba(200,255,200,0.15)', icon: '💪' },
    cover: '/templates/t-015.webp' },
  { id: 't-016', cat: 'xhs', name: '学习笔记', sub: '知识分享 · 干货整理', ratio: '3:4', uses: 2500,
    prompt: '学习笔记封面图，精致的手写笔记本展示，彩色荧光笔标注重点，文具和笔记工具整齐排列在桌面，俯拍角度，咖啡杯作为道具，温馨的学习氛围，知识整理可视化，小清新文艺风格，令人想要学习',
    preview: { gradient: 'linear-gradient(135deg, #f5e6d0 0%, #e8d0b8 40%, #d4b898 100%)', accent: 'rgba(80,60,40,0.08)', icon: '📝' },
    cover: '/templates/t-016.webp' },

  // ─── 社交媒体 (social) ×8 ───
  { id: 't-017', cat: 'social', name: 'Instagram 方图', sub: '社交动态 · 精美方图', ratio: '1:1', uses: 3400,
    prompt: 'Instagram精美方图，三分法则构图，鲜艳饱和的色彩，现代美学搭配干净线条，生活方式内容风格，自然但增强的光线效果，社交媒体优化画面，高互动率视觉，潮流色彩调度，专业但亲和的感觉',
    preview: { gradient: 'linear-gradient(135deg, #405de6 0%, #833ab4 33%, #e1306c 66%, #fd1d1d 100%)', accent: 'rgba(255,255,255,0.15)', icon: '📸' },
    cover: '/templates/t-017.webp' },
  { id: 't-018', cat: 'social', name: 'YouTube 缩略图', sub: '视频封面 · 高点击率', ratio: '16:9', uses: 2890,
    prompt: 'YouTube视频缩略图设计，大胆戏剧性构图，夸张的面部表情或反应在一侧，明亮对比的色块，粗体标题文字区域，饱和鲜艳的色彩，Vlogger专业风格，小尺寸依然醒目，对角线动态构图，令人兴奋的画面氛围',
    preview: { gradient: 'linear-gradient(135deg, #ff0000 0%, #cc0000 40%, #1a1a2e 100%)', accent: 'rgba(255,255,255,0.2)', icon: '▶️' },
    cover: '/templates/t-018.webp' },
  { id: 't-019', cat: 'social', name: '公众号头图', sub: '文章封面 · 专业配图', ratio: '16:9', uses: 2650,
    prompt: '微信公众号文章封面宽幅图，专业编辑级插画风格，精致的色彩搭配深色背景，微妙的抽象几何图案，左侧留白适合标题叠加，商务或生活方式主题，高品质数字艺术，干净现代的设计感',
    preview: { gradient: 'linear-gradient(135deg, #1a2a3a 0%, #2a4a6a 40%, #4a8aaa 100%)', accent: 'rgba(100,200,255,0.12)', icon: '💬' },
    cover: '/templates/t-019.webp' },
  { id: 't-020', cat: 'social', name: 'Stories 竖版', sub: '动态故事 · 全屏竖图', ratio: '9:16', uses: 2420,
    prompt: '社交媒体Stories竖版全屏图，沉浸式构图，潮流现代美学，渐变色叠加效果，生活或时尚内容，上下三分之一留白适合文字，引人入胜的视觉叙事，移动端优先设计，年轻活力的氛围，引导互动的画面',
    preview: { gradient: 'linear-gradient(180deg, #4a1a6a 0%, #2a1a4a 40%, #1a1a3a 100%)', accent: 'rgba(255,100,255,0.15)', icon: '📱' },
    cover: '/templates/t-020.webp' },
  { id: 't-021', cat: 'social', name: '朋友圈九宫格', sub: '九图拼接 · 统一风格', ratio: '1:1', uses: 2100,
    prompt: '朋友圈九宫格风格的单张精美图片，统一的色调和风格，适合作为九宫格组图中的一张，简约构图，色彩和谐，有质感的画面，生活美学记录，温暖的光线，每一帧都是独立的美图，适合社交分享',
    preview: { gradient: 'linear-gradient(135deg, #2a3a4a 0%, #4a6a8a 40%, #7aaacc 100%)', accent: 'rgba(150,200,255,0.12)', icon: '🔲' },
    cover: '/templates/t-021.webp' },
  { id: 't-022', cat: 'social', name: '微博热搜图', sub: '话题讨论 · 引发关注', ratio: '16:9', uses: 1900,
    prompt: '微博热搜话题配图，高冲击力的视觉画面，戏剧性光影效果，深色背景突出主体，新闻或热点话题风格，简洁有力的构图，高对比度色彩，信息图表美学元素，引发讨论和转发的画面，专业媒体级品质',
    preview: { gradient: 'linear-gradient(135deg, #1a1a2e 0%, #2a2a4e 40%, #ff6a00 100%)', accent: 'rgba(255,150,0,0.15)', icon: '🔥' },
    cover: '/templates/t-022.webp' },
  { id: 't-023', cat: 'social', name: 'Twitter 横幅', sub: '个人主页 · 品牌展示', ratio: '16:9', uses: 1750,
    prompt: '社交媒体个人主页横幅图，宽幅壮观的视觉设计，品牌色彩展示，抽象艺术和几何元素混搭，专业但有个性的画面，中间和右侧为主要视觉区域，留出左下角空间不遮挡头像，优质的个人品牌形象展示',
    preview: { gradient: 'linear-gradient(135deg, #1da1f2 0%, #0d8bd9 40%, #0a6aa8 100%)', accent: 'rgba(255,255,255,0.12)', icon: '🐦' },
    cover: '/templates/t-023.webp' },
  { id: 't-024', cat: 'social', name: '活动宣传图', sub: '线下活动 · 邀请函', ratio: '4:5', uses: 1600,
    prompt: '线下活动宣传海报设计，优雅的邀请函风格，重要信息层次分明，时间地点预留区域，精致的装饰边框和图案，高级感配色方案，适合转发分享的社交格式，专业的排版设计感，令人期待的活动氛围',
    preview: { gradient: 'linear-gradient(135deg, #2a1a3a 0%, #4a2a5a 40%, #8a5aaa 100%)', accent: 'rgba(200,150,255,0.15)', icon: '🎪' },
    cover: '/templates/t-024.webp' },

  // ─── Logo & 品牌 (logo) ×8 ───
  { id: 't-025', cat: 'logo', name: '极简 Logo', sub: '简约标志 · 现代设计', ratio: '1:1', uses: 3100,
    prompt: '极简现代logo设计，单一标志性图形符号，干净的几何形状，扁平设计美学，完美对称，专业品牌标识，最多双色搭配，可缩放的矢量级品质，经典永恒的优雅感，白色背景，居中构图，巧用负空间',
    preview: { gradient: 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 40%, #d0d0d0 100%)', accent: 'rgba(0,0,0,0.05)', icon: '◉' },
    cover: '/templates/t-025.webp' },
  { id: 't-026', cat: 'logo', name: '品牌名片', sub: '企业名片 · 商务范', ratio: '16:9', uses: 2560,
    prompt: '高端商务名片设计效果图，横版排布，简洁企业标识，优雅的字体排版，微妙的凸印效果，高品质卡纸纹理可见，专业的商务品牌形象，双面设计呈现，极简布局含logo和联系信息区域，高级精致的质感',
    preview: { gradient: 'linear-gradient(135deg, #1a1a2e 0%, #2a2a4e 40%, #3a3a6e 100%)', accent: 'rgba(200,180,255,0.12)', icon: '🪪' },
    cover: '/templates/t-026.webp' },
  { id: 't-027', cat: 'logo', name: '品牌 VI 展示', sub: '视觉识别 · 全套物料', ratio: '4:5', uses: 2340,
    prompt: '品牌视觉识别系统效果图展示，多种品牌物料美学排列(名片、信纸、信封、手提袋)，统一配色贯穿所有物品，专业企业品牌设计，俯拍平铺排列在质感表面上，连贯的品牌设计系统，真实感效果渲染',
    preview: { gradient: 'linear-gradient(135deg, #2a3a2a 0%, #4a6a4a 40%, #6a9a6a 100%)', accent: 'rgba(200,255,200,0.1)', icon: '📊' },
    cover: '/templates/t-027.webp' },
  { id: 't-028', cat: 'logo', name: '品牌色板', sub: '配色方案 · 色彩系统', ratio: '1:1', uses: 1980,
    prompt: '品牌配色方案展示板，有序排列的色卡色块网格，主色辅色和强调色清晰展示，每个色块标注色号，和谐的色彩理论演示，设计系统色彩标记，现代扁平排版，专业设计参考，Pantone色卡风格，白底微妙阴影',
    preview: { gradient: 'linear-gradient(135deg, #e8d0b0 0%, #a0c0e0 40%, #d0a0c0 100%)', accent: 'rgba(0,0,0,0.05)', icon: '🎨' },
    cover: '/templates/t-028.webp' },
  { id: 't-029', cat: 'logo', name: '手写字体 Logo', sub: '手写风格 · 文艺品牌', ratio: '1:1', uses: 1850,
    prompt: '手写书法风格logo设计，优雅流畅的手写字体，文艺品牌标识，自然的笔触质感，黑色ink在白色背景上，极简设计搭配手写温度，适合咖啡店花店等文艺品牌，有辨识度的个性字体',
    preview: { gradient: 'linear-gradient(135deg, #f8f4f0 0%, #e8e0d8 40%, #d8ccc0 100%)', accent: 'rgba(60,40,20,0.06)', icon: '✒️' },
    cover: '/templates/t-029.webp' },
  { id: 't-030', cat: 'logo', name: '3D 立体 Logo', sub: '立体效果 · 质感品牌', ratio: '1:1', uses: 1720,
    prompt: '3D立体logo效果图，金属质感的立体字母或符号，精致的光影效果和反射，深色背景衬托，专业的C4D渲染风格，高端品牌展示，细腻的材质纹理，环境光照明，现代科技感品牌标识',
    preview: { gradient: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 40%, #2a2a5a 100%)', accent: 'rgba(100,150,255,0.12)', icon: '💎' },
    cover: '/templates/t-030.webp' },
  { id: 't-031', cat: 'logo', name: '徽章 Logo', sub: '复古徽章 · 勋章风格', ratio: '1:1', uses: 1600,
    prompt: '复古徽章风格logo设计，圆形或盾形轮廓，精致的边框装饰线条，经典的排版布局，做旧复古质感，深色和金色搭配，户外探险或精酿啤酒品牌风格，有历史感和信赖感的品牌形象',
    preview: { gradient: 'linear-gradient(135deg, #2a2018 0%, #4a3828 40%, #6a5038 100%)', accent: 'rgba(200,160,80,0.12)', icon: '🛡' },
    cover: '/templates/t-031.webp' },
  { id: 't-032', cat: 'logo', name: '品牌社媒套件', sub: '头像封面 · 统一形象', ratio: '1:1', uses: 1450,
    prompt: '品牌社交媒体视觉套件展示，包含头像、封面、帖子模板的统一设计，品牌色彩和字体一致，多平台适配展示，专业的品牌一致性，模版化设计方便复用，现代数字品牌形象的完整呈现',
    preview: { gradient: 'linear-gradient(135deg, #3a2a4a 0%, #5a4a6a 40%, #8a7a9a 100%)', accent: 'rgba(180,150,220,0.12)', icon: '📐' },
    cover: '/templates/t-032.webp' },

  // ─── 插画设计 (illust) ×8 ───
  { id: 't-033', cat: 'illust', name: '赛博朋克', sub: '霓虹城市 · 未来科幻', ratio: '16:9', uses: 4200,
    prompt: '赛博朋克未来城市插画，霓虹灯在湿润街道上的倒影，高耸入云的摩天大楼上全息广告牌，雨水穿过霓虹灯光的大气层，远处有飞行载具，粉色青色紫色配色方案，精致的建筑细节，电影级构图',
    preview: { gradient: 'linear-gradient(135deg, #0a0a2a 0%, #2a1a4a 40%, #ff00ff20 60%, #00ffff20 100%)', accent: 'rgba(0,255,255,0.15)', icon: '🌃' },
    cover: '/templates/t-033.webp' },
  { id: 't-034', cat: 'illust', name: '水彩植物', sub: '手绘花卉 · 自然清新', ratio: '4:5', uses: 3800,
    prompt: '精致水彩植物学插画，手绘风格的花朵和叶片，柔软透明的水彩晕染效果，可见纸张纹理，植物学研究级品质，柔和粉绿黄色调，自由灵动的笔触，有机自然的形态，留白作为设计元素，梦幻温柔的氛围',
    preview: { gradient: 'linear-gradient(135deg, #f0e8e0 0%, #e0d8c8 40%, #c0d0b0 100%)', accent: 'rgba(100,160,80,0.12)', icon: '🌸' },
    cover: '/templates/t-034.webp' },
  { id: 't-035', cat: 'illust', name: '2.5D 等距插画', sub: '立体场景 · 科技风', ratio: '1:1', uses: 3100,
    prompt: '等距2.5D插画展示现代科技工作空间，干净的几何形状，鲜艳渐变色彩，可爱的微型场景包含桌椅电脑和绿植，柔和阴影，扁平设计搭配纵深感，潮流创业公司办公环境，活泼的比例，现代UI插画风格',
    preview: { gradient: 'linear-gradient(135deg, #2a4aaa 0%, #5a6abb 40%, #8a9aee 100%)', accent: 'rgba(255,255,255,0.12)', icon: '🏗' },
    cover: '/templates/t-035.webp' },
  { id: 't-036', cat: 'illust', name: '国风工笔', sub: '中国传统 · 工笔画', ratio: '3:4', uses: 2900,
    prompt: '中国传统工笔画风格插画，精细入微的笔触描绘，优雅的花鸟构图，水墨渲染背景微妙渐变，金色和朱红色点缀，丝绢卷轴质感，古典中国画美学，精致的线描工笔细节，诗意宁静的氛围，宋画风格影响',
    preview: { gradient: 'linear-gradient(135deg, #f0e8d0 0%, #d8c8a0 40%, #c0a870 100%)', accent: 'rgba(180,40,40,0.12)', icon: '🎎' },
    cover: '/templates/t-036.webp' },
  { id: 't-037', cat: 'illust', name: '扁平矢量插画', sub: '现代矢量 · 概念图', ratio: '16:9', uses: 3500,
    prompt: '现代扁平矢量插画，干净简洁的形状搭配大胆轮廓线，鲜艳的互补色调色板，抽象概念可视化表达，几何风格的人物设计，极简的阴影和高光，潮流创业公司插画风格，网页首屏主视觉品质，视觉隐喻叙事',
    preview: { gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ffa500 40%, #4ecdc4 100%)', accent: 'rgba(255,255,255,0.2)', icon: '🖼' },
    cover: '/templates/t-037.webp' },
  { id: 't-038', cat: 'illust', name: '像素艺术', sub: '复古像素 · 游戏风', ratio: '1:1', uses: 2400,
    prompt: '精致的像素艺术风格插画，16位复古游戏美学，鲜明的色块和清晰的像素边缘，可爱的像素角色或场景，怀旧游戏机风格配色，有限调色板的创意运用，每个像素都精心设计，复古游戏封面品质',
    preview: { gradient: 'linear-gradient(135deg, #1a0a2a 0%, #3a1a5a 40%, #6a3a8a 100%)', accent: 'rgba(0,255,100,0.15)', icon: '👾' },
    cover: '/templates/t-038.webp' },
  { id: 't-039', cat: 'illust', name: '日系动漫', sub: '日本动画 · 二次元', ratio: '3:4', uses: 3600,
    prompt: '日系动漫风格精美插画，细致的角色设计，大眼睛和精致的发丝细节，柔和的赛璐珞着色风格，唯美的背景场景，樱花或蓝天元素，温柔的光影效果，二次元美学，轻小说封面级品质，画面充满情感',
    preview: { gradient: 'linear-gradient(135deg, #e0f0ff 0%, #b0d0f0 40%, #80b0e0 100%)', accent: 'rgba(255,150,200,0.15)', icon: '🌸' },
    cover: '/templates/t-039.webp' },
  { id: 't-040', cat: 'illust', name: '线条艺术', sub: '极简线描 · 连续线条', ratio: '1:1', uses: 2200,
    prompt: '极简单线条艺术插画，一笔画风格的连续线条，优雅流畅的弧线描绘人物或静物，极简主义美学，黑色线条在白色背景上，不间断的线条形成完整图形，抽象艺术感，高端装饰画品质，简约而不简单',
    preview: { gradient: 'linear-gradient(135deg, #fafafa 0%, #f0f0f0 40%, #e5e5e5 100%)', accent: 'rgba(0,0,0,0.04)', icon: '〰️' },
    cover: '/templates/t-040.webp' },

  // ─── 美食摄影 (food) ×8 ───
  { id: 't-041', cat: 'food', name: '米其林摆盘', sub: '高级料理 · 精致呈现', ratio: '1:1', uses: 3600,
    prompt: '米其林星级精致料理摄影，考究的餐盘上精美摆盘，戏剧性暗调背景，顶部单一主光源营造对比，微型香草和食用花装饰，酱汁艺术性泼洒，景深聚焦食物细节，餐厅菜单级品质，食物艺术呈现',
    preview: { gradient: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 40%, #3a3028 100%)', accent: 'rgba(255,200,100,0.1)', icon: '🍽' },
    cover: '/templates/t-041.webp' },
  { id: 't-042', cat: 'food', name: '中式家常菜', sub: '中华美食 · 烟火气', ratio: '4:5', uses: 3200,
    prompt: '令人食欲大开的中式家常菜摄影，热气腾腾的菜肴盛在传统陶瓷碗中，筷子搁在一旁，红辣椒和葱花点缀，暖色自然窗光，质朴木质桌面，正宗川菜或粤菜风格，食物蒸汽可见，浓郁的红棕色调，45度俯拍角度',
    preview: { gradient: 'linear-gradient(135deg, #4a2818 0%, #8a4a28 40%, #d47a40 100%)', accent: 'rgba(255,100,50,0.15)', icon: '🥢' },
    cover: '/templates/t-042.webp' },
  { id: 't-043', cat: 'food', name: '甜点特写', sub: '烘焙甜品 · 下午茶', ratio: '1:1', uses: 2900,
    prompt: '精致甜点近距离摄影，法式西点精美的层次和纹理清晰可见，柔和的粉彩色调，梦幻虚化背景，糖粉撒落效果，新鲜莓果和薄荷装饰，下午茶场景，大理石或浅色台面，柔和漫射光线，甜品展柜级品质',
    preview: { gradient: 'linear-gradient(135deg, #f8e0e0 0%, #f0c8c0 40%, #e8a8a0 100%)', accent: 'rgba(200,80,80,0.1)', icon: '🧁' },
    cover: '/templates/t-043.webp' },
  { id: 't-044', cat: 'food', name: '饮品广告', sub: '咖啡奶茶 · 商业级', ratio: '4:5', uses: 2650,
    prompt: '商业饮品广告摄影，清凉饮料杯壁上的凝结水珠，冰块清晰可见，动感倾倒或飞溅瞬间定格，鲜艳的配料装饰，干净的影棚渐变背景，专业食品造型，清晰锐利的对焦，商业广告级品质，品牌级产品展示',
    preview: { gradient: 'linear-gradient(135deg, #1a3a2a 0%, #2a6a4a 40%, #4aaa7a 100%)', accent: 'rgba(200,255,200,0.12)', icon: '☕' },
    cover: '/templates/t-044.webp' },
  { id: 't-045', cat: 'food', name: '日式料理', sub: '和食美学 · 精致摆盘', ratio: '1:1', uses: 2300,
    prompt: '日式料理精美摄影，寿司或刺身的精致摆盘，黑色或木质餐盘衬托，简约日式美学，新鲜食材色彩鲜明，芥末和酱油小碟搭配，自然光照明，侘寂风格的留白构图，日本料理店菜单级品质',
    preview: { gradient: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a28 40%, #4a4a3a 100%)', accent: 'rgba(200,50,50,0.1)', icon: '🍣' },
    cover: '/templates/t-045.webp' },
  { id: 't-046', cat: 'food', name: '烘焙面包', sub: '手工烘焙 · 质朴风', ratio: '1:1', uses: 2100,
    prompt: '手工烘焙面包摄影，金棕色外皮酥脆质感，面包内部松软的孔洞结构可见，撒落的面粉，质朴的亚麻布衬底，温暖的侧光突出纹理，木质砧板或烤盘，欧式面包房氛围，新鲜出炉的温暖感觉',
    preview: { gradient: 'linear-gradient(135deg, #c0a878 0%, #a08858 40%, #806838 100%)', accent: 'rgba(255,200,100,0.12)', icon: '🍞' },
    cover: '/templates/t-046.webp' },
  { id: 't-047', cat: 'food', name: '食材原料', sub: '新鲜食材 · 色彩斑斓', ratio: '1:1', uses: 1900,
    prompt: '新鲜食材原料摄影，色彩斑斓的蔬果排列在一起，自然的色彩对比，有机食材的新鲜质感，水珠点缀在表面，俯拍角度，深色木质或石板台面，丰收的富足感，食材市场或农场的新鲜氛围，高饱和色彩',
    preview: { gradient: 'linear-gradient(135deg, #2a4a1a 0%, #4a7a2a 40%, #6aaa4a 100%)', accent: 'rgba(255,200,50,0.12)', icon: '🥬' },
    cover: '/templates/t-047.webp' },
  { id: 't-048', cat: 'food', name: '鸡尾酒', sub: '创意调酒 · 高端夜场', ratio: '4:5', uses: 1750,
    prompt: '高端鸡尾酒摄影，精美的鸡尾酒杯中色彩绚丽的饮品，冰块和装饰水果点缀，深色酒吧背景氛围灯光，液面反射和光影效果，微醺的夜生活美学，专业调酒师创意呈现，高端夜场或精品酒吧风格',
    preview: { gradient: 'linear-gradient(135deg, #0a0a2a 0%, #1a1a4a 40%, #3a2a6a 100%)', accent: 'rgba(255,100,200,0.15)', icon: '🍸' },
    cover: '/templates/t-048.webp' },

  // ─── 房产家居 (home) ×8 ───
  { id: 't-049', cat: 'home', name: '北欧客厅', sub: '极简设计 · 自然光', ratio: '16:9', uses: 3100,
    prompt: '现代极简北欧风客厅室内设计，干净的线条和中性色调，大窗户自然日光充沛照入，舒适的设计师款沙发搭配靠垫，室内绿植点缀，浅橡木地板，白墙微妙纹理，建筑摄影级品质，温暖邀请的氛围',
    preview: { gradient: 'linear-gradient(135deg, #e8e0d8 0%, #d8d0c8 40%, #c8bfb8 100%)', accent: 'rgba(100,80,60,0.08)', icon: '🛋' },
    cover: '/templates/t-049.webp' },
  { id: 't-050', cat: 'home', name: '豪华别墅', sub: '高端住宅 · 奢华感', ratio: '16:9', uses: 2800,
    prompt: '豪华现代别墅室内摄影，大理石地面和丝绒软装等高端材质，水晶吊灯作为视觉焦点，落地窗全景视野，设计师家具陈设，精致温暖的灯光设计，高天花板和冠状线脚，金色和深木色点缀，建筑文摘杂志级品质',
    preview: { gradient: 'linear-gradient(135deg, #2a2018 0%, #5a4a30 40%, #a08050 100%)', accent: 'rgba(255,220,150,0.15)', icon: '🏛' },
    cover: '/templates/t-050.webp' },
  { id: 't-051', cat: 'home', name: '现代厨房', sub: '开放厨房 · 功能美学', ratio: '16:9', uses: 2500,
    prompt: '现代厨房室内设计摄影，无把手柜门白灰搭配，瀑布式中岛台配吧台座位，嵌入式高端电器，岛台上方吊灯，地铁砖后挡板，石英石台面，整洁有序的工作台面，暖色橱柜底灯，晨光透窗而入',
    preview: { gradient: 'linear-gradient(135deg, #d0d4d8 0%, #b0b8c0 40%, #90a0a8 100%)', accent: 'rgba(0,0,0,0.05)', icon: '🍳' },
    cover: '/templates/t-051.webp' },
  { id: 't-052', cat: 'home', name: '温馨卧室', sub: '舒适卧室 · 安静感', ratio: '16:9', uses: 2350,
    prompt: '温馨现代卧室室内设计，大号床铺叠加厚实的中性色调寝具，柔和的床头灯环境光，薄纱窗帘漫射晨光，质感毛毯折叠在床尾，极简床头柜精心摆放物品，宁静平和的氛围，暖色大地色调，卧室安全感',
    preview: { gradient: 'linear-gradient(135deg, #e0d8d0 0%, #c8bfb0 40%, #b0a898 100%)', accent: 'rgba(180,140,100,0.1)', icon: '🛏' },
    cover: '/templates/t-052.webp' },
  { id: 't-053', cat: 'home', name: '日式和风', sub: '和室空间 · 禅意美学', ratio: '16:9', uses: 2100,
    prompt: '日式和风室内设计，榻榻米和障子门的传统元素，自然木质材料和竹子装饰，极简禅意空间，柔和的间接照明，枯山水或盆景点缀，侘寂美学的不完美之美，宁静冥想的氛围，自然材质的温度',
    preview: { gradient: 'linear-gradient(135deg, #e8dcc8 0%, #d0c0a8 40%, #b8a488 100%)', accent: 'rgba(80,120,60,0.08)', icon: '🏯' },
    cover: '/templates/t-053.webp' },
  { id: 't-054', cat: 'home', name: '工业风 Loft', sub: '工业美学 · 裸露结构', ratio: '16:9', uses: 1900,
    prompt: '工业风Loft室内设计，裸露的红砖墙和混凝土天花板，黑色铁艺管道和灯具，大面积玻璃窗引入自然光，复古皮质沙发，开放式空间布局，金属和木材的粗犷组合，urban lifestyle都市生活美学',
    preview: { gradient: 'linear-gradient(135deg, #3a2a20 0%, #5a4838 40%, #7a6850 100%)', accent: 'rgba(200,100,50,0.1)', icon: '🏗' },
    cover: '/templates/t-054.webp' },
  { id: 't-055', cat: 'home', name: '花园阳台', sub: '户外空间 · 绿意盎然', ratio: '16:9', uses: 1750,
    prompt: '精美花园阳台设计摄影，藤编休闲家具搭配柔软靠垫，茂盛的绿色植物环绕，垂挂的藤蔓和花盆，午后温暖的阳光，木质甲板地面，远处城市天际线或自然景观，户外休闲生活方式，令人放松的空间',
    preview: { gradient: 'linear-gradient(135deg, #2a4a2a 0%, #4a7a4a 40%, #7aaa7a 100%)', accent: 'rgba(255,255,200,0.1)', icon: '🌿' },
    cover: '/templates/t-055.webp' },
  { id: 't-056', cat: 'home', name: '浴室设计', sub: '卫浴空间 · 酒店感', ratio: '16:9', uses: 1600,
    prompt: '高端酒店风格浴室设计，大理石纹理墙面和地板，独立式浴缸作为视觉中心，雨淋花洒的玻璃淋浴区，暖色环境照明，浴室镜背光效果，高级卫浴五金，整洁的毛巾和香薰蜡烛摆放，spa级别的放松体验',
    preview: { gradient: 'linear-gradient(135deg, #d8d0c8 0%, #c0b8b0 40%, #a8a098 100%)', accent: 'rgba(100,80,60,0.06)', icon: '🛁' },
    cover: '/templates/t-056.webp' },

  // ─── 人物肖像 (portrait) ×8 ───
  { id: 't-057', cat: 'portrait', name: '商务肖像', sub: '职业形象 · 专业照', ratio: '1:1', uses: 3800,
    prompt: '专业商务头像肖像照，干净的中灰影棚背景，伦勃朗光照明，主体穿着商务正装，自信且亲和的表情，锐利对焦在眼睛上，微妙的补光，专业LinkedIn头像级品质，自然肤色还原，经典肖像构图',
    preview: { gradient: 'linear-gradient(135deg, #3a3a4a 0%, #5a5a6a 40%, #7a7a8a 100%)', accent: 'rgba(200,200,255,0.08)', icon: '👔' },
    cover: '/templates/t-057.webp' },
  { id: 't-058', cat: 'portrait', name: '艺术人像', sub: '创意光影 · 大片感', ratio: '3:4', uses: 3400,
    prompt: '艺术人像摄影，创意戏剧性灯光，蓝红彩色灯光映射在面部，电影海报级品质，光影强烈对比，深邃的目光，编辑级时尚人像风格，影棚烟雾或光晕效果，高端时尚杂志封面品质，大胆艺术的表达',
    preview: { gradient: 'linear-gradient(135deg, #0a0a2a 0%, #2a1a4a 40%, #4a1a3a 100%)', accent: 'rgba(255,50,100,0.15)', icon: '🎭' },
    cover: '/templates/t-058.webp' },
  { id: 't-059', cat: 'portrait', name: '日系清新人像', sub: '户外拍摄 · 自然风', ratio: '3:4', uses: 3100,
    prompt: '日系清新户外人像摄影，黄金时段温暖逆光营造发丝光晕，浅景深梦幻绿色虚化背景，日本摄影美学风格，放松自然的姿态，胶片质感微颗粒，暖色温和的色调，真实自然的表情，清新青春的氛围',
    preview: { gradient: 'linear-gradient(135deg, #4a6a30 0%, #7a9a50 40%, #d0c080 100%)', accent: 'rgba(255,200,100,0.15)', icon: '🌿' },
    cover: '/templates/t-059.webp' },
  { id: 't-060', cat: 'portrait', name: '复古风格', sub: '胶片感 · 怀旧色调', ratio: '4:5', uses: 2700,
    prompt: '复古风格人像照片，模拟胶片美学带可见颗粒和轻微暗角，柔和低饱和色调带暖琥珀色调，70年代或80年代时尚造型，Kodak Portra 400胶片质感，怀旧温暖的感觉，自然环境光，抓拍自然的瞬间',
    preview: { gradient: 'linear-gradient(135deg, #a08060 0%, #c0a078 40%, #e0c090 100%)', accent: 'rgba(255,200,150,0.15)', icon: '📷' },
    cover: '/templates/t-060.webp' },
  { id: 't-061', cat: 'portrait', name: '黑白肖像', sub: '经典黑白 · 纯粹表达', ratio: '1:1', uses: 2500,
    prompt: '经典黑白人像摄影，伦勃朗式明暗对比灯光，深邃浓郁的黑色和明亮的高光，强烈的情感表达，纯艺术人像品质，银盐照片美学，窗户强方向性光源，永恒的黑白之美，人物性格研究，极简纯粹',
    preview: { gradient: 'linear-gradient(135deg, #1a1a1a 0%, #3a3a3a 40%, #5a5a5a 100%)', accent: 'rgba(255,255,255,0.08)', icon: '⬛' },
    cover: '/templates/t-061.webp' },
  { id: 't-062', cat: 'portrait', name: '宠物写真', sub: '萌宠摄影 · 可爱暴击', ratio: '1:1', uses: 3600,
    prompt: '萌宠肖像摄影，可爱的猫咪或狗狗直视镜头的大眼睛，柔和粉彩影棚背景，专业宠物摄影灯光，锐利对焦在脸部和眼睛，蓬松的毛发质感可见，暖心可爱的表情，干净极简构图，宠物杂志封面级品质',
    preview: { gradient: 'linear-gradient(135deg, #f0d8c0 0%, #e8c0a8 40%, #d0a888 100%)', accent: 'rgba(255,150,100,0.12)', icon: '🐱' },
    cover: '/templates/t-062.webp' },
  { id: 't-063', cat: 'portrait', name: '儿童写真', sub: '童趣天真 · 抓拍', ratio: '4:5', uses: 2800,
    prompt: '天真可爱的儿童写真摄影，自然抓拍的快乐瞬间，明亮温暖的光线，柔和的色彩搭配，户外或影棚自然场景，孩子纯真的笑容和表情，浅景深突出人物，家庭摄影级温馨感，充满童趣和生命力',
    preview: { gradient: 'linear-gradient(135deg, #f0e8d0 0%, #e8d8b8 40%, #d8c8a0 100%)', accent: 'rgba(255,180,100,0.12)', icon: '👶' },
    cover: '/templates/t-063.webp' },
  { id: 't-064', cat: 'portrait', name: '情侣写真', sub: '浪漫双人 · 甜蜜感', ratio: '3:4', uses: 2400,
    prompt: '浪漫情侣写真摄影，温柔的互动瞬间，黄金时段温暖的背光效果，浅景深营造浪漫虚化，自然真挚的情感表达，柔和暖色调，户外自然或城市街景背景，电影般的色彩调度，甜蜜又高级的氛围',
    preview: { gradient: 'linear-gradient(135deg, #f0c8d0 0%, #e0a8b8 40%, #d088a0 100%)', accent: 'rgba(255,100,150,0.12)', icon: '💑' },
    cover: '/templates/t-064.webp' },
]

const active = ref('ecom')
const view = ref<'grid' | 'list'>('grid')
const sort = ref<'hot' | 'new'>('hot')
const searchQuery = ref('')
const hoveredId = ref<string | null>(null)

const activeCategory = computed(() => pmCategories.find(c => c.id === active.value))

const filteredTemplates = computed(() => {
  let list = active.value === 'all' ? pmTemplates : pmTemplates.filter(t => t.cat === active.value)
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(t => t.name.includes(q) || t.sub.includes(q))
  }
  if (sort.value === 'hot') {
    list = [...list].sort((a, b) => b.uses - a.uses)
  }
  return list
})

const categoryCounts = computed(() => {
  const counts: Record<string, number> = { all: pmTemplates.length }
  for (const t of pmTemplates) {
    counts[t.cat] = (counts[t.cat] || 0) + 1
  }
  return counts
})

// Check if cover image exists, fall back to CSS preview
const coverErrors = ref<Set<string>>(new Set())
function onCoverError(id: string) {
  coverErrors.value.add(id)
}
function hasCover(t: Template): boolean {
  return !!t.cover && !coverErrors.value.has(t.id)
}

function useTemplate(t: Template) {
  router.push({ path: '/create', query: { prompt: t.prompt, ratio: t.ratio } })
}
</script>

<template>
  <div class="flex flex-1 min-h-0" :style="{ display: 'grid', gridTemplateColumns: '210px 1fr' }">
    <!-- Sidebar -->
    <aside
      :style="{
        background: tok.panel,
        borderRight: `1px solid ${tok.rule}`,
        padding: '12px 8px',
        overflow: 'auto',
      }"
    >
      <div
        :style="{
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '4px 8px 8px',
        }"
      >分类 · Categories</div>

      <div
        v-for="cat in pmCategories"
        :key="cat.id"
        class="flex items-center gap-2 cursor-pointer"
        :style="{
          padding: '6px 10px',
          borderRadius: `${tok.radiusSm}px`,
          background: active === cat.id ? tok.panel2 : 'transparent',
          color: active === cat.id ? tok.text : tok.text2,
          fontSize: '12.5px',
          fontWeight: active === cat.id ? 500 : 400,
          borderLeft: active === cat.id ? `2px solid ${tok.accent}` : '2px solid transparent',
          marginBottom: '1px',
        }"
        @click="active = cat.id"
      >
        <span :style="{ fontSize: '12px', width: '16px', textAlign: 'center' }">{{ cat.icon }}</span>
        <span class="flex-1">{{ cat.name }}</span>
        <span
          v-if="cat.hot"
          :style="{
            fontFamily: tok.font.mono,
            fontSize: '9px',
            color: tok.accent,
            padding: '1px 4px',
            background: tok.accentDim,
            borderRadius: '3px',
          }"
        >HOT</span>
        <span
          :style="{
            color: tok.text3,
            fontFamily: tok.font.mono,
            fontSize: '10px',
          }"
        >{{ categoryCounts[cat.id] || 0 }}</span>
      </div>

      <!-- Submit template card -->
      <div
        :style="{
          marginTop: '16px',
          padding: '10px',
          background: tok.panel2,
          border: `1px dashed ${tok.rule}`,
          borderRadius: `${tok.radius}px`,
          fontSize: '11.5px',
          color: tok.text2,
          lineHeight: 1.55,
        }"
      >
        <div :style="{ color: tok.text, fontWeight: 500, marginBottom: '4px' }">💡 提交模板</div>
        <div :style="{ color: tok.text3, fontSize: '11px' }">觉得缺少某个场景？告诉我们你的需求。</div>
      </div>
    </aside>

    <!-- Main -->
    <main :style="{ padding: '16px 20px', overflow: 'auto' }">
      <!-- Header -->
      <div
        class="flex justify-between items-center"
        :style="{
          paddingBottom: '12px',
          borderBottom: `1px solid ${tok.rule}`,
        }"
      >
        <div>
          <div :style="{ fontSize: '18px', fontWeight: 600 }">
            {{ activeCategory?.name }}
            <span :style="{ color: tok.text3, fontWeight: 400, fontSize: '13px', marginLeft: '6px' }">
              {{ filteredTemplates.length }} 个模板
            </span>
          </div>
        </div>
        <div class="flex gap-1.5 items-center">
          <!-- Search -->
          <div
            class="flex items-center gap-1.5"
            :style="{
              padding: '4px 10px',
              borderRadius: `${tok.radiusSm}px`,
              background: tok.bg,
              border: `1px solid ${tok.rule}`,
              width: '160px',
            }"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" :stroke="tok.text3" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg>
            <input
              v-model="searchQuery"
              placeholder="搜索模板..."
              :style="{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: tok.text,
                fontSize: '11.5px',
                width: '100%',
              }"
            />
          </div>
          <PmButton size="sm" :variant="view === 'grid' ? 'primary' : 'secondary'" @click="view = 'grid'">网格</PmButton>
          <PmButton size="sm" :variant="view === 'list' ? 'primary' : 'secondary'" @click="view = 'list'">列表</PmButton>
          <PmButton size="sm" variant="secondary" @click="sort = sort === 'hot' ? 'new' : 'hot'">
            ↕ {{ sort === 'hot' ? '热度' : '最新' }}
          </PmButton>
        </div>
      </div>

      <!-- Grid view -->
      <div
        v-if="view === 'grid'"
        :style="{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '10px',
          marginTop: '14px',
        }"
      >
        <div
          v-for="t in filteredTemplates"
          :key="t.id"
          class="cursor-pointer"
          :style="{
            background: tok.panel,
            border: `1px solid ${hoveredId === t.id ? tok.accent : tok.rule}`,
            borderRadius: `${tok.radiusSm}px`,
            overflow: 'hidden',
            transition: 'border-color 0.15s, transform 0.15s',
            transform: hoveredId === t.id ? 'translateY(-2px)' : 'none',
          }"
          @mouseenter="hoveredId = t.id"
          @mouseleave="hoveredId = null"
          @click="useTemplate(t)"
        >
          <!-- Preview image area -->
          <div
            class="relative"
            :style="{
              aspectRatio: '4/3',
              background: t.preview.gradient,
              overflow: 'hidden',
            }"
          >
            <!-- Actual cover image -->
            <img
              v-if="hasCover(t)"
              :src="t.cover"
              alt=""
              :style="{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }"
              @error="onCoverError(t.id)"
            />
            <!-- Fallback CSS art -->
            <template v-else>
              <div :style="{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.02) 0 1px, transparent 1px 12px)' }" />
              <div :style="{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80px', height: '80px', background: `radial-gradient(circle, ${t.preview.accent} 0%, transparent 70%)` }" />
              <div :style="{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '24px', opacity: 0.6, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' }">{{ t.preview.icon }}</div>
            </template>

            <!-- Ratio badge -->
            <div
              :style="{
                position: 'absolute',
                top: '4px',
                right: '4px',
                fontFamily: tok.font.mono,
                fontSize: '9px',
                color: '#fff',
                background: 'rgba(0,0,0,0.5)',
                padding: '1px 4px',
                borderRadius: '3px',
              }"
            >{{ t.ratio }}</div>

            <!-- Hover overlay -->
            <div
              v-if="hoveredId === t.id"
              class="pm-fade-in"
              :style="{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.45)',
                backdropFilter: 'blur(3px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }"
            >
              <div
                :style="{
                  padding: '5px 12px',
                  borderRadius: `${tok.radiusSm}px`,
                  background: tok.accent,
                  color: tok.accentText,
                  fontSize: '11px',
                  fontWeight: 600,
                }"
              >使用 →</div>
            </div>
          </div>

          <!-- Info -->
          <div :style="{ padding: '6px 8px' }">
            <div :style="{ fontSize: '11.5px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }">{{ t.name }}</div>
            <div class="flex justify-between items-center" :style="{ marginTop: '2px' }">
              <div :style="{ fontSize: '10px', color: tok.text3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }">{{ t.sub }}</div>
              <div :style="{ fontFamily: tok.font.mono, fontSize: '9px', color: tok.text3, marginLeft: '4px', flexShrink: 0 }">{{ t.uses > 1000 ? (t.uses / 1000).toFixed(1) + 'k' : t.uses }}</div>
            </div>
          </div>
        </div>

        <!-- Empty search state -->
        <div
          v-if="filteredTemplates.length === 0"
          :style="{
            gridColumn: '1 / -1',
            padding: '60px 40px',
            textAlign: 'center',
            color: tok.text3,
          }"
        >
          <div :style="{ fontSize: '28px', marginBottom: '10px' }">🔍</div>
          <div :style="{ fontSize: '13px', color: tok.text2, fontWeight: 500 }">没有找到匹配的模板</div>
          <div :style="{ fontSize: '11px', marginTop: '4px' }">尝试不同的关键词或切换分类</div>
        </div>
      </div>

      <!-- List view -->
      <div v-else class="grid gap-1.5" :style="{ marginTop: '14px' }">
        <div
          v-for="t in filteredTemplates"
          :key="t.id"
          class="flex items-center gap-3 cursor-pointer"
          :style="{
            padding: '6px 8px',
            background: tok.panel,
            border: `1px solid ${hoveredId === t.id ? tok.accent : tok.rule}`,
            borderRadius: `${tok.radiusSm}px`,
            transition: 'border-color 0.15s',
          }"
          @mouseenter="hoveredId = t.id"
          @mouseleave="hoveredId = null"
          @click="useTemplate(t)"
        >
          <!-- Mini preview -->
          <div
            :style="{
              width: '48px',
              height: '48px',
              borderRadius: `${tok.radiusSm}px`,
              flexShrink: 0,
              overflow: 'hidden',
              position: 'relative',
            }"
          >
            <img
              v-if="hasCover(t)"
              :src="t.cover"
              alt=""
              :style="{ width: '100%', height: '100%', objectFit: 'cover' }"
              @error="onCoverError(t.id)"
            />
            <div
              v-else
              :style="{
                width: '100%',
                height: '100%',
                background: t.preview.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
              }"
            >{{ t.preview.icon }}</div>
          </div>
          <div class="flex-1 min-w-0">
            <div :style="{ fontSize: '12.5px', fontWeight: 500 }">{{ t.name }}</div>
            <div :style="{ fontSize: '11px', color: tok.text3 }">{{ t.sub }}</div>
          </div>
          <div :style="{ fontFamily: tok.font.mono, fontSize: '10px', color: tok.text3, whiteSpace: 'nowrap' }">
            {{ t.ratio }} · ↑ {{ t.uses.toLocaleString() }}
          </div>
          <PmButton variant="primary" size="sm" @click.stop="useTemplate(t)">使用</PmButton>
        </div>

        <div
          v-if="filteredTemplates.length === 0"
          :style="{ padding: '60px 40px', textAlign: 'center', color: tok.text3 }"
        >
          <div :style="{ fontSize: '13px', color: tok.text2, fontWeight: 500 }">没有找到匹配的模板</div>
        </div>
      </div>
    </main>
  </div>
</template>
