import { test, expect } from '@playwright/test'
import { readdirSync } from 'node:fs'

const pages = readdirSync(new URL('../docs/.vitepress/dist/', import.meta.url), { recursive: true })
  .filter(file => file.endsWith('.html') && file !== '404.html')
  .map(file => '/' + file.replace(/(^|\/)index\.html$/, '$1'))

for (const path of pages) {
  test(`${path} fits the viewport and adapts its navigation`, async ({ page }) => {
    await page.route('**/*', route => {
      const requestOrigin = new URL(route.request().url()).origin
      return requestOrigin === 'http://127.0.0.1:4173' ? route.continue() : route.abort()
    })
    const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
    expect(response.status()).toBe(200)
    await expect(page.locator('head meta[name="google-site-verification"]'))
      .toHaveAttribute('content', '66ZKVFkpwTAhCbZ-gqHf1Fn8X5Z6ZSwR0ctZt4yHrE8')
    if (await page.locator('meta[name="robots"][content*="noindex"]').count()) {
      await expect(page.locator('script[src*="googletagmanager.com"]')).toHaveCount(0)
    } else {
      await expect(page.locator('head script[src="https://www.googletagmanager.com/gtm.js?id=GTM-KQSKRHDF"]'))
        .toHaveAttribute('async', '')
      const tagState = await page.evaluate(() => ({
        initialization: window.dataLayer.find(entry => entry.event === 'gtm.js'),
        gtagInitialized: window.dataLayer.some(entry => entry[0] === 'js' && entry[1] instanceof Date),
        gtagAvailable: typeof window.gtag === 'function'
      }))
      expect(tagState.initialization['gtm.start']).toEqual(expect.any(Number))
      expect(tagState.gtagInitialized).toBe(true)
      expect(tagState.gtagAvailable).toBe(true)
    }
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
    await expect(page.locator('footer .site-version')).toBeVisible()
    const widths = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth
    }))
    expect(widths.document).toBeLessThanOrEqual(widths.viewport)

    const navigation = page.getByRole('navigation', { name: 'Main navigation' })
    const menuButton = page.getByRole('button', { name: 'Navigation' })
    if (await menuButton.isVisible()) {
      await expect(navigation).toBeHidden()
      await menuButton.click()
      await expect(navigation).toBeVisible()
    } else {
      await expect(navigation).toBeVisible()
    }
  })
}

test('blog navigation keeps the latest article and metadata in sync', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173'
    ? route.continue() : route.abort())
  await page.goto('/')
  const canonical = page.locator('link[rel="canonical"]')
  const production = await canonical.count() > 0
  const latest = await page.locator('#engineering-insights a.entry').first().getAttribute('href')
  await page.getByRole('link', { name: 'Browse all articles' }).click()
  await expect(page.locator('main h1')).toContainText('Engineering blog')
  const entries = page.locator('main a.entry')
  await expect(entries.first()).toHaveAttribute('href', latest)
  await entries.first().click()
  await expect(page.locator('.byline time')).toBeVisible()
  if (production) {
    const origin = process.env.SITE_ORIGIN || 'https://softwarestudio.github.io'
    await expect(canonical).toHaveAttribute('href', origin + latest)
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
    expect(schema['@type']).toBe('BlogPosting')
    expect(schema.mainEntityOfPage).toBe(origin + latest)
  } else {
    await expect(canonical).toHaveCount(0)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  }
})

test('the primary project enquiry path is usable', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173'
    ? route.continue() : route.abort())
  await page.goto('/')
  await page.locator('.hero a.green').click()
  await expect(page).toHaveURL(/\/contact\/$/)
  await expect(page.locator('main')).toContainText('+44 330 043 2703')
})
