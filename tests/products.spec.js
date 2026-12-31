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
  const cards = page.locator('.product-card')
  expect(await cards.count()).toBeGreaterThanOrEqual(20)
  await page.getByLabel('Filter by category').selectOption('Casual and puzzle')
  await expect(cards.filter({ hasText: 'Match Dinos' })).toHaveCount(0)
  await cards.filter({ hasText: 'Fruity Crush' }).click()
  await expect(page.locator('.product-details')).toContainText('Historical product')
  await expect(page.locator('.product-details .product-links a')).toHaveCount(0)
  await page.getByRole('link', { name: 'Product privacy and legal information' }).click()
  await expect(page).toHaveURL(/\/fruity-crush-privacy-policy\/$/)
  await expect(page.locator('main a[href="/privacy-policy.html"]')).toBeVisible()
  await page.goto('/apps/')
  await expect(page.locator('.product-card[href="/projects/cashout.html"]')).toHaveCount(1)
  await page.locator('.product-card[href="/projects/cashout.html"]').click()
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://softwarestudio.co.uk/projects/cashout.html')
  await expect(page.getByRole('link', { name: 'View Google Play listing' })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=uk.softwarestudio.expense')
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
  expect(schema['@type']).toBe('SoftwareApplication')
})
