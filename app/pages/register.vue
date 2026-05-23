<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const tok = useTokens()
const router = useRouter()
const { register, loading, isLoggedIn } = useAuth()
const { public: { credits: creditsConfig } } = useRuntimeConfig()

if (isLoggedIn.value) {
  navigateTo('/')
}

const name = ref('')
const email = ref('')
const password = ref('')
const role = ref('设计师')

const roles = ['设计师', '电商运营', '插画师', '内容创作者', '其他']

const passwordStrength = computed(() => {
  const pw = password.value
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  const map = [
    { level: 1, label: '弱', color: '#f87171' },
    { level: 2, label: '一般', color: '#f0b35a' },
    { level: 3, label: '良好', color: '#7aa8ff' },
    { level: 4, label: '强', color: '#6ee7b7' },
  ]
  return map[Math.max(0, score - 1)] || map[0]
})

const errMsg = ref('')

async function submit() {
  if (!email.value.trim() || !password.value) return
  errMsg.value = ''
  try {
    await register(email.value, password.value, name.value || email.value.split('@')[0], role.value)
    if (isLoggedIn.value) {
      router.push('/')
    }
  } catch (e: any) {
    errMsg.value = e?.data?.statusMessage || '注册失败，请重试'
  }
}

const initialCredits = computed(() => creditsConfig.initial || 500)
const trialDays = computed(() => creditsConfig.trialDays || 30)
const estimateImages = computed(() => Math.floor(initialCredits.value / (creditsConfig.costT2i || 2)))

const features = [
  { title: '64 个行业预设', desc: '电商、社媒、品牌、插画' },
  { title: '秒级生成', desc: '平均 8 秒出 4 张图' },
  { title: '作品自动归档', desc: '本地优先, 同步可选' },
  { title: '支持中英文 prompt', desc: '自动翻译 + 优化' },
]
</script>

