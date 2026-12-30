import { chromium, firefox, webkit } from 'playwright-core'
import { preview } from 'astro'
import assert from 'node:assert/strict'
import { mkdirSync, existsSync, writeFileSync } from 'node:fs'
const server = process.env.TEST_URL
  ? null
  : await preview({ server: { port: 4385, host: '127.0.0.1' } })
const root =
  process.env.TEST_URL || 'http://127.0.0.1:' + server.port + (process.env.SITE_BASE || '/')
const axe = process.env.AXE_PATH
const issues = [],
  measures = []
mkdirSync('.qa', { recursive: true })
const sizes = [
  [320, 700],
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080],
]
async function inspect(page, id) {
  await page.evaluate(() => document.fonts.ready)
  const trouble = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > innerWidth,
    broken: [...document.images]
      .filter((i) => i.src && i.complete && !i.naturalWidth)
      .map((i) => i.src),
  }))
  if (trouble.overflow || trouble.broken.length) issues.push({ id, trouble })
}
async function audit(page, id) {
  if (!axe) return

  const results = await page.evaluate(async () => {
    const { violations, passes } = await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    })
    return {
      passes: passes.length,
      violations: violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    }
  })
  measures.push({ id, ...results })
  if (results.violations.length) issues.push({ id, ...results })
}
async function test(browser, name) {
  for (const en of [false, true]) {
    const url = root + (en ? 'en/' : '')
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    if (axe && name === 'chrome') await page.addInitScript({ path: axe })
    page.setDefaultTimeout(6500)
    page.on('pageerror', (e) => issues.push(name + ': ' + e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') issues.push(name + ': ' + m.text().slice(0, 220))
    })
    page.on('response', (r) => {
      if (r.status() >= 400) issues.push(name + ' ' + r.url())
    })
    for (const [width, height] of sizes) {
      const id = [name, en ? 'en' : 'fa', width].join('-')
      await page.setViewportSize({ width, height })
      await page.goto(url)
      assert.equal(await page.getAttribute('html', 'dir'), en ? 'ltr' : 'rtl')
      await inspect(page, id)
      assert.equal(await page.locator('#posts,a[href*="/posts/"],a[href$="#posts"]').count(), 0)
      assert.equal(await page.locator('.social .metal-icon').count(), 3)
      assert.equal(await page.locator('#contact .metal-icon').count(), 3)
      if (name === 'chrome') await page.screenshot({ path: '.qa/' + id + '.png' })
      if (width === 1440 || width === 390) {
        if (width === 390) {
          await page.click('#toggle')
          await page.keyboard.press('Escape')
          assert.equal(await page.getAttribute('#toggle', 'aria-expanded'), 'false')
          await page.click('#toggle')
        }
        await page.click('#nav [href$="#projects"]')
        assert(page.url().endsWith('#projects'))
        await page.click('[data-apps]')
        assert.equal(await page.locator('[data-kind="app"]:visible').count(), 2)
        for (const [group, n] of Object.entries({ web: 2, shop: 1, app: 2, menu: 4, all: 8 })) {
          await page.click('[data-filter="' + group + '"]')
          assert.equal(await page.locator('[data-kind]:visible').count(), n)
        }
        if (name === 'chrome') {
          await page.goto(url)
          await audit(page, id)
          await page.click('#theme')
          await page.reload()
          assert.equal(await page.getAttribute('html', 'data-theme'), 'light')
          await audit(page, id + '-light')
          await page.click('#theme')
          await page.click('#sound')
          assert.equal(await page.getAttribute('#sound', 'aria-pressed'), 'true')
          await page.click('#sound')
        }
      }
      for (const route of ['projects/karate-scoreboard/', 'projects/hill/', 'projects/z-khat/']) {
        await page.goto(url + route)
        await inspect(page, id + route)
        if (width === 390 || width === 1440) {
          if (name === 'chrome') await audit(page, id + route)
          if (route.includes('z-khat')) {
            assert.equal(
              await page.locator('a[href="https://lasthope2007.github.io/Z-KHAT/"]').count(),
              1,
            )
            assert.equal(await page.locator('.zoom').count(), 2)
          }
          if (route.includes('karate')) {
            assert.equal(
              await page.locator('#download a[href$=".apk"], #download a[href$=".aab"]').count(),
              2,
            )
            await page.click('details summary')
            await inspect(page, id + '-hash')
          }
          if (route.includes('hill')) {
            await page.locator('.zoom').last().click()
            assert(await page.isVisible('dialog'))
            await page.keyboard.press('Escape')
            assert(!(await page.isVisible('dialog')))
          }
        }
      }
    }
    await page.goto(url)
    if (name === 'chrome') {
      await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
      await page.click('#copy')
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), '@last_hope_2007')
    }
    await Promise.all([page.waitForURL(en ? root : root + 'en/'), page.click('.lang')])
    await page.goto(root, { waitUntil: 'commit' })
    await page.waitForURL(en ? root : root + 'en/')
    await page.close()
    console.log(name, en ? 'en' : 'fa', 'passed interaction suite')
  }
}
try {
  for (const [name, engine] of [
    ['chrome', chromium],
    ['firefox', firefox],
    ['webkit', webkit],
  ]) {
    if (process.env.ENGINE && process.env.ENGINE !== name) continue
    if (engine !== chromium && !existsSync(engine.executablePath())) {
      console.log(name, 'not installed')
      continue
    }
    const browser = await engine.launch(engine === chromium ? { channel: 'chrome' } : {})
    try {
      await test(browser, name)
    } finally {
      await browser.close()
    }
  }
} finally {
  writeFileSync(
    '.qa/results-' + (process.env.ENGINE || 'all') + '.json',
    JSON.stringify({ issues, measures }, null, 2),
  )
  console.log(issues.slice(0, 6), measures.length, 'accessibility checks')
  if (server) await server.stop()
}
assert.equal(issues.length, 0)
