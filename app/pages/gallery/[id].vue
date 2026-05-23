<script setup lang="ts">
definePageMeta({ layout: 'default' })

const tok = useTokens()
const route = useRoute()
const router = useRouter()
const { gallery, toggleFavorite, removeItem } = useGallery()

const itemId = computed(() => route.params.id as string)
const item = computed(() => gallery.value.find(g => g.id === itemId.value))
const idx = computed(() => gallery.value.findIndex(g => g.id === itemId.value))
const prevItem = computed(() => idx.value > 0 ? gallery.value[idx.value - 1] : null)
const nextItem = computed(() => idx.value < gallery.value.length - 1 ? gallery.value[idx.value + 1] : null)

function reuse() {
  if (!item.value) return
  router.push({ path: '/create', query: { prompt: item.value.prompt } })
}

function deleteItem() {
  if (!item.value) return
  const next = nextItem.value || prevItem.value
  removeItem(item.value.id)
  if (next) router.push(`/gallery/${next.id}`)
  else router.push('/gallery')
}

// Metadata rows
const metadataRows = computed(() => {
  if (!item.value) return []
  return [
    ['尺寸', item.value.size, item.value.ratio],
    ['质量', item.value.quality],
    ['Seed', String(item.value.seed)],
    ['类型', { t2i: '文生图', i2i: '图生图', tpl: '模板' }[item.value.type] || item.value.type],
    item.value.mood ? ['情绪', item.value.mood] : null,
    ['创建于', new Date(item.value.ts).toLocaleString('zh-CN')],
  ].filter(Boolean) as [string, string, string?][]
})
</script>

