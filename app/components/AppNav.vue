<script setup lang="ts">
const tok = useTokens()
const { user, credits, trialDaysLeft, isTrialActive, logout } = useAuth()
const route = useRoute()
const router = useRouter()

const navItems = computed(() => [
  { id: '/', label: '首页', path: '/' },
  { id: '/templates', label: '模板', path: '/templates' },
  { id: '/create', label: '文生图', path: '/create' },
  { id: '/edit', label: '图生图', path: '/edit' },
  { id: '/gallery', label: '画廊', path: '/gallery' },
])

const currentPage = computed(() => route.path)

const showDropdown = ref(false)

function toggleDropdown() {
  showDropdown.value = !showDropdown.value
}

function closeDropdown() {
  showDropdown.value = false
}

function handleLogout() {
  logout()
  closeDropdown()
  router.push('/login')
}

// Format credits with comma separator
const formattedCredits = computed(() => {
  return credits.value.toLocaleString()
})

// Close dropdown when clicking outside
if (import.meta.client) {
  onMounted(() => {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (!target.closest('.pm-user-menu')) {
        showDropdown.value = false
      }
    })
  })
}
</script>

<template>
  <header
    class="flex items-center h-12 px-4 gap-4 sticky top-0 z-30"
    :style="{
      borderBottom: `1px solid ${tok.rule}`,
      background: tok.panel,
    }"
  >
    <!-- Logo -->
    <NuxtLink to="/" class="flex items-center gap-2 no-underline">
      <div
        class="flex items-center justify-center font-bold"
        :style="{
          width: '22px',
          height: '22px',
          borderRadius: `${tok.radiusSm}px`,
          background: `linear-gradient(135deg, ${tok.accent} 0%, ${shadeColor(tok.accent, -0.3)} 100%)`,
          color: tok.accentText,
          fontSize: '13px',
          fontFamily: tok.font.mono,
        }"
      >P</div>
      <span :style="{ fontWeight: 600, fontSize: '13.5px', color: tok.text }">PixelMuse</span>
      <span
        :style="{
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
          background: tok.panel2,
          padding: '2px 6px',
          borderRadius: `${tok.radiusSm}px`,
          border: `1px solid ${tok.rule}`,
        }"
      >v2.4</span>
    </NuxtLink>

    <!-- Nav links -->
    <nav class="flex gap-0.5 ml-2">
      <NuxtLink
        v-for="item in navItems"
        :key="item.id"
        :to="item.path"
        class="flex items-center gap-1.5 no-underline"
        :style="{
          fontSize: '12.5px',
          fontWeight: 500,
          color: currentPage === item.path || (item.path !== '/' && currentPage.startsWith(item.path)) ? tok.text : tok.text2,
          background: currentPage === item.path || (item.path !== '/' && currentPage.startsWith(item.path)) ? tok.panel2 : 'transparent',
          padding: '6px 10px',
          borderRadius: `${tok.radiusSm}px`,
        }"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>

    <!-- Right side -->
    <div class="ml-auto flex items-center gap-2">
      <!-- Trial badge -->
      <div
        v-if="user && isTrialActive"
        :style="{
          padding: '4px 8px',
          borderRadius: `${tok.radiusSm}px`,
          background: tok.accentSoft,
          border: `1px solid ${tok.accentDim}`,
          fontSize: '10px',
          fontFamily: tok.font.mono,
          color: tok.accent,
          whiteSpace: 'nowrap',
        }"
      >试用 {{ trialDaysLeft }}天</div>

      <!-- Credits -->
      <div
        v-if="user"
        class="flex items-center gap-1.5 cursor-pointer"
        :style="{
          padding: '5px 10px',
          borderRadius: `${tok.radiusSm}px`,
          background: tok.panel2,
          border: `1px solid ${tok.rule}`,
          color: tok.text2,
          fontSize: '12px',
          fontFamily: tok.font.mono,
        }"
        :title="`积分余额: ${formattedCredits}`"
      >
        <span :style="{ color: tok.accent }">◆</span>
        <span :style="{ color: credits > 50 ? tok.text2 : '#f87171' }">{{ formattedCredits }}</span>
      </div>

      <!-- User avatar / Login -->
      <template v-if="user">
        <div class="relative pm-user-menu">
          <div
            class="flex items-center justify-center cursor-pointer"
            :style="{
              width: '26px',
              height: '26px',
              borderRadius: `${tok.radiusSm}px`,
              background: avatarBg(user.name?.charCodeAt(0) || 0),
              color: '#fff',
              fontSize: '11.5px',
              fontWeight: 600,
            }"
            @click.stop="toggleDropdown"
          >
            {{ (user.name?.[0] || 'U').toUpperCase() }}
          </div>

          <!-- Dropdown menu -->
          <div
            v-if="showDropdown"
            class="absolute right-0 pm-fade-in"
            :style="{
              top: '32px',
              background: tok.panel,
              border: `1px solid ${tok.rule}`,
              borderRadius: `${tok.radius}px`,
              padding: '4px',
              minWidth: '200px',
              boxShadow: tok.shadowLg,
              zIndex: 100,
            }"
          >
            <div :style="{ padding: '8px 10px 6px', borderBottom: `1px solid ${tok.rule}`, marginBottom: '4px' }">
              <div :style="{ fontSize: '12.5px', fontWeight: 500 }">{{ user.name }}</div>
              <div :style="{ fontSize: '11px', color: tok.text3, fontFamily: tok.font.mono }">{{ user.email }}</div>
            </div>

            <!-- Credits summary in dropdown -->
            <div
              :style="{
                padding: '8px 10px',
                margin: '2px 0 4px',
                background: tok.panel2,
                borderRadius: `${tok.radiusSm}px`,
              }"
            >
              <div class="flex justify-between items-center">
                <span :style="{ fontSize: '11px', color: tok.text3 }">积分余额</span>
                <span :style="{ fontSize: '13px', fontWeight: 600, color: tok.accent, fontFamily: tok.font.mono }">◆ {{ formattedCredits }}</span>
              </div>
              <div v-if="isTrialActive" class="flex justify-between items-center" :style="{ marginTop: '4px' }">
                <span :style="{ fontSize: '11px', color: tok.text3 }">试用剩余</span>
                <span :style="{ fontSize: '11px', color: tok.text2, fontFamily: tok.font.mono }">{{ trialDaysLeft }} 天</span>
              </div>
            </div>

            <NuxtLink
              v-for="item in [
                { label: '账户设置', tab: 'account' },
                { label: '订阅 & 积分', tab: 'credits' },
                { label: 'API 密钥', tab: 'api' },
                { label: '帮助', tab: 'help' },
              ]"
              :key="item.tab"
              :to="`/settings?tab=${item.tab}`"
              class="cursor-pointer no-underline block"
              :style="{
                padding: '6px 10px',
                fontSize: '12px',
                color: tok.text2,
                borderRadius: `${tok.radiusSm}px`,
              }"
              @click="closeDropdown"
            >{{ item.label }}</NuxtLink>
            <div :style="{ borderTop: `1px solid ${tok.rule}`, marginTop: '4px', paddingTop: '4px' }">
              <div
                class="cursor-pointer"
                :style="{
                  padding: '6px 10px',
                  fontSize: '12px',
                  color: '#f87171',
                  borderRadius: `${tok.radiusSm}px`,
                }"
                @click="handleLogout"
              >退出登录</div>
            </div>
          </div>
        </div>
      </template>
      <template v-else>
        <NuxtLink
          to="/login"
          :style="{
            background: tok.accent,
            color: tok.accentText,
            border: 'none',
            padding: '6px 12px',
            borderRadius: `${tok.radiusSm}px`,
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
          }"
        >登录</NuxtLink>
      </template>
    </div>
  </header>
</template>
