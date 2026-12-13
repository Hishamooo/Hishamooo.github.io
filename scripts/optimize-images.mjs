// Converts screenshots to WebP at two widths and records their sizes.
//
//   npm run images -- <source dir>
//
// <source dir> holds one folder per project (e.g. dishify/one.png). Output goes
// to public/images/projects/<project>/<name>-{800,1600}.webp, plus
// content/images.json with each image's intrinsic size (used for width/height
// attributes, so the layout doesn't shift while images load).
import { mkdir, readdir, writeFile, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) {
  console.error('Usage: npm run images -- <source dir>')
  process.exit(1)
}
const OUT = 'public/images/projects'
const MANIFEST = 'content/images.json'
const WIDTHS = [800, 1600]

const manifest = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, 'utf8')) : {}

for (const project of await readdir(source, { withFileTypes: true })) {
  if (!project.isDirectory()) continue
  await mkdir(join(OUT, project.name), { recursive: true })
  for (const file of (await readdir(join(source, project.name))).sort()) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue
    const input = sharp(join(source, project.name, file))
    const { width, height } = await input.metadata()
    const name = parse(file).name
    for (const target of WIDTHS) {
      await input
        .clone()
        .resize({ width: Math.min(target, width), withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(join(OUT, project.name, `${name}-${target}.webp`))
    }
    manifest[`${project.name}/${name}`] = { width, height }
    console.log(`${project.name}/${file}  ${width}×${height}`)
  }
}
await mkdir('content', { recursive: true })
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
