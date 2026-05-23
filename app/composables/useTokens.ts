// composables/useTokens.ts — Design token system for PixelMuse Pro Studio
// Provides reactive access to all theme tokens. Works with @nuxtjs/color-mode.

export function useTokens() {
  const colorMode = useColorMode()

  // Reactive system theme detection
  const systemPrefersDark = ref(true)
  if (import.meta.client) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    systemPrefersDark.value = mq.matches
    mq.addEventListener('change', (e) => {
      systemPrefersDark.value = e.matches
    })
  }

  const isDark = computed(() => {
    if (colorMode.value === 'system') {
      return systemPrefersDark.value
    }
    return colorMode.value === 'dark'
  })

  const tokens = computed(() => {
    const dark = isDark.value

    const palette = dark
      ? {
          bg: '#0c0d10',
          bgSoft: '#101216',
          panel: '#15171b',
          panel2: '#1d2026',
          panel3: '#23262d',
          rule: '#26292f',
          ruleSoft: '#1d2026',
          text: '#e6e8ec',
          text2: '#a0a4ac',
          text3: '#6b6f78',
          shadow: '0 4px 16px rgba(0,0,0,0.4)',
          shadowLg: '0 12px 32px rgba(0,0,0,0.5)',
        }
      : {
          bg: '#f7f7f5',
          bgSoft: '#fbfbf9',
          panel: '#ffffff',
          panel2: '#f1f1ee',
          panel3: '#e6e6e2',
          rule: '#dedcd6',
          ruleSoft: '#ececea',
          text: '#1a1816',
          text2: '#56524c',
          text3: '#8a857d',
          shadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
          shadowLg: '0 8px 32px rgba(0,0,0,0.08)',
        }

    const accent = '#6ee7b7'
    const accentText = '#0c0d10'

    return {
      ...palette,
      dark,
      accent,
      accentDim: 'rgba(110, 231, 183, 0.14)',
      accentSoft: 'rgba(110, 231, 183, 0.08)',
      accentText,
      radius: 6,
      radiusSm: 4,
      radiusLg: 10,
      radiusXl: 14,
      font: {
        sans: "'Inter', 'Noto Sans SC', system-ui, sans-serif",
        mono: "'JetBrains Mono', 'IBM Plex Mono', monospace",
      },
    }
  })

  return tokens
}

// Helper: darken/lighten a hex color
export function shadeColor(hex: string, amt: number): string {
  const m = hex.replace('#', '')
  let r = parseInt(m.slice(0, 2), 16)
  let g = parseInt(m.slice(2, 4), 16)
  let b = parseInt(m.slice(4, 6), 16)
  if (amt < 0) {
    r = Math.round(r * (1 + amt))
    g = Math.round(g * (1 + amt))
    b = Math.round(b * (1 + amt))
  } else {
    r = Math.round(r + (255 - r) * amt)
    g = Math.round(g + (255 - g) * amt)
    b = Math.round(b + (255 - b) * amt)
  }
  return '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')
}

// Helper: hex to rgba
export function hexToRgba(hex: string, alpha: number): string {
  const m = hex.replace('#', '')
  const r = parseInt(m.slice(0, 2), 16)
  const g = parseInt(m.slice(2, 4), 16)
  const b = parseInt(m.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

// Helper: avatar background from seed
export function avatarBg(seed: number): string {
  const colors = ['#3b5bdb', '#7c3aed', '#db2777', '#ea580c', '#0891b2', '#16a34a']
  return colors[(seed || 0) % colors.length]
}

// Helper: relative time in Chinese
export function relTime(ts: number): string {
  const diff = (Date.now() - ts) / 1000
  if (diff < 60) return '刚刚'
  if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`
  if (diff < 86400) return `${Math.floor(diff / 3600)} 小时前`
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)} 天前`
  return new Date(ts).toLocaleDateString('zh-CN')
}
