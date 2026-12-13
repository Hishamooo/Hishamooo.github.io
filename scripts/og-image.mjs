// Renders public/og-image.png (1200×630), the preview image for link shares.
// Run with `node scripts/og-image.mjs` after changing the name or title.
import sharp from 'sharp'
import { portfolio } from '../content/portfolio.ts'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const { name, jobTitle, location } = portfolio.person
const stack = 'Vue.js · Nuxt · TypeScript · AI/LLM features'

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0b1120"/>
  <rect x="80" y="160" width="72" height="6" rx="3" fill="#7aa2ff"/>
  <text x="80" y="270" font-family="Helvetica, Arial, sans-serif" font-size="76" font-weight="700" fill="#f1f5f9">${esc(name)}</text>
  <text x="80" y="345" font-family="Helvetica, Arial, sans-serif" font-size="40" fill="#cbd5e1">${esc(jobTitle)}</text>
  <text x="80" y="410" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="#7aa2ff">${esc(stack)}</text>
  <text x="80" y="530" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#94a3b8">${esc(location)} · hishamooo.github.io</text>
</svg>`

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og-image.png')
console.log('Wrote public/og-image.png')
