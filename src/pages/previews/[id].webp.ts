import type { APIRoute } from 'astro'
import sharp from 'sharp'
import { variants, mediaPaths } from '../../lib/images'
export async function getStaticPaths() {
  const images = await Promise.all(mediaPaths().map(variants))
  return images.flatMap((img) =>
    img.files.map(({ id, w, src }) => ({ params: { id }, props: { w, src } })),
  )
}
export const GET: APIRoute = async ({ props }) => {
  const bytes = await sharp(props.src).resize(props.w).webp({ quality: 86 }).toBuffer()
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } })
}
