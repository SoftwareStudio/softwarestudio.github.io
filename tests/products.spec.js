import { test, expect } from '@playwright/test'

const legacy = ["/learn-about-wild-animals-privacy-policy/","/match-sea-animals-privacy-policy/","/learn-about-shapes-privacy-policy/","/learning-game-names-of-clothes-privacy-policy/","/match-food-items-for-kids-privacy-policy/","/match-vegetables-privacy-policy/","/fishy-crush-privacy-policy/","/veggies-crush-privacy-policy/","/fruity-crush-privacy-policy/","/match-christmas-gifts-privacy-policy/","/pak-road-services-privacy-policy/"]
test('legacy product legal pages retain their exact URLs and main policy link', async ({ request }) => {
  for (const path of legacy) {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status(), path).toBe(200)
    const html = await response.text()
    expect(html).toContain('rel="canonical" href="https://softwarestudio.co.uk' + path + '"')
    expect(html).toContain('href="/privacy-policy.html"')
  }
  const query = await request.get('/match-sea-animals-privacy-policy/?ref=appagg', { maxRedirects: 0 })
  expect(query.status()).toBe(200)
  expect(await query.text()).toContain('rel="canonical" href="https://softwarestudio.co.uk/match-sea-animals-privacy-policy/"')
})

test('product catalogue, category filter, details and legal navigation', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173' ? route.continue() : route.abort())
  await page.goto('/')
  await page.getByRole('button', { name: 'Reject all' }).click()
  const menu = page.getByRole('button', { name: 'Navigation' })
  if (await menu.isVisible()) await menu.click()
  const projects = page.getByRole('navigation', { name: 'Main navigation' })
  await projects.locator('summary').filter({ hasText: /^Projects$/ }).click()
  await projects.getByRole('link', { name: 'Games', exact: true }).click()
  await expect(page).toHaveURL(/\/games\/$/)
  // VitePress can update the URL before the new page component renders.
  const catalogue = page.getByRole('region', { name: 'Games catalogue' })
  await expect(catalogue).toBeVisible()
  const cards = catalogue.locator('.product-card')
  await expect.poll(() => cards.count(), { message: 'Games catalogue must render at least 19 cards' }).toBeGreaterThanOrEqual(19)
  await expect(cards.filter({ hasText: 'Match Dinos' })).toBeVisible()
  const total = await cards.count()
  const casualCount = await cards.filter({ has: page.locator('.label', { hasText: /^Casual and puzzle$/ }) }).count()
  expect(casualCount).toBeGreaterThan(0)
  expect(casualCount).toBeLessThan(total)
  const filter = catalogue.getByLabel('Filter by category')
  await filter.selectOption('Casual and puzzle')
  await expect(cards).toHaveCount(casualCount)
  await expect(cards.filter({ hasText: 'Match Dinos' })).toHaveCount(0)
  await expect(cards.filter({ hasText: 'Fishy Crush' })).toBeVisible()
  await filter.selectOption('')
  await expect(cards).toHaveCount(total)
  await expect(cards.filter({ hasText: 'Match Dinos' })).toBeVisible()
  await filter.selectOption('Casual and puzzle')
  await expect(cards).toHaveCount(casualCount)
  await cards.filter({ hasText: 'Fishy Crush' }).click()
  await expect(page.getByRole('region', { name: 'Product images' })).toBeVisible()
  await expect(page.locator('.showcase-hero img')).toHaveAttribute('src', /^https:\/\//)
  await expect(page.locator('.showcase-gallery img').first()).toHaveAttribute('src', /^https:\/\//)
  await expect(page.getByRole('heading', { name: 'Engineering considerations' })).toHaveCount(0)
  await expect(page.locator('.showcase-gallery a')).toHaveCount(0)
  const enlarge = page.getByRole('button', { name: 'Enlarge Fishy Crush screenshot 1', exact: true })
  await enlarge.click()
  const viewer = page.getByRole('dialog', { name: 'Fishy Crush screenshot' })
  await expect(viewer).toBeVisible()
  await expect(viewer.locator('img')).toHaveAttribute('src', await page.locator('.showcase-gallery img').first().getAttribute('src'))
  await viewer.getByRole('button', { name: 'Close' }).click()
  await expect(viewer).toBeHidden()
  await page.getByRole('link', { name: 'Product privacy and legal information' }).click()
  await expect(page).toHaveURL(/\/fishy-crush-privacy-policy\/$/)
  await expect(page.locator('main a[href="/privacy-policy.html"]')).toBeVisible()
  await page.goto('/apps/')
  await expect(page.locator('.product-card[href="/projects/cashout.html"]')).toHaveCount(1)
  await page.locator('.product-card[href="/projects/cashout.html"]').click()
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://softwarestudio.co.uk/projects/cashout.html')
  await expect(page.getByRole('link', { name: 'View Google Play listing' })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=uk.softwarestudio.expense')
  await expect.poll(async () => {
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() || '{}')
    return [schema['@type'], schema.about?.name, schema.about?.genre]
  }).toEqual(['WebPage', 'CashOut mobile expense app', 'Finance'])
})

test('Booking Online white-label apps use client attribution and support', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173' ? route.continue() : route.abort())
  await page.goto('/apps/')
  await page.getByRole('button', { name: 'Reject all' }).click()
  const catalogue = page.getByRole('region', { name: 'Apps catalogue' })
  await catalogue.getByLabel('Filter by category').selectOption('Logistics and delivery')
  const variants = [{"slug":"bcn-driver-app-lite","package":"uk.co.bookingonline.bcnlite","id":"1527238487"},{"slug":"bcn-driver-app-pro","package":"uk.co.bookingonline.bcnpro","id":"1530942310"}]
  for (const variant of variants) {
    const card = catalogue.locator('.product-card[href="/apps/' + variant.slug + '.html"]')
    await expect(card).toContainText('Client project · Booking Online Ltd')
  }
  for (const variant of variants) {
    const path = '/apps/' + variant.slug + '.html'
    await page.goto(path)
    await expect(page.locator('main')).toContainText('white-label client project')
    await expect(page.getByRole('link', { name: 'View Google Play listing' })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=' + variant.package)
    await expect(page.getByRole('link', { name: 'View App Store listing' })).toHaveAttribute('href', 'https://apps.apple.com/gb/app/id' + variant.id)
    await expect(page.getByRole('link', { name: 'Product support', exact: true })).toHaveAttribute('href', 'mailto:app@bookingonline.co.uk')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://softwarestudio.co.uk' + path)
    await page.getByRole('link', { name: 'Product privacy and legal information' }).click()
    await expect(page).toHaveURL(new RegExp('/app-legal/' + variant.slug + '\\.html$'))
    await expect(page.locator('main a[href="https://data-protection.bookingonline.co.uk/"]')).toBeVisible()
    await expect(page.locator('main a[href="/privacy-policy.html"]')).toBeVisible()
  }
})


test('unverified showcases are removed but legacy legal addresses remain', async ({ request }) => {
  for (const path of ['/games/fruity-crush.html', '/apps/pak-road-services.html']) {
    expect((await request.get(path, { maxRedirects: 0 })).status()).toBe(404)
  }
  for (const path of ['/games/', '/apps/', '/work.html', '/application-legal.html', '/sitemap.xml']) {
    const html = await (await request.get(path)).text()
    expect(html).not.toContain('/games/fruity-crush.html')
    expect(html).not.toContain('/apps/pak-road-services.html')
  }
})
