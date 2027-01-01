import { test, expect } from '@playwright/test'
import { readdirSync, readFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const origin = 'https://softwarestudio.co.uk'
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
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', origin + path)
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', origin + path)
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0)
    await expect(page.locator('script[src*="googletagmanager.com/gtm.js"]')).toHaveCount(0)
    await page.getByRole('button', { name: 'Reject all' }).click()
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
    await expect(page.locator('footer .site-version')).toHaveText('v' + version)
    await expect(page.locator('footer .footer-contact')).toHaveAttribute('href', /^https:\/\/wa\.me\//)
    await expect(page.locator('footer .qr img')).toHaveAttribute('src', '/whatsapp.svg')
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
  await page.getByRole('button', { name: 'Reject all' }).click()
  const canonical = page.locator('link[rel="canonical"]')
  const latest = await page.locator('#engineering-insights a.entry').first().getAttribute('href')
  await page.getByRole('link', { name: 'Browse all articles' }).click()
  await expect(page.locator('main h1')).toContainText('Engineering blog')
  const entries = page.locator('main a.entry')
  await expect(entries.first()).toHaveAttribute('href', latest)
  await entries.first().click()
  await expect(page.locator('.byline time')).toBeVisible()
  await expect(canonical).toHaveAttribute('href', origin + latest)
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
  expect(schema['@type']).toBe('BlogPosting')
  expect(schema.mainEntityOfPage).toBe(origin + latest)
})

test('the primary project enquiry path is usable', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173'
    ? route.continue() : route.abort())
  await page.goto('/')
  await page.getByRole('button', { name: 'Reject all' }).click()
  await page.locator('.hero a.green').click()
  await expect(page).toHaveURL(/\/contact\/$/)
  await expect(page.locator('main a[href^="https://wa.me/"]')).toHaveCount(1)
  await expect(page.locator('script[src*="code.jivosite.com/widget/"]')).toHaveCount(0)
  await expect(page.locator('main')).toContainText('+44 330 043 2703')
})

test('legal navigation and optional service consent', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173' ? route.continue() : route.abort())
  await page.goto('/')
  const analytics = page.locator('script[src*="googletagmanager.com/gtm.js"]')
  const chat = page.locator('script[src*="code.jivosite.com/widget/"]')
  await expect(analytics).toHaveCount(0)
  await expect(chat).toHaveCount(0)
  await page.getByRole('button', { name: 'Reject all' }).click()
  await page.reload()
  await expect(page.getByRole('region', { name: 'Privacy choices' })).toHaveCount(0)
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  const menu = page.getByRole('button', { name: 'Navigation' })
  if (await menu.isVisible()) await menu.click()
  await nav.locator('summary').filter({ hasText: /^About$/ }).click()
  for (const path of ['/terms-and-conditions.html', '/privacy-policy.html', '/cookie-policy.html', '/data-processing-agreement.html', '/application-legal.html']) {
    await expect(nav.locator('a[href="' + path + '"]')).toBeVisible()
    await expect(page.locator('footer a[href="' + path + '"]')).toHaveCount(1)
  }
  await page.goto('/privacy-policy.html')
  await page.getByRole('button', { name: 'Privacy settings' }).click()
  await page.getByRole('checkbox', { name: 'Analytics' }).check()
  await page.getByRole('button', { name: 'Save choices' }).click()
  await expect(analytics).toHaveCount(1)
  await expect(chat).toHaveCount(0)
  await page.getByRole('button', { name: 'Privacy settings' }).click()
  await page.getByRole('button', { name: 'Accept all' }).click()
  await expect(chat).toHaveCount(1)
  await page.getByRole('button', { name: 'Privacy settings' }).click()
  await page.getByRole('button', { name: 'Reject all' }).click()
  await expect(analytics).toHaveCount(0)
  await expect(chat).toHaveCount(0)
})

// The local static preview must not serve nonexistent URLs as successful pages.
// Production host status is a separate, read-only release verification.
test('unknown routes return HTTP 404 without redirects', async ({ request }) => {
  for (const path of ['/__indexing-regression-missing__', '/__indexing-regression-missing__.html', '/__indexing-regression-missing__/']) {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status(), path).toBe(404)
  }
})

test('priority services are discoverable and lead to a consultation', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173'
    ? route.continue() : route.abort())
  for (const [path, heading] of [
    ['/services/legacy-modernisation.html', 'Legacy software modernisation without stopping operations'],
    ['/services/replace-excel.html', 'Replace Excel with custom software'],
    ['/services/ai-training.html', 'AI training for teams: use AI safely on your real work']
  ]) {
    await page.goto('/')
    if (path === '/services/legacy-modernisation.html') await page.getByRole('button', { name: 'Reject all' }).click()
    await page.locator('#services .service-grid a[href="' + path + '"]').click()
    await expect(page.locator('main h1')).toHaveText(heading)
    const contact = page.locator('main [data-enquiry-channel="whatsapp"]')
    await expect(contact).toBeVisible()
    await expect(contact).toHaveAttribute('href', await page.locator('footer .footer-contact').getAttribute('href'))
    await expect(page.locator('main [data-enquiry-channel="contact"]')).toHaveAttribute('href', '/contact/')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', origin + path)
  }
  await page.goto('/services/replace-excel.html')
  await page.getByRole('link', { name: 'spreadsheet migration checklist' }).click()
  await expect(page.locator('main h1')).toHaveText('A spreadsheet migration checklist for your first workflow')
  await expect(page.locator('main a[href="/services/replace-excel.html"]')).toBeVisible()
})
