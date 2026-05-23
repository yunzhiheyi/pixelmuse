<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const tok = useTokens()
const router = useRouter()
const { login, loading, isLoggedIn } = useAuth()

if (isLoggedIn.value) {
  navigateTo('/')
}

const email = ref('')
const password = ref('')
const remember = ref(true)
const errMsg = ref('')

async function submit() {
  if (!email.value.trim()) return
  errMsg.value = ''
  try {
    await login(email.value, password.value)
    if (isLoggedIn.value) {
      router.push('/')
    }
  } catch (e: any) {
    errMsg.value = e?.data?.statusMessage || '登录失败'
  }
}

// Floating showcase cards
const showcaseCards = [
  { w: 140, h: 180, x: 40, y: 80, rotate: -8, gradient: 'linear-gradient(145deg, #1a3a35 0%, #0d2420 50%, #2d6a5a 100%)' },
  { w: 130, h: 170, x: 200, y: 50, rotate: 5, gradient: 'linear-gradient(145deg, #2a1a4a 0%, #1a0d30 50%, #5a3d8e 100%)' },
  { w: 120, h: 160, x: 120, y: 240, rotate: -3, gradient: 'linear-gradient(145deg, #4a2a1a 0%, #301a0d 50%, #8e5a3d 100%)' },
  { w: 110, h: 140, x: 280, y: 200, rotate: 7, gradient: 'linear-gradient(145deg, #1a2a4a 0%, #0d1a30 50%, #3d5a8e 100%)' },
  { w: 100, h: 130, x: 340, y: 100, rotate: -5, gradient: 'linear-gradient(145deg, #4a1a3a 0%, #300d20 50%, #8e3d6a 100%)' },
]
</script>

