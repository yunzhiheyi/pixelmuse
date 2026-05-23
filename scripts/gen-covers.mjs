/**
 * Generate template cover images using OpenAI GPT Image API
 * Usage: node scripts/gen-covers.mjs
 */
import { writeFile, readFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import OpenAI from 'openai'
import { HttpsProxyAgent } from 'https-proxy-agent'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Read .env
const envContent = await readFile(join(__dirname, '..', '.env'), 'utf-8')
const apiKey = envContent.match(/NUXT_OPENAI_API_KEY=(.+)/)?.[1]?.trim()
const proxyUrl = envContent.match(/HTTPS_PROXY=(.+)/)?.[1]?.trim() || process.env.HTTPS_PROXY
if (!apiKey) { console.error('No API key found in .env'); process.exit(1) }

const outDir = join(__dirname, '..', 'public', 'templates')
if (!existsSync(outDir)) await mkdir(outDir, { recursive: true })

// Init OpenAI client with proxy
const clientOpts = { apiKey }
if (proxyUrl) {
  clientOpts.httpAgent = new HttpsProxyAgent(proxyUrl)
  console.log(`🔗 Using proxy: ${proxyUrl}`)
}
const openai = new OpenAI(clientOpts)

// All templates with short prompts optimized for thumbnail previews
const templates = [
  { id: 't-001', prompt: '纯白色背景上的精美产品摄影，一瓶高级护肤品居中放置，影棚三点式灯光，柔和均匀阴影，超高分辨率电商主图，8K品质' },
  { id: 't-002', prompt: '温馨现代客厅里的产品生活场景照，柔和自然窗光，木质桌面上摆放着一杯咖啡和一本书旁边的高级耳机，浅景深，暖色调' },
  { id: 't-003', prompt: '双十一大促销海报设计，红金配色，对角线几何构图，大字"限时特惠"，彩带和火花装饰，视觉冲击力强，节日庆典氛围' },
  { id: 't-004', prompt: '高端产品包装盒3D效果图，30度角透视，哑光黑色盒子金色logo，深色渐变背景，专业灯光反射，浮雕质感，品牌标识展示' },
  { id: 't-005', prompt: '微距特写一只精致手表表面，超锐利对焦呈现金属纹理和刻度细节，戏剧性侧光，浅景深，奶油般虚化背景，工艺品质感' },
  { id: 't-006', prompt: '俯拍平铺摆拍，大理石桌面上整齐排列的化妆品套装、香水瓶和鲜花，均匀柔光，Instagram风格构图，干净美学' },
  { id: 't-007', prompt: '一只白色无线耳机悬浮在空中的创意产品图，蓝紫色渐变背景，下方柔和投影，科技感灯光，超现实悬浮效果，商业广告品质' },
  { id: 't-008', prompt: '产品使用前后对比图，左右分屏，左边暗沉的皮肤右边光滑透亮的皮肤，统一光线，before/after标注，护肤品广告风格' },

  { id: 't-009', prompt: '小红书风格种草推荐图，粉色柔和色调，一组精美的护肤品摆放在云朵般的背景上，可爱贴纸装饰元素，清新少女感' },
  { id: 't-010', prompt: '时尚OOTD全身穿搭照，干净极简背景，身穿米色大衣搭配牛仔裤的模特，自然柔光，杂志级时尚摄影' },
  { id: 't-011', prompt: '梦幻旅行目的地照片，希腊圣托里尼蓝白建筑，黄金时段温暖阳光，壮美海景背景，旅行博主美学风格，令人向往' },
  { id: 't-012', prompt: '美妆教程封面图，近距离女性面部特写，精致的眼妆细节，蝴蝶光照明，无瑕肌肤，粉色系高级美妆编辑品质' },
  { id: 't-013', prompt: '餐厅美食打卡照，俯拍角度精美日式拉面，筷子夹起面条的瞬间，热气腾腾，温暖环境光，木质桌面，令人垂涎' },
  { id: 't-014', prompt: '极简北欧风书桌角落，白色桌面上整齐摆放着蜡烛、绿植和一本杂志，自然光透过薄纱窗帘，平静祥和的家居美学' },
  { id: 't-015', prompt: '运动健身照片，阳光下户外跑步的女性，运动服展示，动感姿态，汗水和活力的美感，明亮高对比度，正能量满满' },
  { id: 't-016', prompt: '学习笔记封面图，俯拍一本打开的精致手写笔记本，彩色荧光笔标注重点，旁边一杯咖啡，文具整齐排列，温馨学习氛围' },

  { id: 't-017', prompt: 'Instagram精美方图，一杯拿铁艺术拉花咖啡放在大理石桌面上，旁边散落着咖啡豆，三分法构图，温暖色调，社交媒体风格' },
  { id: 't-018', prompt: 'YouTube视频缩略图，夸张的惊讶表情面部特写在右侧，左侧大字标题区域，红黄色块对比，高饱和度，高点击率设计' },
  { id: 't-019', prompt: '微信公众号文章封面，深蓝色背景上的抽象几何光效图案，左侧大面积留白适合标题，科技商务风格，专业数字艺术' },
  { id: 't-020', prompt: '社交媒体Stories竖版图，紫色到深蓝渐变背景，中间一位时尚女性的剪影，上下留白适合文字，全屏沉浸式视觉' },
  { id: 't-021', prompt: '朋友圈九宫格风格照片，咖啡店窗边的一杯卡布奇诺，柔和侧光，温暖色调，有质感的画面，适合社交分享的生活美学' },
  { id: 't-022', prompt: '微博热搜配图风格，深色背景上一个发光的地球数字化效果，科技新闻风格，蓝色光效，高冲击力视觉，信息图表美学' },
  { id: 't-023', prompt: '社交媒体个人主页横幅，抽象艺术渐变色块搭配几何线条，蓝紫粉色渐变，品牌感十足，现代数字艺术设计' },
  { id: 't-024', prompt: '线下活动邀请函海报，优雅的深紫色背景金色装饰边框，中间大面积留白适合文字信息，高级感设计，适合转发分享' },

  { id: 't-025', prompt: '极简现代logo设计展示，白色背景上一个由简洁几何形状组成的标志性图形符号，扁平设计，双色搭配，居中构图' },
  { id: 't-026', prompt: '高端商务名片效果图，深灰色卡纸上烫金logo和白色文字，微妙凸印纹理，45度角摆放，专业商务品牌形象' },
  { id: 't-027', prompt: '品牌VI视觉识别系统俯拍展示，统一配色的名片信纸信封和手提袋整齐排列在灰色台面上，专业品牌设计系统' },
  { id: 't-028', prompt: '品牌配色方案展示板，6个和谐色块整齐排列成网格，每个色块下标注HEX色号，白色背景，Pantone色卡风格' },
  { id: 't-029', prompt: '手写书法风格logo，优雅流畅的黑色毛笔字体在白色背景上，文艺品牌标识，自然的墨迹质感，咖啡店品牌风格' },
  { id: 't-030', prompt: '3D立体金属质感logo渲染，银色金属字母在深色背景上发出微光，精致的光影反射，C4D风格渲染，高端科技品牌' },
  { id: 't-031', prompt: '复古徽章风格logo，圆形深色底盘金色边框和装饰线条，中间是一个简洁的盾牌图案，做旧质感，户外探险品牌风格' },
  { id: 't-032', prompt: '品牌社交媒体视觉套件展示，整齐排列的手机屏幕展示统一风格的头像封面帖子模板，蓝紫色品牌色彩' },

  { id: 't-033', prompt: '赛博朋克未来城市全景插画，霓虹灯在湿润街道倒影，高耸摩天大楼上全息广告，雨中的粉紫青色灯光，飞行载具' },
  { id: 't-034', prompt: '精致水彩植物插画，手绘风格的粉色牡丹花和绿叶，透明水彩晕染效果，可见纸张纹理，柔和粉绿色调，梦幻温柔' },
  { id: 't-035', prompt: '等距2.5D插画展示现代科技办公空间，几何形状的桌椅电脑和绿植，鲜艳渐变色彩，蓝紫色调，可爱微型场景' },
  { id: 't-036', prompt: '中国传统工笔画风格，一只仙鹤站在盛开的牡丹花旁，精细笔触，水墨渲染背景，金色和朱红点缀，丝绢卷轴质感' },
  { id: 't-037', prompt: '现代扁平矢量插画，一群人在合作办公的场景，干净简洁的几何形状人物，鲜艳互补色调色板，网页主视觉品质' },
  { id: 't-038', prompt: '精致像素艺术插画，一个可爱的像素风格城堡场景，16位复古游戏美学，鲜明色块，有限调色板，怀旧游戏风格' },
  { id: 't-039', prompt: '日系动漫风格樱花树下的少女插画，大眼睛精致发丝，赛璐珞着色，飘落的粉色花瓣，蓝天白云背景，唯美温柔' },
  { id: 't-040', prompt: '极简单线条艺术，一笔画风格的女性侧脸轮廓，优雅流畅的黑色线条在白色背景上，不间断连续线条，抽象艺术' },

  { id: 't-041', prompt: '米其林级精致料理摄影，白色餐盘上的一道精美鹅肝配酱汁，微型香草装饰，暗调背景顶部打光，食物艺术摆盘' },
  { id: 't-042', prompt: '中式红烧肉在传统砂锅中，油亮红润的肉块，八角和葱姜装饰，热气腾腾，暖色自然光，木质桌面，家常菜风格' },
  { id: 't-043', prompt: '精致法式马卡龙塔近距离摄影，柔和粉彩色的马卡龙层叠排列，糖粉撒落，梦幻虚化背景，下午茶甜品展柜品质' },
  { id: 't-044', prompt: '抹茶拿铁饮品广告摄影，透明玻璃杯中绿色和白色层次分明，冰块可见，杯壁水珠凝结，干净渐变绿色背景，清凉感' },
  { id: 't-045', prompt: '日式寿司拼盘俯拍摄影，精美的三文鱼和金枪鱼握寿司整齐排列在黑色石板上，芥末和酱油搭配，侘寂风格极简构图' },
  { id: 't-046', prompt: '新鲜出炉的手工欧包面包摄影，金棕色酥脆外皮裂纹，撒落面粉，亚麻布衬底，温暖侧光突出纹理，面包房氛围' },
  { id: 't-047', prompt: '色彩斑斓的新鲜蔬果俯拍，红色番茄黄色柠檬绿色牛油果紫色茄子整齐排列，深色木质台面，丰收鲜艳的画面' },
  { id: 't-048', prompt: '精美鸡尾酒摄影，透明玻璃杯中蓝色渐变饮品，柠檬片和薄荷叶装饰，深色酒吧环境氛围灯，液面光影效果，微醺夜场' },

  { id: 't-049', prompt: '北欧风现代客厅室内设计照片，灰色布艺沙发搭配靠垫，落地窗自然光充沛，浅橡木地板，室内绿植，温暖极简' },
  { id: 't-050', prompt: '豪华别墅大厅室内摄影，大理石地面水晶吊灯，落地窗外花园景观，深色木质和金色装饰，高天花板，奢华精致' },
  { id: 't-051', prompt: '现代开放式厨房设计，白色哑光无把手柜门，瀑布式大理石中岛台，铜色吊灯，嵌入式电器，晨光中整洁美观' },
  { id: 't-052', prompt: '温馨卧室室内设计，大号床叠加白色和米色调寝具，柔和床头灯光，薄纱窗帘晨光，木质床头柜，安静舒适的氛围' },
  { id: 't-053', prompt: '日式和风室内设计，榻榻米房间，障子推拉门，自然木质和竹子装饰，一个小盆景，柔和间接照明，禅意宁静空间' },
  { id: 't-054', prompt: '工业风Loft公寓，裸露红砖墙混凝土天花板，黑色铁艺吊灯，复古皮质棕色沙发，大面积玻璃窗，都市美学' },
  { id: 't-055', prompt: '精美花园阳台设计，藤编休闲桌椅搭配柔软坐垫，各种绿色植物和花盆环绕，木质甲板地面，午后温暖阳光' },
  { id: 't-056', prompt: '高端酒店风格浴室，大理石纹理墙面，独立式白色浴缸，雨淋花洒，暖色氛围灯，整洁的毛巾和香薰蜡烛，spa放松' },

  { id: 't-057', prompt: '专业商务头像照，中灰色影棚背景，身穿深色西装的男性，伦勃朗光照明，自信亲和表情，锐利眼部对焦，LinkedIn级品质' },
  { id: 't-058', prompt: '艺术创意人像摄影，蓝色和红色彩色灯光映射在面部，强烈明暗对比，深邃目光，影棚烟雾效果，时尚杂志大片风格' },
  { id: 't-059', prompt: '日系清新户外人像，黄金时段逆光拍摄的女性，发丝光晕效果，绿色虚化背景，胶片质感微颗粒，自然放松的表情' },
  { id: 't-060', prompt: '复古胶片风格人像，暖琥珀色调，可见胶片颗粒和轻微暗角，70年代复古造型，怀旧温暖的画面感，Kodak胶片质感' },
  { id: 't-061', prompt: '经典黑白人像摄影，戏剧性明暗对比灯光，深邃的黑色和明亮高光，强烈情感表达，窗户方向光源，永恒黑白之美' },
  { id: 't-062', prompt: '萌宠摄影，一只橘色小猫咪直视镜头的大圆眼睛，柔和粉色影棚背景，蓬松毛发质感，暖心可爱表情，宠物杂志封面' },
  { id: 't-063', prompt: '儿童写真摄影，一个小女孩在草地上开心奔跑的瞬间，明亮温暖阳光，浅景深，纯真笑容，充满童趣和生命力' },
  { id: 't-064', prompt: '情侣写真摄影，背光剪影效果的一对情侣相依偎，黄金时段暖色光线，海边或草地背景，浪漫梦幻虚化，甜蜜氛围' },
]

const DELAY_MS = 13000 // 13s between requests = ~4.6/min, under the 5/min limit

async function generateImage(t) {
  const outPath = join(outDir, `${t.id}.webp`)
  if (existsSync(outPath)) {
    console.log(`⏭  ${t.id} already exists, skipping`)
    return 'skip'
  }

  console.log(`🎨 Generating ${t.id}...`)
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await openai.images.generate({
        model: 'gpt-image-1',
        prompt: t.prompt,
        n: 1,
        size: '1024x1024',
        quality: 'low',
      })

      const b64 = response.data?.[0]?.b64_json
      if (!b64) {
        console.error(`❌ ${t.id} no image data in response`)
        return 'fail'
      }

      const buffer = Buffer.from(b64, 'base64')
      await writeFile(outPath, buffer)
      console.log(`✅ ${t.id} saved (${(buffer.length / 1024).toFixed(0)}KB)`)
      return 'ok'
    } catch (err) {
      if (err.status === 429 && attempt < 3) {
        console.log(`⏳ ${t.id} rate limited, waiting 15s (attempt ${attempt}/3)...`)
        await new Promise(r => setTimeout(r, 15000))
      } else {
        console.error(`❌ ${t.id} error:`, err.message)
        return 'fail'
      }
    }
  }
  return 'fail'
}

// Process sequentially to respect rate limits
async function run() {
  const remaining = templates.filter(t => !existsSync(join(outDir, `${t.id}.webp`)))
  console.log(`\n📸 ${remaining.length} covers remaining (${templates.length - remaining.length} already done)\n`)

  let done = 0
  for (const t of remaining) {
    const result = await generateImage(t)
    done++
    if (result === 'ok' && done < remaining.length) {
      console.log(`   (${done}/${remaining.length}) waiting ${DELAY_MS/1000}s...\n`)
      await new Promise(r => setTimeout(r, DELAY_MS))
    }
  }

  const finalCount = templates.filter(t => existsSync(join(outDir, `${t.id}.webp`))).length
  console.log(`\n🎉 Done! ${finalCount}/${templates.length} covers generated.\n`)
}

run()
