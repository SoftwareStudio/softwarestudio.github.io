import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { join } from 'node:path'

const dist = 'docs/.vitepress/dist'
const read = name => readFileSync(join(dist, name), 'utf8')
// Independent production expectation: do not derive this from the build environment.
const origin = 'https://softwarestudio.co.uk'
assert(!process.env.SITE_ORIGIN || process.env.SITE_ORIGIN === origin, 'Unexpected SITE_ORIGIN')
const sitemap = read('sitemap.xml')
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Duplicate sitemap URL')
assert(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'))
const titles = new Set()
const descriptions = new Set()
const pages = readdirSync(dist, { recursive: true }).filter(p => p.endsWith('.html'))
const expectedUrls = []
for (const file of pages) {
  const html = read(file)
  const index = file !== '404.html'
  assert.equal(html.includes('name="robots" content="noindex'), !index, file + ' robots')
  assert.equal([...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/g)].length, index ? 1 : 0, file + ' canonical count')
  if (file === '404.html') continue
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, file + ' heading')
  const title = html.match(/<title>(.+?)<\/title>/)?.[1]
  const description = html.match(/name="description" content="([^"]+)"/)?.[1]
  assert(title && !titles.has(title), file + ' missing or repeated title')
  assert(description && !descriptions.has(description), file + ' missing or repeated description')
  titles.add(title)
  descriptions.add(description)
  if (index) {
    const url = origin + '/' + file.replace(/(^|\/)index\.html$/, '$1')
    assert(html.includes('rel="canonical" href="' + url + '"'), file + ' wrong canonical')
    expectedUrls.push(url)
    assert(sitemapUrls.includes(url), file + ' missing in sitemap')
    assert(html.includes('property="og:url" content="' + url + '"'), file + ' wrong og:url')
    const entity = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? 'null')
    assert(entity?.['@type'], file + ' schema')
    if (entity['@type'] !== 'BlogPosting') assert.equal(entity.url, url, file + ' schema URL')
    if (file.startsWith('blog/') && file !== 'blog/index.html') {
      assert.equal(entity['@type'], 'BlogPosting')
      assert.equal(entity.mainEntityOfPage, url)
      assert(html.includes('datetime="' + entity.datePublished + '"'))
    }
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const link = new URL(href, origin + '/' + file)
    if (link.origin !== origin) continue
    const path = decodeURIComponent(link.pathname).replace(/\/$/, '/index.html')
    assert(existsSync(join(dist, path)), file + ' broken link ' + href)
  }
}
assert.deepEqual([...sitemapUrls].sort(), expectedUrls.sort(), 'Sitemap must contain exactly the canonical content URLs')
const dates = [...read('blog/index.html').matchAll(/<time datetime="([^"]+)"/g)].map(m => m[1])
assert.equal(dates.length, pages.filter(p => p.startsWith('blog/') && p !== 'blog/index.html').length)
assert.deepEqual(dates, [...dates].sort().reverse(), 'Blog order')
console.log('Verified ' + titles.size + ' content pages for ' + origin)
