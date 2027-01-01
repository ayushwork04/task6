import { preview } from 'vite'
import { chromium } from 'playwright-core'

/** Serves dist/ on a free port and opens the installed Chrome. */
export async function openSite() {
  const server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'silent' })
  const { port } = server.httpServer.address()
  const browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
  )
  const url = `http://127.0.0.1:${port}/`

  return {
    async page(options = {}) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 764 }, ...options })
      const page = await context.newPage()
      page.problems = []
      page.on('pageerror', (error) => page.problems.push(error.message))
      page.on('console', (entry) => entry.type() === 'error' && page.problems.push(entry.text()))
      page.on('response', (r) => r.status() >= 400 && page.problems.push(`${r.status()} ${r.url()}`))
      await page.goto(url, { waitUntil: 'load' })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(500)
      return page
    },
    async close() {
      await browser.close()
      await server.close()
    },
  }
}

/** Jumps to a chapter anchor and lets the scrubbed timeline catch up. */
export async function goTo(page, id) {
  await page.evaluate((target) => {
    const y = document.getElementById(target).getBoundingClientRect().top + window.scrollY
    // Explicitly instant: the page itself scrolls smoothly between its anchors.
    window.scrollTo({ top: y, behavior: 'instant' })
  }, id)
  await page.waitForTimeout(1300)
}
