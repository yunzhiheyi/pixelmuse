// composables/useGallery.ts — Gallery state management
// Uses useState for SSR-safe state sharing across components

export interface GalleryItem {
  id: string
  prompt: string
  enhanced?: string
  titleZh?: string
  titleEn?: string
  palette?: string[]
  mood?: string
  tags?: string[]
  ratio: string
  size: string
  quality: string
  seed: number
  type: 't2i' | 'i2i' | 'tpl'
  ts: number
  fav?: boolean
  imageUrl?: string
  mode?: string
  strength?: number
  negative?: string
  templateId?: string
}

export function useGallery() {
  const gallery = useState<GalleryItem[]>('gallery', () => [])
  const loading = useState<boolean>('gallery-loading', () => false)

  async function fetchGallery() {
    if (gallery.value.length > 0) return
    loading.value = true
    try {
      const data = await $fetch<GalleryItem[]>('/api/gallery', {
        headers: import.meta.server ? useRequestHeaders(['cookie']) : undefined,
      })
      gallery.value = data
    } catch (e) {
      // Silently fail — gallery will show empty state
    } finally {
      loading.value = false
    }
  }

  function addItems(items: GalleryItem[]) {
    gallery.value = [...items, ...gallery.value]
  }

  function removeItem(id: string) {
    gallery.value = gallery.value.filter((g) => g.id !== id)
  }

  function toggleFavorite(id: string) {
    gallery.value = gallery.value.map((g) =>
      g.id === id ? { ...g, fav: !g.fav } : g,
    )
  }

  function getItem(id: string) {
    return gallery.value.find((g) => g.id === id)
  }

  return {
    gallery,
    loading,
    fetchGallery,
    addItems,
    removeItem,
    toggleFavorite,
    getItem,
  }
}
