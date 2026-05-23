<script setup lang="ts">
definePageMeta({ layout: 'default' })

const tok = useTokens()
const router = useRouter()
const { user, credits, trialDaysLeft, isTrialActive } = useAuth()
const { gallery } = useGallery()
const { public: { credits: creditsConfig } } = useRuntimeConfig()

const draft = ref('')
const busy = ref(false)
const showOnboarding = ref(true)

const suggestions = ['白底电商主图', '小红书封面', '极简 Logo', '复古海报', '美食特写', '人物肖像']

const recentWorks = computed(() => gallery.value.slice(0, 6))

async function quickGenerate() {
  if (!draft.value.trim() || busy.value) return
  busy.value = true
  try {
    router.push({ path: '/create', query: { prompt: draft.value } })
  } finally {
    busy.value = false
  }
}

// Sidebar items
const sidebarItems = computed(() => [
  { icon: '◐', label: '工作台', path: '/', active: true },
  { icon: '▢', label: '所有作品', path: '/gallery', count: gallery.value.length },
  { icon: '★', label: '收藏', path: '/gallery?filter=fav', count: gallery.value.filter(g => g.fav).length },
  { icon: '◆', label: '模板库', path: '/templates' },
  { icon: 'T', label: '文生图', path: '/create' },
  { icon: 'I', label: '图生图', path: '/edit' },
])

const categories = ['电商详情', '小红书', '社交媒体', 'Logo & 品牌', '插画设计', '人物肖像']

const quickStartCards = [
  { key: 'T', title: '文生图', desc: '描述生成 · 多尺寸 · 批量', color: '#6ee7b7', path: '/create' },
  { key: 'I', title: '图生图', desc: '参考图修改 · 蒙版重绘', color: '#7aa8ff', path: '/edit' },
  { key: 'L', title: '模板生成', desc: '64 个行业预设 · 一键出图', color: '#f0b35a', path: '/templates' },
  { key: 'G', title: '画廊', desc: '自动归档 · 收藏 · 导出', color: '#c97ad9', path: '/gallery' },
]

const stats = computed(() => {
  const favCount = gallery.value.filter(g => g.fav).length
  const t2iCount = gallery.value.filter(g => g.type === 't2i').length
  const tplCount = gallery.value.filter(g => g.type === 'tpl').length
  return [
    { label: '本月生成', value: String(gallery.value.length), change: gallery.value.length > 0 ? `+${Math.min(gallery.value.length, 18)}` : null },
    { label: '模板使用', value: String(tplCount), change: tplCount > 0 ? `+${tplCount}` : null },
    { label: '收藏', value: String(favCount), change: favCount > 0 ? `+${favCount}` : null },
    { label: '积分余额', value: credits.value.toLocaleString(), change: null, isCredits: true },
  ]
})
</script>

