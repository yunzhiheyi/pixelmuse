<script setup lang="ts">
definePageMeta({ layout: 'default' })

const tok = useTokens()
const router = useRouter()
const { gallery, addItems } = useGallery()
const { credits, updateCredits } = useAuth()
const { public: { credits: creditsConfig } } = useRuntimeConfig()

const prompt = ref('保留主体, 把背景换成日落色调')
const refImg = ref<string | null>(null)
const mode = ref<string | number>('风格迁移')
const strength = ref(60)
const size = ref<string | number>('1:1')
const count = ref<string | number>(2)
const lang = ref('自动')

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
const fileInput = ref<HTMLInputElement | null>(null)
const errMsg = ref('')

const costPerImage = computed(() => creditsConfig.costI2i || 3)
const totalCost = computed(() => costPerImage.value * Number(count.value))
const canAfford = computed(() => credits.value >= totalCost.value)

function onPickFile(e: Event) {
  const target = e.target as HTMLInputElement
  const f = target.files?.[0]
  if (!f) return
  const reader = new FileReader()
  reader.onload = () => {
    refImg.value = reader.result as string
  }
  reader.readAsDataURL(f)
}

function clearRef() {
  refImg.value = null
}

async function generate() {
  if (!prompt.value.trim() || busy.value || !refImg.value) return
  errMsg.value = ''

  if (!canAfford.value) {
    errMsg.value = `积分不足，需要 ${totalCost.value} 积分，当前余额 ${credits.value}`
    return
  }

  busy.value = true
  progress.value = 0

  const interval = setInterval(() => {
    progress.value = Math.min(progress.value + 12, 90)
  }, 180)

  try {
    // Convert base64 to blob for multipart upload
    const base64Data = refImg.value.split(',')[1]
    const byteString = atob(base64Data)
    const ab = new ArrayBuffer(byteString.length)
    const ia = new Uint8Array(ab)
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i)
    }
    const blob = new Blob([ab], { type: 'image/png' })

    const formData = new FormData()
    formData.append('prompt', buildPrompt(prompt.value))
    formData.append('image', blob, 'image.png')
    formData.append('size', String(size.value) === '原比例' ? '1024x1024' : '1024x1024')
    formData.append('quality', 'auto')
    formData.append('n', String(Number(count.value)))

    const data = await $fetch<{ images: any[]; creditsUsed: number; creditsRemaining: number }>('/api/generate/image-to-image', {
      method: 'POST',
      body: formData,
    })

    clearInterval(interval)
    progress.value = 100

    // Update credits balance
    updateCredits(data.creditsRemaining)

    if (data.images && Array.isArray(data.images)) {
      results.value = data.images.map((img: any, i: number) => ({
        id: 'i2i-' + Date.now() + '-' + i,
        prompt: prompt.value,
        ratio: String(size.value),
        size: '1024x1024',
        quality: 'HD',
        mode: String(mode.value),
        strength: strength.value,
        seed: Math.floor(Math.random() * 1e6) + i,
        type: 'i2i' as const,
        ts: Date.now(),
        imageUrl: img.filePath,
      }))
      addItems(results.value)
    }
  } catch (e: any) {
    console.error('Edit generation failed:', e)
    errMsg.value = e?.data?.statusMessage || e?.message || '生成失败，请重试'
  } finally {
    clearInterval(interval)
    setTimeout(() => {
      busy.value = false
      progress.value = 0
    }, 400)
  }
}

const historyItems = computed(() => gallery.value.slice(0, 12))
</script>