<template>
  <!-- Not found -->
  <div
    v-if="!item"
    class="flex-1 flex items-center justify-center flex-col gap-3"
  >
    <div :style="{ fontSize: '14px', color: tok.text2 }">作品不存在或已被删除</div>
    <PmButton variant="primary" @click="router.push('/gallery')">返回画廊</PmButton>
  </div>

  <template v-else>
    <!-- Breadcrumb -->
    <div
      class="flex items-center"
      :style="{
        padding: '10px 20px',
        borderBottom: `1px solid ${tok.rule}`,
        background: tok.panel,
        gap: '14px',
        fontSize: '12px',
        color: tok.text2,
      }"
    >
      <span class="cursor-pointer" @click="router.push('/gallery')">← 画廊</span>
      <span :style="{ color: tok.text3 }">/</span>
      <span :style="{ color: tok.text }">{{ item.titleZh || '作品详情' }}</span>
      <span :style="{ fontFamily: tok.font.mono, fontSize: '10.5px', color: tok.text3 }">
        {{ idx + 1 }} / {{ gallery.length }}
      </span>
      <div class="ml-auto flex gap-1.5">
        <PmButton size="sm" :disabled="!prevItem" @click="prevItem && router.push(`/gallery/${prevItem.id}`)">← 上一张</PmButton>
        <PmButton size="sm" :disabled="!nextItem" @click="nextItem && router.push(`/gallery/${nextItem.id}`)">下一张 →</PmButton>
      </div>
    </div>

    <!-- Content -->
    <div class="flex-1 min-h-0" :style="{ display: 'grid', gridTemplateColumns: '1fr 360px' }">
      <!-- Image display -->
      <PmDotsBg class="flex items-center justify-center overflow-auto" :style="{ padding: '32px' }">
        <div
          :style="{
            maxWidth: '100%',
            maxHeight: '100%',
            boxShadow: tok.shadowLg,
            borderRadius: `${tok.radius}px`,
            overflow: 'hidden',
            border: `1px solid ${tok.rule}`,
          }"
        >
          <img
            v-if="item.imageUrl"
            :src="item.imageUrl"
            alt=""
            :style="{ maxHeight: '70vh', display: 'block' }"
          />
          <PmPlaceholder v-else :ratio="item.ratio" style="width: 400px; border: none; border-radius: 0;" />
        </div>
      </PmDotsBg>

      <!-- Info panel -->
      <aside
        :style="{
          background: tok.panel,
          borderLeft: `1px solid ${tok.rule}`,
          padding: '20px',
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }"
      >
        <!-- Title -->
        <div>
          <div class="flex items-center gap-1.5 mb-2">
            <PmAccentTag>{{ (item.type || 't2i').toUpperCase() }}</PmAccentTag>
            <PmAccentTag v-if="item.fav">★ 收藏</PmAccentTag>
          </div>
          <h1 :style="{ fontSize: '20px', fontWeight: 600, margin: '0 0 4px', letterSpacing: '-0.02em' }">
            {{ item.titleZh || '未命名' }}
          </h1>
          <div :style="{ fontSize: '12px', color: tok.text3, fontFamily: tok.font.mono }">
            {{ item.titleEn }} · {{ relTime(item.ts) }}
          </div>
        </div>

        <!-- Quick actions -->
        <div :style="{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }">
          <PmButton variant="primary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>
            下载
          </PmButton>
          <PmButton @click="toggleFavorite(item.id)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" :stroke="item.fav ? tok.accent : 'currentColor'" stroke-width="2">
              <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>
            </svg>
            {{ item.fav ? '已收藏' : '收藏' }}
          </PmButton>
          <PmButton @click="reuse">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>
            复用 prompt
          </PmButton>
          <PmButton variant="danger" @click="deleteItem">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            删除
          </PmButton>
        </div>

        <!-- Prompt -->
        <div>
          <PmFieldLabel>Prompt</PmFieldLabel>
          <div
            :style="{
              background: tok.bg,
              border: `1px solid ${tok.rule}`,
              borderRadius: `${tok.radiusSm}px`,
              padding: '12px',
              fontSize: '13px',
              lineHeight: 1.5,
              color: tok.text,
            }"
          >{{ item.prompt }}</div>
          <details v-if="item.enhanced && item.enhanced !== item.prompt" :style="{ marginTop: '6px' }">
            <summary :style="{ fontSize: '11px', color: tok.text3, cursor: 'pointer' }">
              查看优化后的 prompt
            </summary>
            <div
              :style="{
                marginTop: '6px',
                padding: '10px',
                background: tok.bg,
                border: `1px solid ${tok.ruleSoft}`,
                borderRadius: `${tok.radiusSm}px`,
                fontSize: '12px',
                lineHeight: 1.5,
                color: tok.text2,
                fontFamily: tok.font.mono,
              }"
            >{{ item.enhanced }}</div>
          </details>
        </div>

        <!-- Palette -->
        <div v-if="item.palette && item.palette.length > 0">
          <PmFieldLabel>
            调色板
            <span :style="{ color: tok.text3, fontFamily: tok.font.mono, fontSize: '10.5px', fontWeight: 400 }">{{ item.palette.length }} colors</span>
          </PmFieldLabel>
          <div class="flex gap-1.5">
            <div
              v-for="c in item.palette"
              :key="c"
              :title="c"
              class="relative cursor-pointer"
              :style="{
                flex: 1,
                height: '36px',
                borderRadius: `${tok.radiusSm}px`,
                background: c,
                border: `1px solid ${tok.rule}`,
              }"
            >
              <div
                :style="{
                  position: 'absolute',
                  bottom: '4px',
                  left: '4px',
                  fontFamily: tok.font.mono,
                  fontSize: '9px',
                  color: '#fff',
                  textShadow: '0 1px 2px rgba(0,0,0,0.6)',
                }"
              >{{ c.toUpperCase() }}</div>
            </div>
          </div>
        </div>

        <!-- Tags -->
        <div v-if="item.tags && item.tags.length > 0">
          <PmFieldLabel>标签</PmFieldLabel>
          <div class="flex flex-wrap gap-1.5">
            <span
              v-for="t in item.tags"
              :key="t"
              :style="{
                fontSize: '11.5px',
                color: tok.text2,
                padding: '3px 10px',
                border: `1px solid ${tok.rule}`,
                borderRadius: '999px',
                background: tok.panel2,
              }"
            >{{ t }}</span>
          </div>
        </div>

        <!-- Metadata -->
        <div>
          <PmFieldLabel>详细参数</PmFieldLabel>
          <div
            :style="{
              background: tok.bg,
              border: `1px solid ${tok.rule}`,
              borderRadius: `${tok.radiusSm}px`,
              overflow: 'hidden',
            }"
          >
            <div
              v-for="[k, v, sub] in metadataRows"
              :key="k"
              class="flex justify-between"
              :style="{
                padding: '8px 12px',
                borderBottom: `1px solid ${tok.ruleSoft}`,
                fontFamily: tok.font.mono,
                fontSize: '11.5px',
              }"
            >
              <span :style="{ color: tok.text3 }">{{ k }}</span>
              <span :style="{ color: tok.text2 }">
                {{ v }}
                <span v-if="sub" :style="{ color: tok.text3, marginLeft: '6px' }">· {{ sub }}</span>
              </span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </template>
</template>
