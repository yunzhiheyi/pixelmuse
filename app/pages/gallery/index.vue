<script setup lang="ts">
definePageMeta({ layout: 'default' })

const tok = useTokens()
const router = useRouter()
const { gallery, toggleFavorite, removeItem } = useGallery()

const filter = ref('all')
const ratioFilter = ref<string | null>(null)
const view = ref<'grid' | 'list'>('grid')
const selected = ref(new Set<string>())

const filters = computed(() => [
  { id: 'all', label: '全部', count: gallery.value.length },
  { id: 't2i', label: '文生图', count: gallery.value.filter(g => g.type === 't2i').length },
  { id: 'i2i', label: '图生图', count: gallery.value.filter(g => g.type === 'i2i').length },
  { id: 'tpl', label: '模板', count: gallery.value.filter(g => g.type === 'tpl').length },
  { id: 'fav', label: '收藏', count: gallery.value.filter(g => g.fav).length },
])

const ratios = ['1:1', '4:5', '3:4', '16:9']

const filtered = computed(() => {
  return gallery.value.filter(g => {
    if (filter.value === 'fav' && !g.fav) return false
    if (filter.value !== 'all' && filter.value !== 'fav' && g.type !== filter.value) return false
    if (ratioFilter.value && g.ratio !== ratioFilter.value) return false
    return true
  })
})

