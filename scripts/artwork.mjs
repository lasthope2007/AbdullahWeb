import sharp from 'sharp'
import { chromium } from 'playwright-core'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const root = 'public/assets/uploads/'
const logo = readFileSync('public/assets/brand/az.svg', 'utf8')
const icon = Buffer.from(
  '<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="32" fill="#080808"/>' +
    logo.replace('<svg ', '<svg x="17" y="46" width="146" height="88" ') +
    '</svg>',
)
for (const size of [32, 180])
  await sharp(icon)
    .resize(size)
    .png()
    .toFile('public/' + (size === 32 ? 'favicon-32x32' : 'apple-touch-icon') + '.png')
const png = readFileSync('public/favicon-32x32.png')
const ico = Buffer.from([0, 0, 1, 0, 1, 0, 32, 32, 0, 0, 1, 0, 32, 0, 0, 0, 0, 0, 22, 0, 0, 0])
ico.writeUInt32LE(png.length, 14)
writeFileSync('public/favicon.ico', Buffer.concat([ico, png]))
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const url = (path) => 'data:image/webp;base64,' + readFileSync(path).toString('base64')
const font = readFileSync(
  'node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2',
).toString('base64')
const folder = 'src/content/projects/'
for (const p of [
  null,
  ...readdirSync(folder)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(folder + f))),
]) {
  await page.setContent(
    `<style>@font-face{font-family:V;src:url(data:font/woff2;base64,${font})}body{background:#080808 url(${url(root + 'wave.webp')}) center/cover;color:white;font:700 40px V,Arial;text-align:right;padding:68px;margin:0}svg{width:94px}h1{font-size:${p ? '64' : '94'}px;margin:110px 0 0}div{font:18px Arial;letter-spacing:5px;margin-top:22px}img{position:absolute;width:570px;left:45px;top:50%;transform:translateY(-50%);box-shadow:0 12px 80px #000b;border-radius:12px}</style>${logo}<h1 dir="rtl"></h1><div>ABDULLAH ZARE</div>${p?.cover ? '<img src="' + url('public' + p.cover) + '">' : ''}`,
  )
  await page.locator('h1').evaluate((h, t) => (h.textContent = t), p?.title || 'عبدالله زارع')
  await page.evaluate(() => document.fonts.ready)
  await sharp(await page.screenshot())
    .webp({ quality: 86 })
    .toFile(root + 'share' + (p ? '-' + p.slug : '') + '.webp')
}
await browser.close()
