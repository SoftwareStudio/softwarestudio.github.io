import { test, expect } from '@playwright/test'
import { readdirSync } from 'node:fs'

const pages = readdirSync(new URL('../docs/', import.meta.url), { withFileTypes: true })
  .filter(file => file.isFile() && file.name.endsWith('.md'))
  .map(file => file.name === 'index.md' ? '/' : `/${file.name.replace(/\.md$/, '.html')}`)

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