<template>
  <div class="flex flex-1 min-h-0" :style="{ display: 'grid', gridTemplateColumns: '220px 1fr' }">
    <!-- Sidebar -->
    <aside
      :style="{
        background: tok.panel,
        borderRight: `1px solid ${tok.rule}`,
        padding: '14px 8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
        overflow: 'auto',
      }"
    >
      <NuxtLink
        v-for="item in sidebarItems"
        :key="item.label"
        :to="item.path"
        class="no-underline"
        :style="{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '7px 10px',
          borderRadius: `${tok.radiusSm}px`,
          background: item.active ? tok.panel2 : 'transparent',
          color: item.active ? tok.text : tok.text2,
          fontSize: '12.5px',
          fontWeight: item.active ? 500 : 400,
          cursor: 'pointer',
        }"
      >
        <span
          :style="{
            fontFamily: tok.font.mono,
            fontSize: '11px',
            width: '14px',
            textAlign: 'center',
            color: item.active ? tok.accent : tok.text3,
          }"
        >{{ item.icon }}</span>
        <span>{{ item.label }}</span>
        <span
          v-if="item.count != null"
          :style="{
            marginLeft: 'auto',
            color: tok.text3,
            fontFamily: tok.font.mono,
            fontSize: '10px',
          }"
        >{{ item.count }}</span>
      </NuxtLink>

      <!-- Categories -->
      <div
        :style="{
          marginTop: '16px',
          paddingTop: '12px',
          borderTop: `1px solid ${tok.rule}`,
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '12px 10px 8px',
        }"
      >分类</div>
      <NuxtLink
        v-for="cat in categories"
        :key="cat"
        to="/templates"
        class="no-underline"
        :style="{
          padding: '5px 10px',
          fontSize: '12px',
          color: tok.text2,
          cursor: 'pointer',
          borderRadius: `${tok.radiusSm}px`,
        }"
      >{{ cat }}</NuxtLink>

      <!-- Credits & Trial card -->
      <div
        :style="{
          marginTop: 'auto',
          padding: '12px',
          background: tok.panel2,
          border: `1px solid ${tok.rule}`,
          borderRadius: `${tok.radius}px`,
          fontSize: '11.5px',
          color: tok.text2,
          lineHeight: 1.5,
        }"
      >
        <div class="flex justify-between items-center" :style="{ marginBottom: '8px' }">
          <span :style="{ color: tok.text, fontWeight: 500 }">积分余额</span>
          <span :style="{ color: tok.accent, fontFamily: tok.font.mono, fontWeight: 600 }">◆ {{ credits.toLocaleString() }}</span>
        </div>
        <div v-if="isTrialActive" :style="{ fontSize: '11px', color: tok.text3, marginBottom: '6px' }">
          免费试用剩余 <span :style="{ color: tok.accent }">{{ trialDaysLeft }} 天</span>
        </div>
        <div
          :style="{
            height: '3px',
            background: tok.bg,
            borderRadius: '2px',
            overflow: 'hidden',
            marginBottom: '8px',
          }"
        >
          <div
            :style="{
              height: '100%',
              width: `${Math.min(100, (credits / (creditsConfig.initial || 500)) * 100)}%`,
              background: credits > 50 ? tok.accent : '#f87171',
              transition: 'width 0.3s ease',
            }"
          />
        </div>
        <div :style="{ color: tok.text3, fontSize: '10.5px', fontFamily: tok.font.mono }">
          约可生成 {{ Math.floor(credits / (creditsConfig.costT2i || 2)) }} 张图
        </div>
        <PmButton variant="primary" size="sm" style="margin-top: 8px; width: 100%; justify-content: center;">
          升级到 Pro
        </PmButton>
      </div>
    </aside>

    <!-- Main content -->
    <main :style="{ padding: '20px 24px', overflow: 'auto' }">
      <!-- Onboarding banner -->
      <div
        v-if="showOnboarding"
        class="flex items-center gap-3"
        :style="{
          padding: '10px 14px',
          marginBottom: '14px',
          background: tok.accentSoft,
          border: `1px solid ${tok.accentDim}`,
          borderRadius: `${tok.radius}px`,
          fontSize: '12.5px',
          color: tok.text,
        }"
      >
        <span
          :style="{
            width: '22px',
            height: '22px',
            borderRadius: `${tok.radiusSm}px`,
            background: tok.accent,
            color: tok.accentText,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '12px',
          }"
        >✦</span>
        <span class="flex-1">
          <strong>欢迎使用 PixelMuse</strong> · 你有
          <span :style="{ color: tok.accent, fontWeight: 600 }">◆ {{ credits.toLocaleString() }}</span>
          积分可用<template v-if="isTrialActive">，免费试用 {{ trialDaysLeft }} 天</template>。直接输入描述开始创作吧！
        </span>
        <span
          class="cursor-pointer"
          :style="{
            fontFamily: tok.font.mono,
            fontSize: '10.5px',
            color: tok.text2,
          }"
          @click="showOnboarding = false"
        >知道了 ✕</span>
      </div>

      <!-- Hero command bar -->
      <div
        :style="{
          background: tok.panel,
          border: `1px solid ${tok.rule}`,
          borderRadius: `${tok.radiusLg}px`,
          padding: '24px 24px 20px',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '18px',
        }"
      >
        <div
          :style="{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 90% 0%, ${tok.accentDim} 0%, transparent 55%)`,
            pointerEvents: 'none',
          }"
        />
        <div class="relative">
          <PmAccentTag dot>GPT IMAGE · 模型在线</PmAccentTag>
          <h1
            :style="{
              fontSize: '30px',
              fontWeight: 600,
              margin: '14px 0 0',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
            }"
          >
            从一句话开始 <span :style="{ color: tok.text3 }">—</span>
            <span :style="{ color: tok.text2, fontWeight: 400 }"> 整个画面交给我们。</span>
          </h1>
          <div :style="{ fontSize: '13px', color: tok.text2, marginTop: '8px' }">
            64 个行业预设 · 8 个场景 · 文生 / 图生 / 蒙版重绘
          </div>

          <!-- Big prompt input -->
          <div
            class="flex items-center"
            :style="{
              marginTop: '18px',
              background: tok.bg,
              border: `1px solid ${tok.rule}`,
              borderRadius: `${tok.radius}px`,
              padding: '12px 14px',
              gap: '10px',
            }"
          >
            <span :style="{ fontFamily: tok.font.mono, color: tok.text3, fontSize: '13px' }">›</span>
            <input
              v-model="draft"
              placeholder="描述你想要的画面，例如「极简北欧风客厅，落地窗，冬日柔光」..."
              :style="{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: tok.text,
                fontSize: '14px',
                fontFamily: tok.font.sans,
              }"
              @keydown.meta.enter="quickGenerate"
              @keydown.ctrl.enter="quickGenerate"
            />
            <span
              :style="{
                fontFamily: tok.font.mono,
                fontSize: '10px',
                color: tok.text3,
                padding: '2px 6px',
                border: `1px solid ${tok.rule}`,
                borderRadius: `${tok.radiusSm}px`,
              }"
            >1:1</span>
            <span
              :style="{
                fontFamily: tok.font.mono,
                fontSize: '10px',
                color: tok.text3,
                padding: '2px 6px',
                border: `1px solid ${tok.rule}`,
                borderRadius: `${tok.radiusSm}px`,
              }"
            >HD</span>
            <PmButton variant="primary" size="md" :disabled="busy || !draft.trim()" @click="quickGenerate">
              <template v-if="busy">生成中…</template>
              <template v-else>生成 <span :style="{ fontFamily: tok.font.mono, opacity: 0.7, fontSize: '11px' }">⌘↵</span></template>
            </PmButton>
          </div>

          <!-- Suggestions -->
          <div class="flex flex-wrap items-center gap-2" :style="{ marginTop: '14px' }">
            <span :style="{ fontSize: '11px', color: tok.text3, marginRight: '4px' }">试试：</span>
            <span
              v-for="s in suggestions"
              :key="s"
              class="cursor-pointer"
              :style="{
                fontSize: '11.5px',
                color: tok.text2,
                padding: '4px 10px',
                border: `1px solid ${tok.rule}`,
                borderRadius: '999px',
                background: tok.panel2,
              }"
              @click="draft = s"
            >{{ s }}</span>
          </div>
        </div>
      </div>

      <!-- Two-col: Recent Works + Quick Start -->
      <div :style="{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }">
        <!-- Recent works -->
        <div>
          <PmSectionTitle title="最近作品" :hint="`共 ${gallery.length} 张`">
            <template #action>
              <NuxtLink
                to="/gallery"
                :style="{ fontFamily: tok.font.mono, fontSize: '10.5px', color: tok.text3, cursor: 'pointer' }"
              >查看全部 →</NuxtLink>
            </template>
          </PmSectionTitle>
          <div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }">
            <PmPlaceholder
              v-for="i in 6"
              :key="i"
              ratio="1:1"
              :tone="i - 1"
            />
          </div>
        </div>

        <!-- Quick start -->
        <div>
          <PmSectionTitle title="快速开始" />
          <div class="grid gap-2">
            <NuxtLink
              v-for="card in quickStartCards"
              :key="card.title"
              :to="card.path"
              class="flex items-center gap-3 no-underline cursor-pointer"
              :style="{
                padding: '12px',
                background: tok.panel,
                border: `1px solid ${tok.rule}`,
                borderRadius: `${tok.radius}px`,
              }"
            >
              <div
                class="flex items-center justify-center"
                :style="{
                  width: '32px',
                  height: '32px',
                  borderRadius: `${tok.radiusSm}px`,
                  background: tok.panel2,
                  border: `1px solid ${tok.rule}`,
                  fontFamily: tok.font.mono,
                  fontSize: '13px',
                  fontWeight: 600,
                  color: card.color,
                }"
              >{{ card.key }}</div>
              <div class="flex-1">
                <div :style="{ fontSize: '12.5px', fontWeight: 500, color: tok.text }">{{ card.title }}</div>
                <div :style="{ fontSize: '11px', color: tok.text3, marginTop: '1px' }">{{ card.desc }}</div>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" :stroke="tok.text3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Activity stats -->
      <div :style="{ marginTop: '18px' }">
        <PmSectionTitle title="本月概览" />
        <div
          :style="{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '8px',
            background: tok.panel,
            border: `1px solid ${tok.rule}`,
            borderRadius: `${tok.radius}px`,
            padding: '4px',
          }"
        >
          <div
            v-for="stat in stats"
            :key="stat.label"
            :style="{
              padding: '14px 16px',
              borderRadius: `${tok.radiusSm}px`,
            }"
          >
            <div
              :style="{
                fontSize: '11px',
                color: tok.text3,
                letterSpacing: '0.02em',
                fontFamily: tok.font.mono,
                textTransform: 'uppercase',
              }"
            >{{ stat.label }}</div>
            <div class="flex items-baseline gap-2" :style="{ marginTop: '6px' }">
              <span :style="{ fontSize: '24px', fontWeight: 600, letterSpacing: '-0.02em' }">{{ stat.value }}</span>
              <span
                v-if="stat.change"
                :style="{ fontFamily: tok.font.mono, fontSize: '11px', color: tok.accent }"
              >{{ stat.change }}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
