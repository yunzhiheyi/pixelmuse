<script setup lang="ts">
definePageMeta({ layout: 'default' })

const tok = useTokens()
const { user, credits, trialDaysLeft, isTrialActive } = useAuth()
const { public: { credits: creditsConfig } } = useRuntimeConfig()
const route = useRoute()

const tab = ref((route.query.tab as string) || 'account')

// Watch for query param changes (e.g. from AppNav dropdown)
watch(() => route.query.tab, (newTab) => {
  if (newTab && typeof newTab === 'string') {
    tab.value = newTab
  }
})

const tabs = [
  { id: 'account', label: '账户设置', icon: '◐' },
  { id: 'credits', label: '订阅 & 积分', icon: '◆' },
  { id: 'api', label: 'API 密钥', icon: '⚷' },
  { id: 'help', label: '帮助', icon: '?' },
]

// Account settings
const displayName = ref(user.value?.name || '')
const displayEmail = ref(user.value?.email || '')
const currentPassword = ref('')
const newPassword = ref('')

// API keys
const apiKeys = ref([
  { id: 'key-1', name: '默认密钥', key: 'pm-sk-****...3f2a', created: '2026-05-20', lastUsed: '2026-05-23' },
])
const showCreateKey = ref(false)
const newKeyName = ref('')

// Credits history (mock data for display)
const creditHistory = computed(() => [
  { date: '今天', action: '注册赠送', amount: creditsConfig.initial || 500, type: 'add' as const },
])

const estimateImages = computed(() => Math.floor(credits.value / (creditsConfig.costT2i || 2)))

