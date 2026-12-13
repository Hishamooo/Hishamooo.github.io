# hishamooo.github.io

Personal portfolio of Hisham Al Hafez, live at <https://hishamooo.github.io/>.

Built with Nuxt 4, TypeScript and Tailwind CSS, and generated as a fully static
site: every page is prerendered, so all content is in the HTML and readable
without JavaScript (search engines, link previews, reader modes).

## Run locally

Requires Node.js 22 (see `.nvmrc`).

```sh
npm install
npm run dev        # http://localhost:3000 with hot reload
npm run check      # lint + typecheck + static build + content check
npm run preview    # serve the generated site from .output/public
```

## Edit the content

All text lives in **`content/portfolio.ts`**: name and links, About, experience,
projects, skills and SEO description. Components only display it, so you
normally never need to touch `app/`.

- **New project:** add an entry to `projects`. Give it a `detail` block to get
  its own page at `/projects/<slug>`; mark it `secondary: true` to list it
  under "More projects".
- **Screenshots:** put originals in a folder named after the project's slug
  (e.g. `originals/dishify/one.png`), run `npm run images -- originals`, then
  list the files (without extension) under the project's `detail.images`. The
  script writes optimised WebP files at two sizes and records their dimensions
  in `content/images.json`. The build fails if a listed image is missing.
- **CV:** place the PDF at `public/Hisham-Al-Hafez-CV.pdf`. Until it exists the
  Download CV button returns a 404 and `npm run check` prints a warning.
- **Preview image for link shares:** `public/og-image.png`. If you change your
  name or title, regenerate it with `npm run og-image`.

The sitemap is generated from the same content file, so it stays in sync.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: install, lint, typecheck,
`nuxt generate`, then `scripts/verify-static.mjs`, which fails the build if any
content is missing from the static HTML or if banned wording appears. The
output in `.output/public` is then published to GitHub Pages.

Pull requests run the same checks without deploying.

Pages must be set to deploy from GitHub Actions (Settings → Pages → Source).
