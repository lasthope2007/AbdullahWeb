import { chromium } from 'playwright-core'
import { preview } from 'astro'
import assert from 'node:assert/strict'
import { mkdirSync, globSync } from 'node:fs'

const output = '.qa/v2'
mkdirSync(output, { recursive: true })
const server = await preview({ server: { port: 4385, host: '127.0.0.1' } })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const root = 'http://127.0.0.1:' + server.port + (process.env.SITE_BASE || '/')
const routes = globSync('**/index.html', { cwd: 'dist' }).map((file) =>
  file.replaceAll('\\', '/').replace(/index\.html$/, ''),
)
const issues = []
async function ready(page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images]
        .filter((img) => img.hasAttribute('src') && img.getClientRects().length)
        .map((img) => {
          img.loading = 'eager'
          return img.decode()
        }),
    )
  })
}
async function capture(page, name, width, fullPage = false) {
  if (![390, 1440].includes(width)) return
  await ready(page)
  await page.screenshot({
    path: output + '/' + name + (width === 390 ? '-mobile' : '-desktop') + '.png',
    fullPage,
  })
}
async function checkPage(page, path, width) {
  await page.goto(root + path)
  await ready(page)
  const check = await page.evaluate(() => {
    const lang = document.documentElement.lang
    const rtl = getComputedStyle(document.body).direction
    const code = [...document.querySelectorAll('pre,code')].every(
      (e) => getComputedStyle(e).direction === 'ltr',
    )
    const overflow = document.documentElement.scrollWidth > innerWidth
    const loaded = [...document.images].every(
      (img) => !img.getClientRects().length || img.naturalWidth > 0,
    )
    return [
      lang,
      rtl,
      code,
      overflow,
      loaded,
      document.fonts.check('700 24px "Vazirmatn Variable"', 'فارسی'),
    ]
  })
  assert.deepEqual(check, ['fa', 'rtl', true, false, true, true], width + 'px ' + path + ' ' + check)
  if (!path) {
    await capture(page, 'home', width)
    if ([390, 1440].includes(width)) {
      await capture(page, 'homepage-full', width, true)
      const latest = page.locator('.latest')
      if (await latest.count()) {
        await latest.click()
        await page.waitForSelector('.download:target')
        await page.goto(root)
      }
    }
    if (width === 390 || width === 1440) {
      if (width === 390) {
        await page.click('#toggle')
        await page.keyboard.press('Escape')
        assert.equal(await page.getAttribute('#toggle', 'aria-expanded'), 'false')
        await page.click('#toggle')
      }
      if (await page.locator('#projects').count()) {
        await page.click('nav [href$="#projects"]')
        assert.ok(page.url().endsWith('#projects'))
        await capture(page, 'projects', width)
        const categories = await page
          .locator('[data-category]')
          .evaluateAll((cards) => cards.map((c) => c.dataset.category))
        const unique = [...new Set(categories)]
        assert.equal(
          await page.locator('[data-filter]').count(),
          unique.length > 1 ? unique.length + 1 : 0,
        )
        for (const filter of await page.locator('[data-filter]').all()) {
          const choice = await filter.getAttribute('data-filter')
          await filter.click()
          assert.equal(
            await page.locator('[data-category]:visible').count(),
            categories.filter((c) => !choice || c === choice).length,
          )
        }
        if (unique.length > 1) await page.click('[data-filter=""]')
        await page.locator('[data-category]').first().click()
        await page.waitForSelector('.case h1')
        if (await page.locator('.case .buttons [href*="downloads/#"]').count()) {
          await page.locator('.case .buttons [href*="downloads/#"]').click()
          await page.waitForSelector('.download:target')
        }
      }
      await page.goto(root)
      for (const state of ['true', 'false']) {
        await page.click('#sound')
        await page.waitForSelector('#sound[aria-pressed="' + state + '"]')
      }
    }
  } else if (path.startsWith('projects/')) {
    await capture(page, 'case-' + path.split('/')[1], width, true)
    const shots = page.locator('.shot')
    if (await shots.count()) {
      await shots.first().focus()
      await page.keyboard.press('Enter')
      await page.waitForSelector('dialog[open]')
      const photo = page.locator('dialog img')
      await photo.evaluate((e) => e.decode())
      if ((await shots.count()) > 1) {
        await page.keyboard.press('ArrowLeft')
        assert.equal(
          await photo.getAttribute('alt'),
          await shots.nth(1).locator('img').getAttribute('alt'),
        )
        await photo.evaluate((e) => e.decode())
      }
      await page.keyboard.press('Escape')
      assert(await shots.first().evaluate((e) => e === document.activeElement))
    }
  } else if (path.startsWith('posts/')) {
    await capture(page, 'blog-' + path.split('/')[1], width, true)
    if (await page.locator('pre').count()) assert(await page.locator('pre code span').count())
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await page.waitForFunction(
      () => document.querySelector('.progress')?.style.transform === 'scaleX(1)',
    )
  } else if (path === 'downloads/') {
    await capture(page, 'downloads', width, true)
    for (const toggle of await page.locator('.checksum summary:visible').all()) {
      await toggle.click()
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
      await toggle.click()
    }
    if (width === 1440 && (await page.locator('[data-copy]').count())) {
      await page.evaluate(() => {
        Object.defineProperty(navigator, 'clipboard', {
          value: {
            writeText: async (text) => {
              window.copied = text
            },
          },
        })
      })
      await page.locator('.checksum summary').first().click()
      await page.locator('[data-copy]').first().click()
      await page.waitForSelector('[data-copy]:has-text("کپی شد")')
      assert.equal(
        await page.evaluate(() => window.copied),
        await page.locator('.checksum code').first().textContent(),
      )
    }
  }
}
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 700],
    [768, 1024],
    [820, 900],
    [1024, 768],
    [1366, 768],
    [1920, 1080],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
    page.setDefaultTimeout(7500)
    page.on('pageerror', (err) => issues.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') issues.push(msg.text())
    })
    page.on('response', (r) => {
      if (r.status() >= 400) issues.push(r.url())
    })
    for (const path of routes) await checkPage(page, path, width)
    console.log(width + 'px passed for ' + routes.length + ' routes')
    await page.close()
  }
  assert.deepEqual(issues, [])
} finally {
  await browser.close()
  await server.stop()
}
