import { siteConfig } from './site.config'

export default defineNuxtConfig({
  compatibilityDate: '2025-03-01',
  devtools: { enabled: false },
  nitro: {
    preset: process.env.NITRO_PRESET || 'deno-server',
    noExternals: true,
    prerender: {
      routes: ['/'],
    },
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: siteConfig.metaTitle,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: siteConfig.metaDescription,
        },
        { name: 'theme-color', content: '#141413' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: siteConfig.logo },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        },
      ],
    },
  },
})
