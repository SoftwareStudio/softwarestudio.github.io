import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { join } from 'node:path'

const dist = 'docs/.vitepress/dist'
const read = name => readFileSync(join(dist, name), 'utf8')
const origin = process.env.SITE_ORIGIN || 'https://softwarestudio.github.io'
const live = process.env.AZURE_PREVIEW_BUILD !== 'true'
const sitemap = live ? read('sitemap.xml') : ''
assert.equal(existsSync(join(dist, 'sitemap.xml')), live, 'Check sitemap environment')
assert.equal(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'), live)
const titles = new Set()
const descriptions = new Set()
const pages = readdirSync(dist, { recursive: true }).filter(p => p.endsWith('.html'))
for (const file of pages) {
  const html = read(file)
  const index = live && file !== '404.html'
  assert.equal(html.includes('name="robots" content="noindex'), !index, file + ' robots')
  assert.equal(html.includes('rel="canonical"'), index, file + ' canonical')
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
    assert(sitemap.includes('<loc>' + url + '</loc>'), file + ' missing in sitemap')
    const entity = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? 'null')
    assert(entity?.['@type'], file + ' schema')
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
const dates = [...read('blog/index.html').matchAll(/<time datetime="([^"]+)"/g)].map(m => m[1])
assert.equal(dates.length, pages.filter(p => p.startsWith('blog/') && p !== 'blog/index.html').length)
assert.deepEqual(dates, [...dates].sort().reverse(), 'Blog order')
console.log('Verified ' + titles.size + ' content pages in ' + (live ? 'production' : 'preview') + ' mode')
