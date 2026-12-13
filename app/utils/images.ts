import manifest from '~~/content/images.json'
import type { ProjectImage } from '~~/content/portfolio'

const WIDTHS = [800, 1600] as const
const sizes = manifest as Record<string, { width: number; height: number }>

export interface ResolvedImage {
  src: string
  srcset: string
  width: number
  height: number
  alt: string
}

/** Turns a content entry into <img> attributes, using the recorded intrinsic size. */
export function resolveProjectImage(slug: string, image: ProjectImage): ResolvedImage {
  const size = sizes[`${slug}/${image.file}`]
  if (!size) throw new Error(`No image "${image.file}" for ${slug}: run npm run images`)
  const base = `/images/projects/${slug}/${image.file}`
  const srcset = WIDTHS.map((w) => `${base}-${w}.webp ${Math.min(w, size.width)}w`).join(', ')
  return { src: `${base}-800.webp`, srcset, width: size.width, height: size.height, alt: image.alt }
}