<template>
  <div class="flex flex-1 min-h-0" :style="{ display: 'grid', gridTemplateColumns: '320px 1fr 280px' }">
    <!-- Left: Composer -->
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
      <div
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
      >Remix · 图生图</div>

      <!-- Reference image -->
      <PmFieldLabel>
        参考图
        <span :style="{ color: tok.text3, fontFamily: tok.font.mono, fontSize: '10.5px', fontWeight: 400 }">支持 JPG / PNG · 最大 10 MB</span>
      </PmFieldLabel>
      <input ref="fileInput" type="file" accept="image/*" style="display: none" @change="onPickFile" />

      <!-- Image preview or upload zone -->
      <div v-if="refImg" class="relative" :style="{ borderRadius: `${tok.radiusSm}px`, overflow: 'hidden', border: `1px solid ${tok.rule}` }">
        <img :src="refImg" alt="" style="width: 100%; display: block; max-height: 200px; object-fit: cover;" />
        <button
          :style="{
            position: 'absolute',
            top: '6px',
            right: '6px',
            width: '24px',
            height: '24px',
            borderRadius: `${tok.radiusSm}px`,
            background: 'rgba(0,0,0,0.6)',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
          @click="clearRef"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
      <div
        v-else
        class="cursor-pointer text-center"
        :style="{
          background: tok.bg,
          border: `1px dashed ${tok.rule}`,
          borderRadius: `${tok.radiusSm}px`,
          padding: '28px 14px',
          color: tok.text3,
        }"
        @click="fileInput?.click()"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" :stroke="tok.text2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 8px;">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/>
        </svg>
        <div :style="{ fontSize: '12.5px', color: tok.text2 }">点击上传 或 拖入参考图</div>
        <div :style="{ fontSize: '10.5px', marginTop: '4px', fontFamily: tok.font.mono }">JPG · PNG · WEBP</div>
      </div>

      <!-- Mode -->
      <PmFieldLabel style="margin-top: 14px">模式</PmFieldLabel>
      <PmSegSelect v-model="mode" :options="['风格迁移', '局部重绘', '扩图', '换背景']" />

      <!-- Strength slider -->
      <PmFieldLabel style="margin-top: 12px">
        参考强度
        <span :style="{ color: tok.text3, fontFamily: tok.font.mono, fontSize: '10.5px', fontWeight: 400 }">{{ strength }}%</span>
      </PmFieldLabel>
      <input
        v-model.number="strength"
        type="range"
        min="0"
        max="100"
        :style="{ width: '100%', accentColor: tok.accent, height: '4px' }"
      />
      <div
        class="flex justify-between"
        :style="{ fontFamily: tok.font.mono, fontSize: '10px', color: tok.text3 }"
      >
        <span>更原图</span>
        <span>更改更多</span>
      </div>

      <!-- Prompt -->
      <PmFieldLabel style="margin-top: 14px">修改 prompt</PmFieldLabel>
      <textarea
        v-model="prompt"
        placeholder="描述你想要的修改..."
        :style="{
          width: '100%',
          background: tok.bg,
          border: `1px solid ${tok.rule}`,
          borderRadius: `${tok.radiusSm}px`,
          padding: '10px',
          minHeight: '72px',
          fontSize: '12.5px',
          color: tok.text,
          fontFamily: tok.font.mono,
          outline: 'none',
          resize: 'vertical',
        }"
      />

      <!-- Size -->
      <PmFieldLabel style="margin-top: 12px">尺寸</PmFieldLabel>
      <PmSegSelect v-model="size" :options="['原比例', '1:1', '4:5', '16:9']" />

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

      <!-- Credits indicator -->
      <div
        :style="{
          marginTop: '16px',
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
        :disabled="busy || !prompt.trim() || !refImg || !canAfford"
        :style="{
          width: '100%',
          justifyContent: 'space-between',
          padding: '10px 14px',
          fontSize: '13px',
        }"
        @click="generate"
      >
        <span>{{ busy ? '生成中…' : !refImg ? '请先上传参考图' : `生成 ${count} 张 · ${totalCost} 积分` }}</span>
        <span :style="{ fontFamily: tok.font.mono, opacity: 0.7, fontSize: '11px' }">⌘↵</span>
      </PmButton>
    </aside>

    <!-- Center: Canvas -->
    <PmDotsBg :style="{ padding: '14px 18px', overflow: 'auto' }">
      <div class="flex justify-between items-center mb-3">
        <PmAccentTag v-if="busy" dot>处理中 · {{ Math.round(progress) }}%</PmAccentTag>
        <PmAccentTag v-else-if="results.length > 0">✓ {{ mode }} · 强度 {{ strength }}%</PmAccentTag>
        <span v-else :style="{ fontFamily: tok.font.mono, fontSize: '11px', color: tok.text3 }">
          {{ refImg ? '准备就绪' : '请上传参考图' }}
        </span>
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
        <div :style="{ height: '100%', width: `${progress}%`, background: tok.accent, transition: 'width 0.2s ease' }" />
      </div>

      <!-- Before / After layout -->
      <div
        v-if="refImg"
        :style="{
          display: 'grid',
          gridTemplateColumns: '1fr auto 2fr',
          gap: '14px',
          alignItems: 'start',
        }"
      >
        <!-- Before -->
        <div>
          <div
            :style="{
              fontFamily: tok.font.mono,
              fontSize: '10px',
              color: tok.text3,
              marginBottom: '6px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }"
          >Before · 原图</div>
          <div :style="{ borderRadius: `${tok.radiusSm}px`, overflow: 'hidden', border: `1px solid ${tok.rule}` }">
            <img :src="refImg" alt="" style="width: 100%; display: block;" />
          </div>
        </div>

        <!-- Arrow -->
        <div :style="{ paddingTop: '60px', color: tok.text3 }">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" :stroke="tok.text2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14M13 5l7 7-7 7"/>
          </svg>
        </div>

        <!-- After -->
        <div>
          <div
            :style="{
              fontFamily: tok.font.mono,
              fontSize: '10px',
              color: tok.accent,
              marginBottom: '6px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }"
          >After · 生成结果</div>
          <div
            :style="{
              display: 'grid',
              gridTemplateColumns: Number(count) > 1 ? 'repeat(2, 1fr)' : '1fr',
              gap: '10px',
            }"
          >
            <template v-if="busy">
              <div
                v-for="i in Number(count)"
                :key="'skel-' + i"
                class="pm-shimmer"
                :style="{
                  aspectRatio: '1/1',
                  borderRadius: `${tok.radiusSm}px`,
                  border: `1px solid ${tok.rule}`,
                  animationDelay: `${(i - 1) * 0.1}s`,
                }"
              />
            </template>
            <template v-else-if="results.length > 0">
              <div
                v-for="r in results"
                :key="r.id"
                class="cursor-pointer"
                :style="{
                  borderRadius: `${tok.radiusSm}px`,
                  overflow: 'hidden',
                  border: `1px solid ${tok.rule}`,
                }"
                @click="router.push(`/gallery/${r.id}`)"
              >
                <img v-if="r.imageUrl" :src="r.imageUrl" alt="" style="width: 100%; display: block;" />
                <PmPlaceholder v-else ratio="1:1" />
              </div>
            </template>
            <PmPlaceholder v-else :ratio="String(size) === '原比例' ? '1:1' : String(size)" />
          </div>
        </div>
      </div>
    </PmDotsBg>

    <!-- Right: History -->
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
        <div
          v-if="historyItems.length === 0"
          :style="{ padding: '20px 10px', textAlign: 'center', color: tok.text3, fontSize: '11px' }"
        >暂无历史记录</div>
      </div>
    </aside>
  </div>
</template>