<template>
  <div class="min-h-screen flex" :style="{ background: tok.bg }">
    <!-- Left: Branding + Artwork -->
    <div
      class="flex-1 flex flex-col relative overflow-hidden"
      :style="{
        padding: '48px',
        background: `linear-gradient(135deg, ${tok.panel} 0%, ${tok.panel2} 100%)`,
        borderRight: `1px solid ${tok.rule}`,
      }"
    >
      <!-- Accent glow top -->
      <div
        :style="{
          position: 'absolute',
          top: '-120px',
          right: '-120px',
          width: '360px',
          height: '360px',
          background: `radial-gradient(circle, ${tok.accentDim} 0%, transparent 70%)`,
          pointerEvents: 'none',
        }"
      />

      <!-- Second glow bottom -->
      <div
        :style="{
          position: 'absolute',
          bottom: '-80px',
          left: '20%',
          width: '280px',
          height: '280px',
          background: 'radial-gradient(circle, rgba(122,168,255,0.06) 0%, transparent 70%)',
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
        <span
          :style="{
            fontFamily: tok.font.mono,
            fontSize: '10px',
            color: tok.text3,
            background: tok.panel,
            padding: '2px 6px',
            borderRadius: `${tok.radiusSm}px`,
            border: `1px solid ${tok.rule}`,
          }"
        >v2.4</span>
      </div>

      <!-- Floating gallery showcase -->
      <div class="relative flex-1" :style="{ marginTop: '32px' }">
        <div
          v-for="(card, i) in showcaseCards"
          :key="i"
          class="pm-fade-in"
          :style="{
            position: 'absolute',
            left: `${card.x}px`,
            top: `${card.y}px`,
            width: `${card.w}px`,
            height: `${card.h}px`,
            borderRadius: `${tok.radiusLg}px`,
            background: card.gradient,
            border: `1px solid ${tok.rule}`,
            boxShadow: tok.shadowLg,
            transform: `rotate(${card.rotate}deg)`,
            overflow: 'hidden',
            animationDelay: `${i * 0.1}s`,
          }"
        >
          <!-- Shimmer overlay -->
          <div
            :style="{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at ${20 + i * 15}% ${30 + i * 12}%, rgba(110,231,183,0.12) 0%, transparent 55%)`,
            }"
          />
          <div
            :style="{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at ${70 - i * 10}% ${60 + i * 8}%, rgba(122,168,255,0.08) 0%, transparent 50%)`,
            }"
          />
          <!-- Label -->
          <div
            :style="{
              position: 'absolute',
              bottom: '8px',
              left: '8px',
              fontFamily: tok.font.mono,
              fontSize: '9px',
              color: 'rgba(255,255,255,0.3)',
            }"
          >seed {{ 4200 + i * 137 }}</div>
          <!-- Ratio badge -->
          <div
            :style="{
              position: 'absolute',
              top: '8px',
              right: '8px',
              fontFamily: tok.font.mono,
              fontSize: '8px',
              color: 'rgba(255,255,255,0.25)',
              padding: '2px 5px',
              background: 'rgba(0,0,0,0.3)',
              borderRadius: '4px',
            }"
          >{{ ['1:1', '4:5', '3:4', '16:9', '1:1'][i] }}</div>
        </div>
      </div>

      <!-- Welcome text -->
      <div class="relative">
        <PmAccentTag>// 欢迎回到工作台</PmAccentTag>
        <h1
          :style="{
            fontSize: '44px',
            fontWeight: 600,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            margin: '14px 0 12px',
          }"
        >从一句话<br/>开始创作。</h1>
        <p :style="{ fontSize: '14px', color: tok.text2, maxWidth: '380px', lineHeight: 1.6 }">
          AI 驱动的专业图像创作平台，从文字描述到完美画面，只需一步。
        </p>
      </div>

      <!-- Footer -->
      <div
        class="flex justify-between"
        :style="{
          marginTop: '24px',
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
        }"
      >
        <span>&copy; 2026 PixelMuse</span>
        <span>Made with care · Shanghai</span>
      </div>
    </div>

    <!-- Right: Form -->
    <div
      class="flex-1 flex flex-col justify-center"
      :style="{ padding: '60px 80px', maxWidth: '560px' }"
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
      >Sign in · 登录</div>
      <h2 :style="{ fontSize: '28px', fontWeight: 600, margin: 0, letterSpacing: '-0.02em' }">
        登录到 PixelMuse
      </h2>
      <div :style="{ fontSize: '13px', color: tok.text2, marginTop: '6px', lineHeight: 1.5 }">
        没有账号？
        <NuxtLink
          to="/register"
          :style="{ color: tok.accent, cursor: 'pointer', borderBottom: `1px solid ${tok.accent}` }"
        >创建一个 →</NuxtLink>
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

      <form class="grid gap-3.5" :style="{ marginTop: errMsg ? '12px' : '28px' }" @submit.prevent="submit">
        <PmFormInput v-model="email" label="邮箱" placeholder="you@studio.com" autofocus />
        <PmFormInput v-model="password" label="密码" type="password" hint="忘记密码？" />

        <!-- Remember me -->
        <label class="flex items-center gap-2 cursor-pointer" :style="{ fontSize: '12px', color: tok.text2, marginTop: '4px' }">
          <span
            class="flex items-center justify-center"
            :style="{
              width: '14px',
              height: '14px',
              borderRadius: '3px',
              border: `1px solid ${tok.rule}`,
              background: remember ? tok.accent : tok.bg,
              color: tok.accentText,
              fontSize: '9px',
              fontWeight: 700,
            }"
            @click.prevent="remember = !remember"
          >{{ remember ? '✓' : '' }}</span>
          <span @click.prevent="remember = !remember">保持登录状态</span>
        </label>

        <PmButton
          variant="primary"
          size="lg"
          :disabled="loading || !email.trim()"
          :style="{ justifyContent: 'center', marginTop: '4px' }"
          @click="submit"
        >
          <template v-if="loading">登录中…</template>
          <template v-else>
            登录
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </template>
        </PmButton>
      </form>

      <!-- Divider -->
      <div
        class="flex items-center gap-2.5"
        :style="{
          margin: '20px 0 14px',
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
        }"
      >
        <div class="flex-1" :style="{ height: '1px', background: tok.rule }" />
        或使用第三方登录
        <div class="flex-1" :style="{ height: '1px', background: tok.rule }" />
      </div>

      <!-- Social login buttons -->
      <div :style="{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6px' }">
        <button
          v-for="provider in ['Google', 'GitHub', 'Apple', '微信']"
          :key="provider"
          type="button"
          class="flex items-center gap-2.5 cursor-pointer"
          :style="{
            background: tok.panel,
            border: `1px solid ${tok.rule}`,
            color: tok.text,
            padding: '9px 12px',
            borderRadius: `${tok.radiusSm}px`,
            fontSize: '12px',
            fontWeight: 500,
          }"
          @click="submit"
        >
          <span :style="{ width: '14px', height: '14px', borderRadius: '2px', background: tok.panel2 }" />
          使用 {{ provider }} 继续
        </button>
      </div>

      <div :style="{ fontSize: '11px', color: tok.text3, marginTop: '22px', lineHeight: 1.5 }">
        继续即表示你同意我们的 <span :style="{ color: tok.text2, cursor: 'pointer' }">服务条款</span> 与 <span :style="{ color: tok.text2, cursor: 'pointer' }">隐私政策</span>。
      </div>
    </div>
  </div>
</template>