function toggleSel(id: string) {
  const next = new Set(selected.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  selected.value = next
}

function bulkDelete() {
  selected.value.forEach(id => removeItem(id))
  selected.value = new Set()
}
</script>

<template>
  <div class="flex flex-1 min-h-0" :style="{ display: 'grid', gridTemplateColumns: '200px 1fr' }">
    <!-- Sidebar -->
    <aside
      :style="{
        background: tok.panel,
        borderRight: `1px solid ${tok.rule}`,
        padding: '12px',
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
      >筛选 · Filter</div>
      <div
        v-for="f in filters"
        :key="f.id"
        class="flex justify-between cursor-pointer"
        :style="{
          padding: '6px 10px',
          background: filter === f.id ? tok.panel2 : 'transparent',
          borderRadius: `${tok.radiusSm}px`,
          color: filter === f.id ? tok.text : tok.text2,
          fontSize: '12.5px',
          fontWeight: filter === f.id ? 500 : 400,
        }"
        @click="filter = f.id"
      >
        <span>{{ f.label }}</span>
        <span :style="{ color: tok.text3, fontFamily: tok.font.mono, fontSize: '10.5px' }">{{ f.count }}</span>
      </div>

      <div
        :style="{
          marginTop: '14px',
          padding: '4px 8px 8px',
          fontFamily: tok.font.mono,
          fontSize: '10px',
          color: tok.text3,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }"
      >尺寸</div>
      <div
        class="cursor-pointer"
        :style="{
          padding: '5px 10px',
          fontSize: '12px',
          color: ratioFilter == null ? tok.text : tok.text2,
          background: ratioFilter == null ? tok.panel2 : 'transparent',
          borderRadius: `${tok.radiusSm}px`,
        }"
        @click="ratioFilter = null"
      >全部尺寸</div>
      <div
        v-for="r in ratios"
        :key="r"
        class="cursor-pointer"
        :style="{
          padding: '5px 10px',
          fontSize: '12px',
          color: r === ratioFilter ? tok.text : tok.text2,
          background: r === ratioFilter ? tok.panel2 : 'transparent',
          borderRadius: `${tok.radiusSm}px`,
        }"
        @click="ratioFilter = r"
      >
        {{ r === '1:1' ? '正方形' : r === '4:5' || r === '3:4' ? `${r} 竖图` : `${r} 横图` }}
        <span :style="{ color: tok.text3, fontFamily: tok.font.mono, fontSize: '10px' }">{{ r }}</span>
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
          marginBottom: '14px',
        }"
      >
        <div>
          <div :style="{ fontSize: '18px', fontWeight: 600 }">画廊</div>
          <div :style="{ fontFamily: tok.font.mono, fontSize: '11px', color: tok.text3, marginTop: '2px' }">
            {{ filtered.length }} 个作品
            <template v-if="selected.size > 0"> · 已选 {{ selected.size }}</template>
          </div>
        </div>
        <div class="flex gap-1.5">
          <template v-if="selected.size > 0">
            <PmButton size="sm">批量下载 ({{ selected.size }})</PmButton>
            <PmButton size="sm" variant="danger" @click="bulkDelete">删除</PmButton>
            <PmButton size="sm" variant="ghost" @click="selected = new Set()">取消</PmButton>
          </template>
          <template v-else>
            <PmButton size="sm" :variant="view === 'grid' ? 'primary' : 'secondary'" @click="view = 'grid'">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
              网格
            </PmButton>
            <PmButton size="sm" :variant="view === 'list' ? 'primary' : 'secondary'" @click="view = 'list'">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
              列表
            </PmButton>
            <PmButton size="sm" variant="primary" @click="router.push('/create')">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
              新作品
            </PmButton>
          </template>
        </div>
      </div>

      <!-- Empty state -->
      <div
        v-if="filtered.length === 0"
        :style="{
          padding: '80px 40px',
          textAlign: 'center',
          background: tok.panel,
          border: `1px dashed ${tok.rule}`,
          borderRadius: `${tok.radius}px`,
        }"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" :stroke="tok.text3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 12px;">
          <path d="M12 2v6M12 16v6M2 12h6M16 12h6"/><path d="m5 5 3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>
        </svg>
        <div :style="{ fontSize: '14px', color: tok.text, fontWeight: 500 }">暂无作品</div>
        <div :style="{ fontSize: '12px', color: tok.text3, marginTop: '6px' }">开始你的第一次创作</div>
        <PmButton variant="primary" size="md" style="margin-top: 16px;" @click="router.push('/create')">开始创作</PmButton>
      </div>

      <!-- Grid view -->
      <div v-else-if="view === 'grid'" :style="{ columnCount: 4, columnGap: '10px' }">
        <div
          v-for="item in filtered"
          :key="item.id"
          :style="{ breakInside: 'avoid', marginBottom: '10px', position: 'relative' }"
        >
          <div
            class="cursor-pointer"
            :style="{
              borderRadius: `${tok.radiusSm}px`,
              overflow: 'hidden',
              border: `1px solid ${tok.rule}`,
              aspectRatio: item.ratio.includes(':') ? item.ratio.replace(':', '/') : '1/1',
            }"
            @click="router.push(`/gallery/${item.id}`)"
          >
            <img
              v-if="item.imageUrl"
              :src="item.imageUrl"
              alt=""
              style="width: 100%; height: 100%; object-fit: cover; display: block;"
            />
            <PmPlaceholder v-else :ratio="item.ratio" :tone="0" style="border: none; border-radius: 0;" />
          </div>
          <!-- Select checkbox -->
          <div
            class="cursor-pointer"
            :style="{
              position: 'absolute',
              top: '6px',
              left: '6px',
              width: '18px',
              height: '18px',
              borderRadius: `${tok.radiusSm}px`,
              background: selected.has(item.id) ? tok.accent : 'rgba(0,0,0,0.4)',
              border: '1.5px solid rgba(255,255,255,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: selected.has(item.id) ? tok.accentText : 'transparent',
              fontSize: '11px',
              fontWeight: 700,
            }"
            @click.stop="toggleSel(item.id)"
          >✓</div>
          <!-- Fav button -->
          <div
            class="cursor-pointer"
            :style="{
              position: 'absolute',
              top: '6px',
              right: '6px',
              width: '22px',
              height: '22px',
              borderRadius: `${tok.radiusSm}px`,
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }"
            @click.stop="toggleFavorite(item.id)"
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" :stroke="item.fav ? tok.accent : '#fff'" stroke-width="2">
              <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>
            </svg>
          </div>
          <!-- Title -->
          <div class="mt-1.5">
            <div
              :style="{
                fontSize: '11.5px',
                color: tok.text,
                fontWeight: 500,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }"
            >{{ item.titleZh || item.prompt }}</div>
            <div :style="{ fontFamily: tok.font.mono, fontSize: '9.5px', color: tok.text3, marginTop: '1px' }">
              {{ item.ratio }} · {{ relTime(item.ts) }}
            </div>
          </div>
        </div>
      </div>

      <!-- List view -->
      <div v-else class="grid gap-1.5">
        <div
          v-for="item in filtered"
          :key="item.id"
          class="flex items-center gap-3 cursor-pointer"
          :style="{
            padding: '8px',
            background: tok.panel,
            border: `1px solid ${tok.rule}`,
            borderRadius: `${tok.radius}px`,
          }"
          @click="router.push(`/gallery/${item.id}`)"
        >
          <PmPlaceholder ratio="1:1" style="width: 48px; height: 48px; flex-shrink: 0;" />
          <div class="flex-1">
            <div :style="{ fontSize: '13px', fontWeight: 500 }">{{ item.titleZh || item.prompt }}</div>
            <div :style="{ fontFamily: tok.font.mono, fontSize: '10.5px', color: tok.text3 }">
              {{ item.type.toUpperCase() }} · {{ item.ratio }} · seed {{ item.seed }} · {{ relTime(item.ts) }}
            </div>
          </div>
          <div class="flex gap-1.5">
            <button
              :style="{
                width: '28px',
                height: '28px',
                borderRadius: `${tok.radiusSm}px`,
                background: 'transparent',
                border: `1px solid ${tok.rule}`,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }"
              @click.stop="toggleFavorite(item.id)"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" :stroke="item.fav ? tok.accent : tok.text2" stroke-width="2">
                <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
