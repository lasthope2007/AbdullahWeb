import { globSync } from 'node:fs'
import { createHash } from 'node:crypto'
import sharp from 'sharp'

// Only generate previews of large images. The original remains available in the gallery.
export async function variants(path: string) {
  const src = 'public' + path
  const { width, height } = await sharp(src).metadata()
  const key = createHash('sha256').update(path).digest('hex').slice(0, 16)
  return {
    width,
    height,
    files: [480, 900, 1440].filter((w) => w < width).map((w) => ({ w, src, id: key + '-' + w })),
  }
}
export const mediaPaths = () =>
  globSync('assets/uploads/**/*.{webp,png,jpg,jpeg,avif}', { cwd: 'public' }).map(
    (file) => '/' + file.replaceAll('\\', '/'),
  )
