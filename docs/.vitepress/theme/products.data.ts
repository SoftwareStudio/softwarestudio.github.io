import { createContentLoader } from 'vitepress'
import { readFileSync } from 'node:fs'
const media = JSON.parse(readFileSync('docs/.vitepress/theme/store-media.json', 'utf8')) as Record<string, { icon?: string; screenshots?: string[] }>
const allowed = (value: unknown): value is string => typeof value === 'string' && /^https:\/\/(?:[a-z0-9-]+\.mzstatic\.com|play-lh\.googleusercontent\.com)\//.test(value)
export interface Product {
  title: string
  description: string
  url: string
  kind: 'app' | 'game'
  category: string
  status: 'listed' | 'historical'
  privacyPath: string
  clientName?: string
  icon?: string
  screenshots: string[]
}
export declare const data: Product[]
export default createContentLoader(['apps/*.md', 'games/*.md', 'projects/cashout.md'], {
  transform(pages) {
    const identifiers = new Set<string>()
    const slugs = new Set<string>()
    const policies = new Set<string>()
    const products: Product[] = []
    for (const { url, frontmatter: fm } of pages) {
      if (url.endsWith('/')) continue
      if (!fm.title || !fm.description || !fm.category || !fm.productSlug ||
          !['app', 'game'].includes(fm.productType) || !['listed', 'historical'].includes(fm.productStatus) ||
          typeof fm.privacyPath !== 'string' || !/^\/(?:[a-z0-9-]+\/|app-legal\/[a-z0-9-]+\.html)$/.test(fm.privacyPath))
        throw new Error('Incomplete product metadata: ' + url)
      if (fm.clientName && (typeof fm.clientName !== 'string' || !fm.clientName.trim() || typeof fm.supportEmail !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fm.supportEmail)))
        throw new Error('Missing client attribution or support address: ' + url)
      if (slugs.has(fm.productSlug)) throw new Error('Duplicate product slug: ' + fm.productSlug)
      if (policies.has(fm.privacyPath)) throw new Error('Duplicate product policy: ' + fm.privacyPath)
      slugs.add(fm.productSlug)
      policies.add(fm.privacyPath)
      for (const [value, pattern, platform] of [[fm.androidPackage, /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/, 'android'], [fm.appleAppId, /^\d+$/, 'apple']] as const) {
        if (!value) continue
        if (typeof value !== 'string' || !pattern.test(value)) throw new Error('Invalid store identifier: ' + url)
        const key = platform + ':' + value
        if (identifiers.has(key)) throw new Error('Duplicate store identifier: ' + key)
        identifiers.add(key)
      }
      if (fm.productStatus === 'listed' && !fm.androidPackage && !fm.appleAppId) throw new Error('Missing store identifier: ' + url)
      const artwork = media[fm.productSlug] ?? {}
      products.push({ icon: allowed(artwork.icon) ? artwork.icon : undefined, screenshots: (artwork.screenshots ?? []).filter(allowed).slice(0, 6), url, title: fm.title, description: fm.description, kind: fm.productType, category: fm.category, status: fm.productStatus, privacyPath: fm.privacyPath, ...(fm.clientName ? { clientName: fm.clientName } : {}) })
    }
    return products.sort((a, b) => a.title.localeCompare(b.title, 'en-GB'))
  }
})
