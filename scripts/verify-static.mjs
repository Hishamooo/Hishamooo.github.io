// Checks the generated site the way a crawler without JavaScript sees it:
// every page's real content must be in the HTML, with <script> tags removed.
// Run after `nuxt generate` (`npm run check` does both). Exits 1 on failure.
import { existsSync, readFileSync } from 'node:fs'
import { portfolio } from '../content/portfolio.ts'

const OUT = '.output/public'
const failures = []
const check = (ok, message) => ok || failures.push(message)

const read = (file) => readFileSync(`${OUT}/${file}`, 'utf8')
const visibleText = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')

// Home page content
const home = read('index.html')
const homeText = visibleText(home)
check(homeText.includes(portfolio.person.name), 'name missing from index.html')
check(homeText.includes(portfolio.about), 'About text missing from index.html')
for (const project of portfolio.projects) check(homeText.includes(project.title), `project "${project.title}" missing`)
for (const job of portfolio.experience) check(homeText.includes(job.company), `experience "${job.company}" missing`)

// SEO tags
for (const tag of ['<title>', 'name="description"', 'rel="canonical"', 'property="og:image"', 'name="twitter:card"', 'application/ld+json'])
  check(home.includes(tag), `index.html lacks ${tag}`)
const ld = home.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)
check(ld && JSON.parse(ld[1])['@type'] === 'Person', 'JSON-LD Person is missing or invalid')

// Project pages
for (const project of portfolio.projects.filter((p) => p.detail)) {
  const file = `projects/${project.slug}.html`
  if (!existsSync(`${OUT}/${file}`)) {
    failures.push(`${file} was not generated`)
    continue
  }
  const text = visibleText(read(file))
  check(text.includes(project.detail.description), `${file} lacks its description`)
  for (const image of project.detail.images)
    check(existsSync(`${OUT}/images/projects/${project.slug}/${image.file}-800.webp`), `image ${project.slug}/${image.file} missing`)
}
for (const file of ['sitemap.xml', 'robots.txt', 'og-image.png', '404.html']) check(existsSync(`${OUT}/${file}`), `${file} missing`)

// Wording that must never appear on the site
const banned = /open to (work|opportunit)|looking for (a )?(job|role|work|new)|available for hire|\+34|hire me/i
for (const file of ['index.html', ...portfolio.projects.filter((p) => p.detail).map((p) => `projects/${p.slug}.html`)]) {
  const match = visibleText(read(file)).match(banned)
  check(!match, `${file} contains banned wording: "${match?.[0]}"`)
}

if (!existsSync(`public${portfolio.cvPath}`))
  console.warn(`warning: public${portfolio.cvPath} does not exist yet; the Download CV button will 404 until it is added`)

if (failures.length) {
  console.error(`Static check failed:\n- ${failures.join('\n- ')}`)
  process.exit(1)
}
console.log('Static check passed: all content is in the HTML without JavaScript.')
