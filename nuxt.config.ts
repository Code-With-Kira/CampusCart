// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', '@nuxt/eslint'],
  runtimeConfig: {
    public: {
      apiBaseUrl: ''
    }
  },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  app: {
    head: {
      titleTemplate: '%s - CampusCart',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { name: 'description', content: 'CampusCart — a frontend-only academic campus e-commerce application.' }
      ]
    }
  }
})
