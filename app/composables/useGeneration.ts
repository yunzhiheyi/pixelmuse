interface GeneratedImage {
  id: number
  type: string
  prompt: string
  size: string
  quality: string
  filePath: string
  sourceImagePath: string | null
  createdAt: string
}

export function useGeneration() {
  const generating = ref(false)
  const results = ref<GeneratedImage[]>([])
  const error = ref('')

  async function textToImage(params: {
    prompt: string
    size: string
    quality: string
    n: number
  }) {
    generating.value = true
    error.value = ''
    results.value = []
    try {
      results.value = await $fetch<GeneratedImage[]>('/api/generate/text-to-image', {
        method: 'POST',
        body: params,
      })
    } catch (e: any) {
      error.value = e.data?.message || e.statusMessage || '生成失败'
    } finally {
      generating.value = false
    }
  }

  async function imageToImage(formData: FormData) {
    generating.value = true
    error.value = ''
    results.value = []
    try {
      results.value = await $fetch<GeneratedImage[]>('/api/generate/image-to-image', {
        method: 'POST',
        body: formData,
      })
    } catch (e: any) {
      error.value = e.data?.message || e.statusMessage || '生成失败'
    } finally {
      generating.value = false
    }
  }

  return { generating, results, error, textToImage, imageToImage }
}
