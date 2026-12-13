import tailwindcss from '@tailwindcss/vite'
import { portfolio } from './content/portfolio'

const projectRoutes = portfolio.projects.filter((p) => p.detail).map((p) => `/projects/${p.slug}`)

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/eslint', '@nuxt/fonts'],
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      meta: [{ name: 'theme-color', content: '#0f172a' }],
    },
  },

  fonts: {
    families: [{ name: 'Inter', provider: 'google', weights: [400, 500, 600, 700] }],
  },

  // Links to pages that no longer exist go somewhere useful instead of a 404.
  routeRules: Object.fromEntries(
    portfolio.retiredProjectSlugs.map((slug) => [`/projects/${slug}`, { redirect: '/#projects' }]),
  ),

  nitro: {
    prerender: {
      // /projects/dishify.html rather than /projects/dishify/index.html, so
      // GitHub Pages serves /projects/dishify directly without a slash redirect.
      autoSubfolderIndex: false,
      crawlLinks: true,
      failOnError: true,
      routes: ['/', ...projectRoutes, '/sitemap.xml', ...portfolio.retiredProjectSlugs.map((s) => `/projects/${s}`)],
    },
  },

  vite: { plugins: [tailwindcss()] },
  typescript: { strict: true },
})
