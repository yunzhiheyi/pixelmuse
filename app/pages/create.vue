<script setup lang="ts">
definePageMeta({ layout: 'default' })

const tok = useTokens()
const route = useRoute()
const router = useRouter()
const { gallery, addItems } = useGallery()
const { credits, updateCredits } = useAuth()
const { public: { credits: creditsConfig } } = useRuntimeConfig()

// Size resolution mapping
const sizeMap: Record<string, string> = {
  '1:1': '1024x1024',
  '4:5': '1024x1280',
  '3:4': '1024x1365',
  '16:9': '1536x1024',
  '2:3': '1024x1536',
  '9:16': '1024x1792',
  '2:1': '1536x768',
}

// State
const prompt = ref((route.query.prompt as string) || '')
const negative = ref('')
const validRatios = Object.keys(sizeMap)
const initRatio = (route.query.ratio as string) || '1:1'
const size = ref<string | number>(validRatios.includes(initRatio) ? initRatio : '1:1')
const quality = ref<string | number>('HD')
const count = ref<string | number>(4)
const lang = ref('自动')
const seed = ref('rnd')
const cfg = ref(7.5)
const steps = ref(30)
const showAdvanced = ref(false)

const langOptions = ['自动', '中文', 'English', '日本語', '한국어']
const langPromptMap: Record<string, string> = {
  '自动': '',
  '中文': '\n[IMPORTANT: All text that appears in the image MUST be written in Simplified Chinese (简体中文). Do not use any other language for text in the image.]',
  'English': '\n[IMPORTANT: All text that appears in the image MUST be written in English. Do not use any other language for text in the image.]',
  '日本語': '\n[IMPORTANT: All text that appears in the image MUST be written in Japanese (日本語). Do not use any other language for text in the image.]',
  '한국어': '\n[IMPORTANT: All text that appears in the image MUST be written in Korean (한국어). Do not use any other language for text in the image.]',
}

function buildPrompt(rawPrompt: string): string {
  const suffix = langPromptMap[String(lang.value)] || ''
  return rawPrompt + suffix
}
const busy = ref(false)
const progress = ref(0)
const results = ref<any[]>([])
const batchN = ref(42)

const costPerImage = computed(() => creditsConfig.costT2i || 2)
const totalCost = computed(() => costPerImage.value * Number(count.value))
const canAfford = computed(() => credits.value >= totalCost.value)
const errMsg = ref('')

async function generate() {
  if (!prompt.value.trim() || busy.value) return
  errMsg.value = ''

  if (!canAfford.value) {
    errMsg.value = `积分不足，需要 ${totalCost.value} 积分，当前余额 ${credits.value}`
    return
  }

  busy.value = true
  progress.value = 0
  results.value = []
  batchN.value++

  const interval = setInterval(() => {
    progress.value = Math.min(progress.value + Math.random() * 18, 92)
  }, 220)

  try {
    const data = await $fetch<{ images: any[]; creditsUsed: number; creditsRemaining: number }>('/api/generate/text-to-image', {
      method: 'POST',
      body: {
        prompt: buildPrompt(prompt.value),
        size: sizeMap[String(size.value)] || '1024x1024',
        quality: String(quality.value).toLowerCase() === 'hd' ? 'high' : 'auto',
        n: Number(count.value),
      },
    })

    clearInterval(interval)
    progress.value = 100

    // Update credits balance
    updateCredits(data.creditsRemaining)

    if (data.images && Array.isArray(data.images)) {
      results.value = data.images.map((img: any, i: number) => ({
        id: 'gen-' + Date.now() + '-' + i,
        prompt: prompt.value,
        negative: negative.value,
        ratio: String(size.value),
        size: sizeMap[String(size.value)] || '1024x1024',
        quality: String(quality.value),
        seed: Math.floor(Math.random() * 1e6) + i,
        type: 't2i' as const,
        ts: Date.now(),
        imageUrl: img.filePath,
      }))
      addItems(results.value)
    }
  } catch (e: any) {
    console.error('Generation failed:', e)
    errMsg.value = e?.data?.statusMessage || e?.message || '生成失败，请重试'
  } finally {
    clearInterval(interval)
    setTimeout(() => {
      busy.value = false
      progress.value = 0
    }, 400)
  }
}

