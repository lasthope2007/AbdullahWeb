import { chromium } from 'playwright-core'
import { preview } from 'astro'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
mkdirSync('.qa', { recursive: true })
const server = await preview({ server: { port: 4385, host: '127.0.0.1' } })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const issues = []
  const root = 'http://127.0.0.1:' + server.port + (process.env.SITE_BASE || '/')
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 700],
    [768, 1024],
    [1024, 768],
    [1366, 768],
    [1920, 1080],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
    page.on('pageerror', (err) => issues.push(err.message))
    page.on('response', (r) => {
      if (r.status() >= 400) issues.push(r.url())
    })
    await page.goto(root)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: '.qa/' + width + '.png', fullPage: width === 390 })
    const status = await page.evaluate(() => [
      document.body.scrollWidth,
      document.fonts.check('700 24px "Vazirmatn Variable"', 'فارسی'),
      document.querySelector('.ocean').naturalWidth,
      document.querySelector('.logo img').naturalWidth,
    ])
    console.log(width, status)
    if (status[0] > width || status.slice(1).includes(false) || status.includes(0)) issues.push(width)
    if (width === 390 || width === 1440) {
      if (width === 390) {
        await page.click('#toggle')
        await page.keyboard.press('Escape')
        assert.equal(await page.getAttribute('#toggle', 'aria-expanded'), 'false')
        await page.click('#toggle')
      }
      await page.click('nav [href$="#projects"]')
      assert.ok(page.url().endsWith('#projects'))
      await page.click('[data-filter="موبایل"]')
      assert.equal(await page.locator('[data-category]:visible').count(), 1)
      await page.click('[data-filter=""]')
      await page.screenshot({ path: '.qa/cards-' + width + '.png' })
      await page.locator('[data-category]').first().click()
      await page.waitForSelector('.reading h1')
      await page.goto(root + 'posts/rtl-spacing/')
      await page.waitForSelector('pre code span')
      assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth))
      await page.goto(root)
      for (const state of ['true', 'false']) {
        await page.click('#sound')
        await page.waitForSelector('#sound[aria-pressed="' + state + '"]', { timeout: 3000 })
      }
    }
    await page.close()
  }
  assert.deepEqual(issues, [])
} finally {
  await browser.close()
  await server.stop()
}
