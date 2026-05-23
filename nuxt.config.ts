import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-05-01',
  future: { compatibilityVersion: 4 },
  modules: ['@nuxtjs/color-mode'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@300;400;500;600;700;800&display=swap',
        },
      ],
      title: 'PixelMuse · Pro Studio',
      meta: [
        { name: 'description', content: 'AI-powered image generation studio' },
      ],
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'dark',
  },

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    openaiApiKey: '',
    jwtSecret: 'pixelmuse-secret-change-me',
    proxyUrl: '',
    public: {
      credits: {
        initial: 500,       // 注册赠送积分
        trialDays: 30,       // 免费试用天数
        costT2i: 2,          // 文生图每张消耗积分
        costI2i: 3,          // 图生图每张消耗积分
      },
    },
  },

  nitro: {
    experimental: {
      asyncContext: true,
    },
  },
})
