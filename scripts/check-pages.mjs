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
const incoming = new Map()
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
  // Count rendered characters rather than the length of HTML entities such as &amp;.
  const displayTitle = title.replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, 'x')
  assert(displayTitle.length <= 65, file + ' long title: ' + title)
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
    if (html.includes('class="product-details"')) {
      assert.equal(entity['@type'], 'WebPage', file + ' portfolio schema')
      assert(entity.about?.name && entity.about.genre, file + ' missing product subject')
    }
    if (file.startsWith('blog/') && file !== 'blog/index.html') {
      assert.equal(entity['@type'], 'BlogPosting')
      assert.equal(entity.mainEntityOfPage, url)
      assert(html.includes('datetime="' + entity.datePublished + '"'))
    }
  }
  for (const [, href, content] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*>(.*?)<\/a>/gs)) {
    const text = content.replace(/<[^>]+>|&(?:#8203|#x200b|nbsp);|\u200b/gi, '').trim()
    assert(text, file + ' empty link ' + href)
    assert(!/<img\b/.test(content) || !/^https:\/\/(?:[a-z0-9-]+\.mzstatic\.com|play-lh\.googleusercontent\.com)\//i.test(href), file + ' screenshot used as a page link')
    const link = new URL(href, origin + '/' + file)
    if (link.origin !== origin) continue
    const target = origin + link.pathname
    if (target !== origin + '/' + file.replace(/(^|\/)index\.html$/, '$1')) {
      if (!incoming.has(target)) incoming.set(target, new Set())
      incoming.get(target).add(file)
    }
    const path = decodeURIComponent(link.pathname).replace(/\/$/, '/index.html')
    assert(existsSync(join(dist, path)), file + ' broken link ' + href)
  }
}
for (const url of expectedUrls) {
  assert(incoming.has(url), 'Orphaned page ' + url)
  if (url.startsWith(origin + '/industries/')) assert(incoming.get(url).size >= 2, 'Needs another referring page: ' + url)
}
const directory = read('llms.txt')
assert(directory.startsWith('# Software Studio'), 'Missing llms.txt heading')
for (const [, url] of directory.matchAll(/\]\(([^)]+)\)/g)) {
  assert(sitemapUrls.includes(url), 'Unknown llms.txt destination ' + url)
}
assert.deepEqual([...sitemapUrls].sort(), expectedUrls.sort(), 'Sitemap must contain exactly the canonical content URLs')
const dates = [...read('blog/index.html').matchAll(/<time datetime="([^"]+)"/g)].map(m => m[1])
assert.equal(dates.length, pages.filter(p => p.startsWith('blog/') && p !== 'blog/index.html').length)
assert.deepEqual(dates, [...dates].sort().reverse(), 'Blog order')
console.log('Verified ' + titles.size + ' content pages for ' + origin)