// Recent history items
const historyItems = computed(() => gallery.value.slice(0, 12))
</script>

<template>
  <div class="flex flex-1 min-h-0" :style="{ display: 'grid', gridTemplateColumns: '300px 1fr 280px' }">
    <!-- Left: Composer Panel -->
    <aside
      :style="{
        background: tok.panel,
        borderRight: `1px solid ${tok.rule}`,
        padding: '14px',
        overflow: 'auto',
        display: 'flex',
        flexDirection: 'column',
      }"
    >
      <!-- Header -->
      <div
        class="flex justify-between items-center"
        :style="{
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          paddingBottom: '10px',
          marginBottom: '12px',
          borderBottom: `1px solid ${tok.rule}`,
        }"
      >
        <span>Compose · 文生图</span>
        <span :style="{ color: tok.accent }">● 模型在线</span>
      </div>

      <!-- Prompt -->
      <PmFieldLabel>Prompt <span :style="{ color: tok.text3, fontWeight: 400 }">· 中英文皆可</span></PmFieldLabel>
      <textarea
        v-model="prompt"
        placeholder="一只虎斑猫坐在木质窗台上，望着远方的橘色落日，油画风格，温暖的光线..."
        :style="{
          width: '100%',
          background: tok.bg,
          border: `1px solid ${tok.rule}`,
          borderRadius: `${tok.radiusSm}px`,
          padding: '10px',
          minHeight: '96px',
          fontSize: '12.5px',
          lineHeight: 1.55,
          color: tok.text,
          fontFamily: tok.font.mono,
          outline: 'none',
          resize: 'vertical',
        }"
        @keydown.meta.enter="generate"
        @keydown.ctrl.enter="generate"
      />
      <div
        class="flex justify-between"
        :style="{
          marginTop: '6px',
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
        }"
      >
        <span class="flex gap-2">
          <span class="cursor-pointer">↑ 优化</span>
          <span class="cursor-pointer">↻ 历史</span>
        </span>
        <span>{{ prompt.length }} / 1000</span>
      </div>

      <!-- Negative -->
      <PmFieldLabel style="margin-top: 14px">Negative <span :style="{ color: tok.text3, fontWeight: 400 }">· 排除</span></PmFieldLabel>
      <input
        v-model="negative"
        placeholder="blurry, low quality, deformed"
        :style="{
          width: '100%',
          background: tok.bg,
          border: `1px solid ${tok.rule}`,
          borderRadius: `${tok.radiusSm}px`,
          padding: '8px',
          fontSize: '12px',
          color: tok.text,
          fontFamily: tok.font.mono,
          outline: 'none',
        }"
      />

      <!-- Size -->
      <PmFieldLabel style="margin-top: 14px">
        尺寸
        <span :style="{ color: tok.text3, fontFamily: tok.font.mono, fontSize: '10.5px', fontWeight: 400 }">
          {{ sizeMap[String(size)] || '1024x1024' }}
        </span>
      </PmFieldLabel>
      <PmSegSelect v-model="size" :options="['1:1', '4:5', '3:4', '16:9', '2:3', '9:16']" />

      <!-- Quality -->
      <PmFieldLabel style="margin-top: 12px">质量</PmFieldLabel>
      <PmSegSelect v-model="quality" :options="['草稿', 'Auto', 'HD']" />

      <!-- Count -->
      <PmFieldLabel style="margin-top: 12px">数量</PmFieldLabel>
      <PmSegSelect v-model="count" :options="[1, 2, 4]" />

      <!-- Language -->
      <PmFieldLabel style="margin-top: 12px">
        输出语言
        <span :style="{ color: tok.text3, fontFamily: tok.font.mono, fontSize: '10.5px', fontWeight: 400 }">图中文字</span>
      </PmFieldLabel>
      <div class="flex flex-wrap gap-1.5">
        <span
          v-for="l in langOptions"
          :key="l"
          class="cursor-pointer"
          :style="{
            padding: '4px 10px',
            borderRadius: '999px',
            fontSize: '11.5px',
            border: `1px solid ${l === lang ? tok.accent : tok.rule}`,
            background: l === lang ? tok.accentDim : tok.bg,
            color: l === lang ? tok.accent : tok.text2,
            fontWeight: l === lang ? 500 : 400,
          }"
          @click="lang = l"
        >{{ l }}</span>
      </div>

      <!-- Advanced -->
      <div :style="{ marginTop: '16px', paddingTop: '12px', borderTop: `1px solid ${tok.rule}` }">
        <div
          class="flex justify-between items-center cursor-pointer"
          :style="{ fontSize: '11px', color: tok.text2, marginBottom: showAdvanced ? '8px' : '0', fontWeight: 500 }"
          @click="showAdvanced = !showAdvanced"
        >
          <span>高级 · Advanced</span>
          <svg
            width="12" height="12" viewBox="0 0 24 24" fill="none" :stroke="tok.text3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            :style="{ transform: showAdvanced ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.15s ease' }"
          ><path d="m6 9 6 6 6-6"/></svg>
        </div>
        <div v-if="showAdvanced" class="grid gap-1.5">
          <!-- Seed -->
          <div
            class="flex justify-between items-center"
            :style="{
              padding: '6px 0',
              borderBottom: `1px solid ${tok.ruleSoft}`,
              fontFamily: tok.font.mono,
              fontSize: '11px',
            }"
          >
            <span :style="{ color: tok.text3 }">Seed</span>
            <input
              v-model="seed"
              placeholder="rnd"
              :style="{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: tok.text2,
                textAlign: 'right',
                width: '80px',
                fontFamily: tok.font.mono,
                fontSize: '11px',
              }"
            />
          </div>
          <!-- CFG Scale -->
          <div
            :style="{
              padding: '6px 0',
              borderBottom: `1px solid ${tok.ruleSoft}`,
              fontFamily: tok.font.mono,
              fontSize: '11px',
            }"
          >
            <div class="flex justify-between items-center">
              <span :style="{ color: tok.text3 }">CFG Scale</span>
              <span :style="{ color: tok.text2 }">{{ cfg }}</span>
            </div>
            <input
              v-model.number="cfg"
              type="range"
              min="1"
              max="20"
              step="0.5"
              :style="{
                width: '100%',
                marginTop: '6px',
                accentColor: tok.accent,
                height: '4px',
              }"
            />
            <div class="flex justify-between" :style="{ fontSize: '9px', color: tok.text3, marginTop: '2px' }">
              <span>1</span>
              <span>20</span>
            </div>
          </div>
          <!-- Steps -->
          <div
            :style="{
              padding: '6px 0',
              borderBottom: `1px solid ${tok.ruleSoft}`,
              fontFamily: tok.font.mono,
              fontSize: '11px',
            }"
          >
            <div class="flex justify-between items-center">
              <span :style="{ color: tok.text3 }">Steps</span>
              <span :style="{ color: tok.text2 }">{{ steps }}</span>
            </div>
            <input
              v-model.number="steps"
              type="range"
              min="10"
              max="100"
              step="5"
              :style="{
                width: '100%',
                marginTop: '6px',
                accentColor: tok.accent,
                height: '4px',
              }"
            />
            <div class="flex justify-between" :style="{ fontSize: '9px', color: tok.text3, marginTop: '2px' }">
              <span>10</span>
              <span>100</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Credits indicator -->
      <div
        :style="{
          marginTop: 'auto',
          padding: '8px 10px',
          background: tok.bg,
          border: `1px solid ${tok.rule}`,
          borderRadius: `${tok.radiusSm}px`,
          marginBottom: '8px',
        }"
      >
        <div class="flex justify-between items-center" :style="{ fontFamily: tok.font.mono, fontSize: '11px' }">
          <span :style="{ color: tok.text3 }">本次消耗</span>
          <span :style="{ color: tok.accent }">◆ {{ totalCost }} 积分</span>
        </div>
        <div class="flex justify-between items-center" :style="{ fontFamily: tok.font.mono, fontSize: '10.5px', marginTop: '4px' }">
          <span :style="{ color: tok.text3 }">余额</span>
          <span :style="{ color: canAfford ? tok.text2 : '#f87171' }">◆ {{ credits.toLocaleString() }}</span>
        </div>
      </div>

      <!-- Error message -->
      <div
        v-if="errMsg"
        :style="{
          padding: '8px 10px',
          background: 'rgba(248,113,113,0.1)',
          border: '1px solid rgba(248,113,113,0.3)',
          borderRadius: `${tok.radiusSm}px`,
          fontSize: '11.5px',
          color: '#f87171',
          marginBottom: '8px',
        }"
      >{{ errMsg }}</div>

      <!-- Generate button -->
      <PmButton
        variant="primary"
        size="md"
        :disabled="busy || !prompt.trim() || !canAfford"
        :style="{
          width: '100%',
          justifyContent: 'space-between',
          padding: '10px 14px',
          fontSize: '13px',
        }"
        @click="generate"
      >
        <span>{{ busy ? '生成中…' : `生成 ${count} 张 · ${totalCost} 积分` }}</span>
        <span :style="{ fontFamily: tok.font.mono, opacity: 0.7, fontSize: '11px' }">⌘↵</span>
      </PmButton>
    </aside>

    <!-- Center: Canvas -->
    <PmDotsBg :style="{ padding: '14px 18px', overflow: 'auto', flex: 1 }">
      <!-- Canvas header -->
      <div class="flex justify-between items-center mb-3">
        <div class="flex gap-2 items-center">
          <PmAccentTag v-if="busy" dot>生成中 · {{ Math.round(progress) }}%</PmAccentTag>
          <PmAccentTag v-else-if="results.length > 0">✓ 完成 · 批次 #{{ batchN }}</PmAccentTag>
          <span
            v-else
            :style="{ fontFamily: tok.font.mono, fontSize: '11px', color: tok.text3 }"
          >等待输入...</span>
          <span :style="{ fontFamily: tok.font.mono, fontSize: '10.5px', color: tok.text3 }">
            {{ count }} 张 · {{ size }} · {{ quality }}
          </span>
        </div>
        <div class="flex gap-1">
          <PmButton size="sm">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            网格
          </PmButton>
          <PmButton size="sm" :disabled="results.length === 0">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>
            导出
          </PmButton>
        </div>
      </div>

      <!-- Progress bar -->
      <div
        v-if="busy"
        :style="{
          height: '3px',
          background: tok.panel2,
          borderRadius: '2px',
          overflow: 'hidden',
          marginBottom: '14px',
        }"
      >
        <div
          :style="{
            height: '100%',
            width: `${progress}%`,
            background: tok.accent,
            transition: 'width 0.2s ease',
          }"
        />
      </div>

      <!-- Results grid -->
      <div
        :style="{
          display: 'grid',
          gridTemplateColumns: Number(count) <= 2 ? 'repeat(2, 1fr)' : 'repeat(2, 1fr)',
          gap: '12px',
        }"
      >
        <!-- Skeleton loading -->
        <template v-if="busy">
          <div
            v-for="i in Number(count)"
            :key="'skel-' + i"
            class="pm-shimmer"
            :style="{
              aspectRatio: String(size).includes(':') ? String(size).replace(':', '/') : '1/1',
              borderRadius: `${tok.radiusSm}px`,
              border: `1px solid ${tok.rule}`,
              position: 'relative',
              animationDelay: `${(i - 1) * 0.12}s`,
            }"
          >
            <div
              :style="{
                position: 'absolute',
                top: '8px',
                left: '8px',
                fontFamily: tok.font.mono,
                fontSize: '10px',
                color: tok.text3,
              }"
            >generating…</div>
          </div>
        </template>

        <!-- Results -->
        <template v-else-if="results.length > 0">
          <div
            v-for="(r, i) in results"
            :key="r.id"
            class="relative cursor-pointer"
            :style="{
              aspectRatio: String(size).includes(':') ? String(size).replace(':', '/') : '1/1',
              borderRadius: `${tok.radiusSm}px`,
              border: `1px solid ${tok.rule}`,
              overflow: 'hidden',
            }"
            @click="router.push(`/gallery/${r.id}`)"
          >
            <img
              v-if="r.imageUrl"
              :src="r.imageUrl"
              alt=""
              style="width: 100%; height: 100%; object-fit: cover; display: block;"
            />
            <PmPlaceholder v-else :ratio="String(size)" :tone="i" />
            <!-- Overlay info -->
            <div
              :style="{
                position: 'absolute',
                top: '8px',
                left: '8px',
                fontFamily: tok.font.mono,
                fontSize: '10px',
                color: '#fff',
                background: 'rgba(0,0,0,0.5)',
                padding: '2px 6px',
                borderRadius: `${tok.radiusSm}px`,
                backdropFilter: 'blur(4px)',
              }"
            >#{{ String.fromCharCode(65 + i) }} · seed {{ r.seed }}</div>
          </div>
        </template>

        <!-- Empty state -->
        <div
          v-else
          :style="{
            gridColumn: '1 / -1',
            padding: '60px 40px',
            textAlign: 'center',
            background: tok.panel,
            border: `1px dashed ${tok.rule}`,
            borderRadius: `${tok.radius}px`,
            color: tok.text2,
          }"
        >
          <div
            :style="{
              width: '48px',
              height: '48px',
              margin: '0 auto 14px',
              background: tok.panel2,
              border: `1px solid ${tok.rule}`,
              borderRadius: `${tok.radius}px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" :stroke="tok.accent" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>
              <path d="m5 5 3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>
            </svg>
          </div>
          <div :style="{ fontSize: '14px', color: tok.text, fontWeight: 500 }">准备好开始创作了吗？</div>
          <div :style="{ fontSize: '12px', color: tok.text3, marginTop: '6px' }">
            在左侧输入 prompt，按 ⌘↵ 或点击生成按钮
          </div>
        </div>
      </div>
    </PmDotsBg>

    <!-- Right: History Panel -->
    <aside
      :style="{
        background: tok.panel,
        borderLeft: `1px solid ${tok.rule}`,
        padding: '12px',
        overflow: 'auto',
      }"
    >
      <div
        class="flex justify-between"
        :style="{
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          paddingBottom: '8px',
          marginBottom: '10px',
          borderBottom: `1px solid ${tok.rule}`,
        }"
      >
        <span>历史 · History</span>
        <span>{{ gallery.length }}</span>
      </div>
      <div class="grid gap-1.5">
        <div
          v-for="item in historyItems"
          :key="item.id"
          class="flex gap-2 cursor-pointer"
          :style="{
            padding: '6px',
            borderRadius: `${tok.radiusSm}px`,
            background: results.some(r => r.id === item.id) ? tok.panel2 : 'transparent',
            border: results.some(r => r.id === item.id) ? `1px solid ${tok.rule}` : '1px solid transparent',
          }"
          @click="router.push(`/gallery/${item.id}`)"
        >
          <PmPlaceholder ratio="1:1" :tone="0" style="width: 44px; height: 44px; flex-shrink: 0;" />
          <div class="flex-1 min-w-0">
            <div
              :style="{
                fontSize: '11.5px',
                color: tok.text,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                fontWeight: 500,
              }"
            >{{ item.titleZh || item.prompt }}</div>
            <div :style="{ fontFamily: tok.font.mono, fontSize: '10px', color: tok.text3, marginTop: '2px' }">
              {{ relTime(item.ts) }} · {{ item.ratio }}
            </div>
          </div>
        </div>

        <!-- Empty history -->
        <div
          v-if="historyItems.length === 0"
          :style="{
            padding: '20px 10px',
            textAlign: 'center',
            color: tok.text3,
            fontSize: '11px',
          }"
        >暂无历史记录</div>
      </div>
    </aside>
  </div>
</template>
