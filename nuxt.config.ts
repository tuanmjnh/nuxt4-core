// nuxt.config.ts — nuxt4-core layer
// Declare modules and configure them GENERALLY for all apps that extend this layer.
export default defineNuxtConfig({
  future: { compatibilityVersion: 4 },
  compatibilityDate: '2026-03-01',

  modules: [
    ...(process.env.NODE_ENV === 'development' ? ['@nuxt/eslint'] : []),
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/device'
  ],

  imports: {
    dirs: [
      'shared/schemas',
      'shared/types',
      'shared/utils',
      'app/composables/core',
      'app/stores'
    ]
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    mongodb_uri: process.env.MONGODB_URI || 'mongodb://localhost:27017',
    mongodb_name: process.env.MONGODB_NAME || 'nuxt4-db',
    public: {
      apiBase: process.env.PUBLIC_API_BASE || '/api',
      siteUrl: process.env.PUBLIC_SITE_URL || ''
    }
  },

  i18n: {
    locales: [
      { code: 'vi', iso: 'vi-VN', name: 'Tiếng Việt', file: 'vi.json' },
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'vi',
    strategy: 'no_prefix',
    langDir: 'locales',
    detectBrowserLanguage: false
  },

  nitro: {
    imports: {
      dirs: [
        'server/models',
        'server/utils',
        'server/services',
        'shared/schemas',
        'shared/types',
        'shared/utils'
      ]
    }
  },

  image: {
    domains: ['res.cloudinary.com', 'images.unsplash.com'],
    alias: {
      cloudinary: 'https://res.cloudinary.com'
    }
  },

  typescript: {
    strict: false,
    typeCheck: false,
    includeWorkspace: true
  },

  devtools: { enabled: false },
})
