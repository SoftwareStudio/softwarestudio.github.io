import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = ['/', '/about.html', '/architecture.html', '/code-review.html', '/debugging.html', '/review.html', '/supervision.html', '/work.html']

test.afterEach(async ({ page }, testInfo) => {
  await testInfo.attach('page', { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' })
})

for (const path of pages) {
    test(`${path} loads without errors and has adequate contrast`, async ({ page, colorScheme }) => {
    const errors = []
    const failures = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('response', response => {
      if (new URL(response.url()).origin === new URL(page.url()).origin && response.status() >= 400) {
        failures.push(`${response.status()} ${response.url()}`)
      }
    })
    // Stub the third-party script so CI never contacts the live support service.
    await page.route('https://code.jivosite.com/widget/**', route => route.fulfill({ contentType: 'application/javascript', body: '' }))
    const response = await page.goto(path, { waitUntil: 'networkidle' })
    expect(response.status()).toBe(200)
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator('html')).toHaveClass(colorScheme === 'dark' ? /dark/ : /^(?!.*dark).*$/)
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    const jivoScript = page.locator('script[src="https://code.jivosite.com/widget/36P0LkvpSF"]')
    if (process.env.ISOLATED_PREVIEW === 'true') {
      await expect(page.locator('script[src*="code.jivosite.com/widget/"]')).toHaveCount(0)
      await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0)
      await expect(page.locator('footer .qr img')).toHaveAttribute('src', '/preview-qr.svg')
      await expect(page.locator('header .contact-button')).toHaveAttribute('aria-disabled', 'true')
      await expect(page.locator('footer .button')).toHaveAttribute('aria-disabled', 'true')
    } else {
      await expect(jivoScript).toHaveCount(1)
      await expect(jivoScript).toHaveAttribute('async', '')
      await expect(page.locator('header .contact-button')).toHaveAttribute('href', /^https:\/\/wa\.me\//)
      await expect(page.locator('footer .qr img')).toHaveAttribute('src', '/whatsapp.svg')
    }
    for (const image of await page.locator('img').all()) {
      await expect(image).toHaveJSProperty('complete', true)
      expect(await image.evaluate(node => node.naturalWidth)).toBeGreaterThan(0)
    }
    const links = await page.locator('a[href]').evaluateAll(nodes => nodes.map(node => node.href))
    for (const href of new Set(links)) {
      const url = new URL(href)
      if (url.origin !== new URL(page.url()).origin) continue
      const linked = await page.request.get(url.href)
      expect(linked.status(), href).toBe(200)
      if (url.hash) {
        const ids = await page.request.get(url.origin + url.pathname)
        const html = await ids.text()
        expect(html, href).toContain(`id="${decodeURIComponent(url.hash.slice(1))}"`)
      }
    }
    const results = await new AxeBuilder({ page }).withTags(['wcag2aa', 'wcag21aa']).analyze()
    expect(results.violations).toEqual([])
    expect(failures).toEqual([])
    expect(errors).toEqual([])
  })
}

test('navigation opens and follows an internal link', async ({ page, isMobile }) => {
  await page.goto('/')
  if (isMobile) await page.getByRole('button', { name: 'Navigation' }).click()
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await nav.getByText('Engineering services', { exact: true }).click()
  await nav.getByRole('link', { name: 'Software architecture & design', exact: true }).click()
  await expect(page).toHaveURL(/\/architecture\.html$/)
  await expect(page.locator('main h1')).toBeVisible()
})
