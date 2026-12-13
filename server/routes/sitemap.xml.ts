import { portfolio } from '~~/content/portfolio'

// Prerendered to /sitemap.xml at build time, from the same content as the pages.
export default defineEventHandler((event) => {
  const paths = ['/', ...portfolio.projects.filter((p) => p.detail).map((p) => `/projects/${p.slug}`)]
  const urls = paths.map((path) => `  <url><loc>${new URL(path, portfolio.siteUrl)}</loc></url>`).join('\n')
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