<template>
  <div class="min-h-screen flex" :style="{ background: tok.bg }">
    <!-- Left: Branding -->
    <div
      class="flex-1 flex flex-col relative overflow-hidden"
      :style="{
        padding: '48px',
        background: `linear-gradient(135deg, ${tok.panel} 0%, ${tok.panel2} 100%)`,
        borderRight: `1px solid ${tok.rule}`,
      }"
    >
      <!-- Accent glow -->
      <div
        :style="{
          position: 'absolute',
          bottom: '-120px',
          left: '-120px',
          width: '360px',
          height: '360px',
          background: `radial-gradient(circle, ${tok.accentDim} 0%, transparent 70%)`,
          pointerEvents: 'none',
        }"
      />

      <!-- Logo -->
      <div class="relative flex items-center gap-2.5">
        <div
          class="flex items-center justify-center"
          :style="{
            width: '28px',
            height: '28px',
            borderRadius: `${tok.radiusSm}px`,
            background: `linear-gradient(135deg, ${tok.accent} 0%, ${shadeColor(tok.accent, -0.3)} 100%)`,
            color: tok.accentText,
            fontSize: '15px',
            fontWeight: 700,
            fontFamily: tok.font.mono,
          }"
        >P</div>
        <span :style="{ fontWeight: 600, fontSize: '15px' }">PixelMuse</span>
      </div>

      <!-- Content -->
      <div class="relative" :style="{ marginTop: '64px' }">
        <PmAccentTag>// 加入 12,000+ 创作者</PmAccentTag>
        <h1
          :style="{
            fontSize: '40px',
            fontWeight: 600,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            margin: '14px 0 12px',
          }"
        >创建账号<br/>免费试用 {{ trialDays }} 天</h1>
        <p :style="{ fontSize: '14px', color: tok.text2, maxWidth: '380px', lineHeight: 1.6 }">
          注册即获得 <span :style="{ color: tok.accent, fontWeight: 600 }">{{ initialCredits }} 积分</span>，
          可以生成约 {{ estimateImages }} 张图。无需信用卡。
        </p>

        <!-- Features -->
        <div class="grid gap-3.5" :style="{ marginTop: '24px' }">
          <div
            v-for="feat in features"
            :key="feat.title"
            class="flex gap-3 items-start"
          >
            <div
              class="flex items-center justify-center flex-shrink-0"
              :style="{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: tok.accentDim,
                color: tok.accent,
                fontSize: '10px',
                fontWeight: 700,
                marginTop: '1px',
              }"
            >✓</div>
            <div>
              <div :style="{ fontSize: '13px', color: tok.text, fontWeight: 500 }">{{ feat.title }}</div>
              <div :style="{ fontSize: '12px', color: tok.text3, marginTop: '1px' }">{{ feat.desc }}</div>
            </div>
          </div>
        </div>

        <!-- Floating art showcase -->
        <div :style="{ marginTop: '28px', position: 'relative', height: '160px' }">
          <div
            v-for="(card, i) in [
              { rotate: '-6deg', x: '0px', y: '0px', color: 'linear-gradient(135deg, #2d6a5a 0%, #1a3a35 100%)' },
              { rotate: '3deg', x: '80px', y: '-10px', color: 'linear-gradient(135deg, #3b2a6e 0%, #1e1540 100%)' },
              { rotate: '-2deg', x: '160px', y: '5px', color: 'linear-gradient(135deg, #6e3a3a 0%, #401515 100%)' },
              { rotate: '5deg', x: '240px', y: '-15px', color: 'linear-gradient(135deg, #2a4a6e 0%, #152840 100%)' },
            ]"
            :key="i"
            :style="{
              position: 'absolute',
              left: card.x,
              top: card.y,
              width: '90px',
              height: '120px',
              borderRadius: `${tok.radius}px`,
              background: card.color,
              border: `1px solid ${tok.rule}`,
              boxShadow: tok.shadow,
              transform: `rotate(${card.rotate})`,
              overflow: 'hidden',
            }"
          >
            <div
              :style="{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at ${30 + i * 20}% ${40 + i * 10}%, rgba(110,231,183,0.15) 0%, transparent 60%)`,
              }"
            />
            <div
              :style="{
                position: 'absolute',
                bottom: '6px',
                left: '6px',
                fontFamily: tok.font.mono,
                fontSize: '8px',
                color: 'rgba(255,255,255,0.4)',
              }"
            >#{{ String.fromCharCode(65 + i) }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right: Form -->
    <div
      class="flex-1 flex flex-col justify-center overflow-auto"
      :style="{ padding: '50px 80px', maxWidth: '560px' }"
    >
      <div
        :style="{
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '12px',
        }"
      >Sign up · 注册</div>
      <h2 :style="{ fontSize: '28px', fontWeight: 600, margin: 0, letterSpacing: '-0.02em' }">
        创建你的账号
      </h2>
      <div :style="{ fontSize: '13px', color: tok.text2, marginTop: '6px', lineHeight: 1.5 }">
        已有账号？
        <NuxtLink
          to="/login"
          :style="{ color: tok.accent, cursor: 'pointer', borderBottom: `1px solid ${tok.accent}` }"
        >直接登录 →</NuxtLink>
      </div>

      <!-- Error message -->
      <div
        v-if="errMsg"
        :style="{
          marginTop: '16px',
          padding: '10px 14px',
          background: 'rgba(248,113,113,0.1)',
          border: '1px solid rgba(248,113,113,0.3)',
          borderRadius: `${tok.radiusSm}px`,
          fontSize: '12px',
          color: '#f87171',
        }"
      >{{ errMsg }}</div>

      <!-- Credits badge -->
      <div
        :style="{
          marginTop: '12px',
          padding: '8px 12px',
          background: tok.accentSoft,
          border: `1px solid ${tok.accentDim}`,
          borderRadius: `${tok.radiusSm}px`,
          fontSize: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }"
      >
        <span :style="{ color: tok.accent, fontFamily: tok.font.mono, fontWeight: 600 }">◆ {{ initialCredits }}</span>
        <span :style="{ color: tok.text2 }">积分 · 免费试用 {{ trialDays }} 天 · 无需信用卡</span>
      </div>

      <form class="grid gap-3.5" :style="{ marginTop: '16px' }" @submit.prevent="submit">
        <PmFormInput v-model="name" label="名字" placeholder="你的名字或昵称" autofocus />
        <PmFormInput v-model="email" label="邮箱" placeholder="you@studio.com" type="email" />

        <!-- Password with strength -->
        <div>
          <PmFormInput v-model="password" label="密码" type="password" placeholder="至少 8 位，包含字母 + 数字" />
          <div v-if="password" :style="{ marginTop: '8px' }">
            <div
              class="flex gap-0.5"
              :style="{ height: '4px', borderRadius: '2px', background: tok.panel2, overflow: 'hidden' }"
            >
              <div
                v-for="i in 4"
                :key="i"
                :style="{
                  flex: 1,
                  height: '100%',
                  background: i <= passwordStrength.level ? passwordStrength.color : 'transparent',
                }"
              />
            </div>
            <div :style="{ fontFamily: tok.font.mono, fontSize: '10.5px', color: tok.text3, marginTop: '4px' }">
              强度: <span :style="{ color: passwordStrength.color }">{{ passwordStrength.label }}</span>
            </div>
          </div>
        </div>

        <!-- Role selection -->
        <div>
          <PmFieldLabel>
            你的身份
            <span :style="{ color: tok.text3, fontFamily: tok.font.mono, fontSize: '10.5px', fontWeight: 400 }">帮我们为你推荐模板</span>
          </PmFieldLabel>
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="r in roles"
              :key="r"
              class="cursor-pointer"
              :style="{
                padding: '5px 12px',
                borderRadius: '999px',
                fontSize: '12px',
                border: `1px solid ${r === role ? tok.accent : tok.rule}`,
                background: r === role ? tok.accentDim : tok.panel,
                color: r === role ? tok.accent : tok.text2,
                fontWeight: r === role ? 500 : 400,
              }"
              @click="role = r"
            >{{ r }}</span>
          </div>
        </div>

        <PmButton
          variant="primary"
          size="lg"
          :disabled="loading || !email.trim() || !password"
          :style="{ justifyContent: 'center', marginTop: '8px' }"
          @click="submit"
        >
          <template v-if="loading">创建中…</template>
          <template v-else>
            创建账号 · 免费试用
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </template>
        </PmButton>
      </form>

      <div :style="{ fontSize: '11px', color: tok.text3, marginTop: '16px', lineHeight: 1.5 }">
        创建账号即表示你同意 <span :style="{ color: tok.text2, cursor: 'pointer' }">服务条款</span> 与 <span :style="{ color: tok.text2, cursor: 'pointer' }">隐私政策</span>。
        你的作品仅存储在你的浏览器中，不会上传。
      </div>
    </div>
  </div>
</template>
