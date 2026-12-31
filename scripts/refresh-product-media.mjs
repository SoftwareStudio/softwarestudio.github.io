// Network enrichment for official store artwork. Existing reviewed URLs are
// retained on transient failures. No store text or markup is inserted into the site.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const path = 'docs/.vitepress/theme/store-media.json'
const media = JSON.parse(readFileSync(path, 'utf8'))
const allowed = value => typeof value === 'string' && /^https:\/\/(?:[a-z0-9-]+\.mzstatic\.com|play-lh\.googleusercontent\.com)\//.test(value)
const readField = (text, key) => text.match(new RegExp('^' + key + ':\\s*"?([^"\\n]+)"?$', 'm'))?.[1]?.trim()
const files = ['apps', 'games'].flatMap(dir => readdirSync('docs/' + dir).filter(name => name.endsWith('.md')).map(name => 'docs/' + dir + '/' + name)).concat('docs/projects/cashout.md')
const rows = files.map(file => {
  const text = readFileSync(file, 'utf8')
  return { slug: readField(text, 'productSlug'), id: readField(text, 'appleAppId'), android: readField(text, 'androidPackage') }
}).filter(row => row.slug)
async function apple(id) {
  for (const country of ['gb', 'us', 'ie']) {
    try {
      const response = await fetch('https://itunes.apple.com/lookup?id=' + encodeURIComponent(id) + '&country=' + country + '&entity=software', { signal: AbortSignal.timeout(7000) })
      if (!response.ok) continue
      const json = await response.json()
      const app = json.results?.find(item => String(item.trackId) === id && [item.sellerName, item.artistName].some(name => /^(Subhani Brothers Ltd\.?|Booking Online(?: Ltd\.?)?|Apploft\.co\.uk)$/i.test(name || '')))
      if (!app) continue
      const icon = [app.artworkUrl512, app.artworkUrl100, app.artworkUrl60].find(allowed)
      const screenshots = [...(app.screenshotUrls || []), ...(app.ipadScreenshotUrls || [])].filter(allowed)
      return { icon, screenshots }
    } catch { /* retain verified seed */ }
  }
  return {}
}
async function google(id) {
  try {
    const response = await fetch('https://play.google.com/store/apps/details?id=' + encodeURIComponent(id) + '&hl=en&gl=GB', { signal: AbortSignal.timeout(10000), headers: { 'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'en-GB,en;q=0.9' } })
    if (!response.ok) return {}
    const html = await response.text()
    const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)=["']([^"']*)["']/g)].map(m => [m[1], m[2].replaceAll('&amp;', '&')]))
    const meta = [...html.matchAll(/<meta\b[^>]*>/gi)].map(m => attributes(m[0]))
    const icon = meta.find(m => m.property === 'og:image')?.content
    const screenshots = [...html.matchAll(/<img\b[^>]*>/gi)].map(m => attributes(m[0])).filter(img => /screenshot/i.test(img.alt || '')).map(img => img['data-src'] || img.src).filter(allowed)
    return { icon: allowed(icon) ? icon : undefined, screenshots }
  } catch { return {} }
}
for (let i = 0; i < rows.length; i += 4) {
  await Promise.all(rows.slice(i, i + 4).map(async row => {
    const previous = media[row.slug] || {}
    const play = row.android ? await google(row.android) : {}
    const ios = row.id && ((!previous.icon && !play.icon) || (play.screenshots?.length || 0) < 2) ? await apple(row.id) : {}
    const icon = [play.icon, ios.icon, previous.icon].find(allowed)
    const screenshots = [...new Set([...(play.screenshots || []), ...(ios.screenshots || []), ...(previous.screenshots || [])].filter(allowed))].slice(0, 6)
    if (!icon) console.warn('No official artwork resolved for ' + row.slug + '; no substitute image will be used.')
    media[row.slug] = { icon, screenshots }
    console.log(row.slug + ': ' + (icon ? 'artwork' : 'no artwork') + ', ' + screenshots.length + ' screenshots')
  }))
}
writeFileSync(path, JSON.stringify(media, null, 2) + '\n')