// Plans
const plans = [
  { name: 'Free', price: '¥0', credits: `${creditsConfig.initial || 500} 积分`, features: ['500 积分', '基础质量', '水印', '社区支持'], current: true },
  { name: 'Pro', price: '¥49/月', credits: '5,000 积分/月', features: ['5,000 积分/月', 'HD 质量', '无水印', '优先队列', '邮件支持'], current: false },
  { name: 'Enterprise', price: '联系我们', credits: '无限', features: ['无限积分', '4K 导出', 'API 访问', '私有部署', '专属客服'], current: false },
]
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
      }"
    >
      <div
        :style="{
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '4px 10px 10px',
        }"
      >设置 · Settings</div>

      <div
        v-for="t in tabs"
        :key="t.id"
        class="flex items-center gap-2.5 cursor-pointer"
        :style="{
          padding: '8px 10px',
          borderRadius: `${tok.radiusSm}px`,
          background: tab === t.id ? tok.panel2 : 'transparent',
          color: tab === t.id ? tok.text : tok.text2,
          fontSize: '12.5px',
          fontWeight: tab === t.id ? 500 : 400,
        }"
        @click="tab = t.id"
      >
        <span :style="{ fontFamily: tok.font.mono, fontSize: '12px', width: '16px', textAlign: 'center', color: tab === t.id ? tok.accent : tok.text3 }">{{ t.icon }}</span>
        {{ t.label }}
      </div>
    </aside>

    <!-- Main -->
    <main :style="{ padding: '24px 32px', overflow: 'auto', maxWidth: '720px' }">

      <!-- ======= 账户设置 ======= -->
      <template v-if="tab === 'account'">
        <h2 :style="{ fontSize: '20px', fontWeight: 600, margin: '0 0 4px' }">账户设置</h2>
        <p :style="{ fontSize: '13px', color: tok.text2, marginBottom: '24px' }">管理你的个人信息和安全设置</p>

        <!-- Profile section -->
        <div :style="{ padding: '20px', background: tok.panel, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px`, marginBottom: '16px' }">
          <div :style="{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }">个人信息</div>
          <div class="grid gap-3" :style="{ maxWidth: '400px' }">
            <div>
              <PmFieldLabel>头像</PmFieldLabel>
              <div class="flex items-center gap-3">
                <div
                  :style="{
                    width: '48px', height: '48px', borderRadius: `${tok.radius}px`,
                    background: avatarBg(user?.name?.charCodeAt(0) || 0),
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '18px', fontWeight: 600,
                  }"
                >{{ (user?.name?.[0] || 'U').toUpperCase() }}</div>
                <PmButton size="sm">更换头像</PmButton>
              </div>
            </div>
            <PmFormInput v-model="displayName" label="名称" />
            <PmFormInput v-model="displayEmail" label="邮箱" type="email" />
            <div>
              <PmFieldLabel>身份</PmFieldLabel>
              <div :style="{ padding: '8px 12px', background: tok.bg, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radiusSm}px`, fontSize: '13px', color: tok.text2 }">
                {{ user?.role || '设计师' }}
              </div>
            </div>
            <PmButton variant="primary" size="md" :style="{ width: 'fit-content' }">保存修改</PmButton>
          </div>
        </div>

        <!-- Security section -->
        <div :style="{ padding: '20px', background: tok.panel, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px` }">
          <div :style="{ fontSize: '14px', fontWeight: 500, marginBottom: '16px' }">安全设置</div>
          <div class="grid gap-3" :style="{ maxWidth: '400px' }">
            <PmFormInput v-model="currentPassword" label="当前密码" type="password" />
            <PmFormInput v-model="newPassword" label="新密码" type="password" placeholder="至少 8 位" />
            <PmButton variant="secondary" size="md" :style="{ width: 'fit-content' }">修改密码</PmButton>
          </div>
        </div>

        <!-- Danger zone -->
        <div :style="{ marginTop: '16px', padding: '20px', background: tok.panel, border: '1px solid rgba(248,113,113,0.3)', borderRadius: `${tok.radius}px` }">
          <div :style="{ fontSize: '14px', fontWeight: 500, color: '#f87171', marginBottom: '8px' }">危险区域</div>
          <div :style="{ fontSize: '12px', color: tok.text3, marginBottom: '12px' }">删除账号后无法恢复，所有作品和积分将永久删除。</div>
          <PmButton variant="danger" size="sm">删除账号</PmButton>
        </div>
      </template>

      <!-- ======= 订阅 & 积分 ======= -->
      <template v-if="tab === 'credits'">
        <h2 :style="{ fontSize: '20px', fontWeight: 600, margin: '0 0 4px' }">订阅 & 积分</h2>
        <p :style="{ fontSize: '13px', color: tok.text2, marginBottom: '24px' }">管理你的订阅计划和积分使用</p>

        <!-- Current balance -->
        <div :style="{ padding: '20px', background: tok.panel, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px`, marginBottom: '16px' }">
          <div class="flex justify-between items-start">
            <div>
              <div :style="{ fontSize: '12px', color: tok.text3, fontFamily: tok.font.mono, textTransform: 'uppercase', letterSpacing: '0.05em' }">当前余额</div>
              <div class="flex items-baseline gap-2" :style="{ marginTop: '8px' }">
                <span :style="{ fontSize: '36px', fontWeight: 600, color: tok.accent, fontFamily: tok.font.mono }">{{ credits.toLocaleString() }}</span>
                <span :style="{ fontSize: '14px', color: tok.text3 }">积分</span>
              </div>
              <div :style="{ fontSize: '12px', color: tok.text3, marginTop: '6px', fontFamily: tok.font.mono }">
                约可生成 {{ estimateImages }} 张图（文生图 {{ creditsConfig.costT2i }} 积分/张，图生图 {{ creditsConfig.costI2i }} 积分/张）
              </div>
            </div>
            <div v-if="isTrialActive" :style="{ padding: '6px 12px', background: tok.accentSoft, border: `1px solid ${tok.accentDim}`, borderRadius: `${tok.radiusSm}px`, fontSize: '12px', color: tok.accent, fontFamily: tok.font.mono }">
              试用 {{ trialDaysLeft }} 天
            </div>
          </div>
          <!-- Progress bar -->
          <div :style="{ height: '4px', background: tok.bg, borderRadius: '2px', overflow: 'hidden', marginTop: '16px' }">
            <div :style="{ height: '100%', width: `${Math.min(100, (credits / (creditsConfig.initial || 500)) * 100)}%`, background: credits > 50 ? tok.accent : '#f87171' }" />
          </div>
        </div>

        <!-- Plans -->
        <div :style="{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }">选择计划</div>
        <div :style="{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }">
          <div
            v-for="plan in plans"
            :key="plan.name"
            :style="{
              padding: '16px',
              background: tok.panel,
              border: `1px solid ${plan.current ? tok.accent : tok.rule}`,
              borderRadius: `${tok.radius}px`,
              position: 'relative',
            }"
          >
            <div v-if="plan.current" :style="{ position: 'absolute', top: '-1px', right: '12px', padding: '2px 8px', background: tok.accent, color: tok.accentText, fontSize: '10px', fontWeight: 600, borderRadius: '0 0 4px 4px', fontFamily: tok.font.mono }">当前</div>
            <div :style="{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }">{{ plan.name }}</div>
            <div :style="{ fontSize: '20px', fontWeight: 600, color: tok.accent, fontFamily: tok.font.mono }">{{ plan.price }}</div>
            <div :style="{ fontSize: '11px', color: tok.text3, marginTop: '2px', fontFamily: tok.font.mono }">{{ plan.credits }}</div>
            <div :style="{ marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${tok.ruleSoft}` }">
              <div
                v-for="f in plan.features"
                :key="f"
                :style="{ fontSize: '11.5px', color: tok.text2, padding: '3px 0', display: 'flex', alignItems: 'center', gap: '6px' }"
              >
                <span :style="{ color: tok.accent, fontSize: '10px' }">✓</span>
                {{ f }}
              </div>
            </div>
            <PmButton
              :variant="plan.current ? 'secondary' : 'primary'"
              size="sm"
              :style="{ width: '100%', justifyContent: 'center', marginTop: '12px' }"
            >{{ plan.current ? '当前计划' : '升级' }}</PmButton>
          </div>
        </div>

        <!-- Credit history -->
        <div :style="{ fontSize: '14px', fontWeight: 500, marginBottom: '12px' }">积分记录</div>
        <div :style="{ background: tok.panel, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px`, overflow: 'hidden' }">
          <div
            v-for="(h, i) in creditHistory"
            :key="i"
            class="flex justify-between items-center"
            :style="{ padding: '10px 14px', borderBottom: `1px solid ${tok.ruleSoft}`, fontFamily: tok.font.mono, fontSize: '12px' }"
          >
            <span :style="{ color: tok.text3 }">{{ h.date }}</span>
            <span :style="{ color: tok.text2 }">{{ h.action }}</span>
            <span :style="{ color: h.type === 'add' ? tok.accent : '#f87171', fontWeight: 500 }">{{ h.type === 'add' ? '+' : '-' }}{{ h.amount }}</span>
          </div>
        </div>
      </template>

      <!-- ======= API 密钥 ======= -->
      <template v-if="tab === 'api'">
        <h2 :style="{ fontSize: '20px', fontWeight: 600, margin: '0 0 4px' }">API 密钥</h2>
        <p :style="{ fontSize: '13px', color: tok.text2, marginBottom: '24px' }">管理你的 API 密钥，用于外部集成和自动化</p>

        <!-- Warning -->
        <div :style="{ padding: '12px 14px', background: 'rgba(240,179,90,0.08)', border: '1px solid rgba(240,179,90,0.2)', borderRadius: `${tok.radiusSm}px`, marginBottom: '16px', fontSize: '12px', color: '#f0b35a' }">
          请妥善保管你的 API 密钥，不要在客户端代码或公共仓库中暴露。
        </div>

        <!-- Keys list -->
        <div :style="{ background: tok.panel, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px`, overflow: 'hidden', marginBottom: '12px' }">
          <div
            class="flex justify-between items-center"
            :style="{ padding: '10px 14px', borderBottom: `1px solid ${tok.rule}`, fontFamily: tok.font.mono, fontSize: '10px', color: tok.text3, letterSpacing: '0.05em', textTransform: 'uppercase' }"
          >
            <span>名称</span>
            <span>密钥</span>
            <span>创建时间</span>
            <span>操作</span>
          </div>
          <div
            v-for="key in apiKeys"
            :key="key.id"
            class="flex justify-between items-center"
            :style="{ padding: '10px 14px', borderBottom: `1px solid ${tok.ruleSoft}`, fontSize: '12px' }"
          >
            <span :style="{ fontWeight: 500 }">{{ key.name }}</span>
            <span :style="{ fontFamily: tok.font.mono, color: tok.text3, fontSize: '11px' }">{{ key.key }}</span>
            <span :style="{ fontFamily: tok.font.mono, color: tok.text3, fontSize: '11px' }">{{ key.created }}</span>
            <PmButton variant="danger" size="sm">删除</PmButton>
          </div>
        </div>

        <PmButton variant="primary" size="md" @click="showCreateKey = !showCreateKey">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
          创建新密钥
        </PmButton>

        <!-- Create key form -->
        <div
          v-if="showCreateKey"
          :style="{ marginTop: '12px', padding: '16px', background: tok.panel, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px` }"
        >
          <PmFormInput v-model="newKeyName" label="密钥名称" placeholder="例如：生产环境" />
          <PmButton variant="primary" size="md" :style="{ marginTop: '12px' }">生成密钥</PmButton>
        </div>

        <!-- API docs link -->
        <div :style="{ marginTop: '20px', padding: '16px', background: tok.panel2, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px` }">
          <div :style="{ fontSize: '13px', fontWeight: 500, marginBottom: '6px' }">API 文档</div>
          <div :style="{ fontSize: '12px', color: tok.text3, lineHeight: 1.6 }">
            查看完整的 API 文档，了解如何在你的应用中集成 PixelMuse 的图像生成能力。
          </div>
          <div :style="{ fontFamily: tok.font.mono, fontSize: '11px', color: tok.text3, background: tok.bg, padding: '8px 10px', borderRadius: `${tok.radiusSm}px`, marginTop: '10px', border: `1px solid ${tok.rule}` }">
            POST https://api.pixelmuse.com/v1/generate
          </div>
        </div>
      </template>

      <!-- ======= 帮助 ======= -->
      <template v-if="tab === 'help'">
        <h2 :style="{ fontSize: '20px', fontWeight: 600, margin: '0 0 4px' }">帮助中心</h2>
        <p :style="{ fontSize: '13px', color: tok.text2, marginBottom: '24px' }">常见问题和使用指南</p>

        <!-- FAQ -->
        <div class="grid gap-3">
          <div
            v-for="faq in [
              { q: '积分怎么计算？', a: `文生图每张消耗 ${creditsConfig.costT2i} 积分，图生图每张消耗 ${creditsConfig.costI2i} 积分。HD 质量和更大尺寸不影响积分消耗。` },
              { q: '免费试用包含什么？', a: `注册即获 ${creditsConfig.initial} 积分（约可生成 ${Math.floor((creditsConfig.initial || 500) / (creditsConfig.costT2i || 2))} 张图），${creditsConfig.trialDays} 天内有效。试用期间可使用所有功能。` },
              { q: '支持哪些图片尺寸？', a: '支持 1:1 (1024×1024)、4:5 (1024×1280)、3:4 (1024×1365)、16:9 (1536×1024) 四种尺寸。' },
              { q: '生成的图片版权归谁？', a: '根据 OpenAI 的使用政策，你通过 API 生成的图片归你所有，可用于商业用途。' },
              { q: '如何获得更好的生成效果？', a: '使用详细的描述性 prompt，指定风格、光照、构图等细节。可以使用模板作为起点，也可以选择输出语言来控制图中文字的语言。' },
              { q: '中文和英文 prompt 有区别吗？', a: 'GPT Image 模型对英文理解更好，建议复杂场景使用英文 prompt。简单描述使用中文也能获得不错的结果。' },
            ]"
            :key="faq.q"
            :style="{ padding: '16px', background: tok.panel, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px` }"
          >
            <div :style="{ fontSize: '13px', fontWeight: 500, marginBottom: '8px', display: 'flex', gap: '8px', alignItems: 'center' }">
              <span :style="{ color: tok.accent, fontFamily: tok.font.mono, fontSize: '12px' }">Q</span>
              {{ faq.q }}
            </div>
            <div :style="{ fontSize: '12px', color: tok.text2, lineHeight: 1.7, paddingLeft: '24px' }">{{ faq.a }}</div>
          </div>
        </div>

        <!-- Contact -->
        <div :style="{ marginTop: '20px', padding: '16px', background: tok.panel2, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px` }">
          <div :style="{ fontSize: '13px', fontWeight: 500, marginBottom: '6px' }">需要更多帮助？</div>
          <div :style="{ fontSize: '12px', color: tok.text3, lineHeight: 1.6 }">
            发送邮件至 support@pixelmuse.com，我们会在 24 小时内回复。
          </div>
        </div>

        <!-- Keyboard shortcuts -->
        <div :style="{ marginTop: '16px', fontSize: '14px', fontWeight: 500, marginBottom: '10px' }">快捷键</div>
        <div :style="{ background: tok.panel, border: `1px solid ${tok.rule}`, borderRadius: `${tok.radius}px`, overflow: 'hidden' }">
          <div
            v-for="[key, desc] in [['⌘ + ↵', '生成图片'], ['⌘ + K', '搜索'], ['⌘ + S', '保存当前作品'], ['⌘ + D', '下载选中图片']]"
            :key="key"
            class="flex justify-between"
            :style="{ padding: '8px 14px', borderBottom: `1px solid ${tok.ruleSoft}`, fontSize: '12px' }"
          >
            <span :style="{ color: tok.text2 }">{{ desc }}</span>
            <span :style="{ fontFamily: tok.font.mono, fontSize: '11px', color: tok.text3, padding: '2px 8px', background: tok.bg, borderRadius: `${tok.radiusSm}px`, border: `1px solid ${tok.rule}` }">{{ key }}</span>
          </div>
        </div>
      </template>

    </main>
  </div>
</template>
