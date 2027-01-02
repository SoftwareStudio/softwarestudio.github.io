import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfigWithTheme, type HeadConfig } from 'vitepress'

const origin = 'https://softwarestudio.co.uk'
if (process.env.SITE_ORIGIN && process.env.SITE_ORIGIN !== origin)
  throw new Error('Unexpected SITE_ORIGIN. The primary origin is https://softwarestudio.co.uk (without a trailing slash).')
const description = 'Manchester software engineers building bespoke business software, mobile apps and cloud integrations for UK and US teams.'
const name = 'Software Studio'


interface StudioTheme {
  whatsapp: string
  number: string
  services: Record<string, string>
  nav: Record<string, string>
}

export default defineConfigWithTheme<StudioTheme>({
  lang: 'en-GB',
  title: name,
  description,
  srcExclude: ['**/_drafts/**'],
  appearance: false,
  // Preserve fragment IDs for shared links without VitePress's empty permalink anchors.
  markdown: { anchor: { permalink: undefined } },
  head: [
    ['script', {}, `var mode = 'auto'; try { mode = localStorage.getItem('vitepress-theme-appearance') || 'auto'; } catch {} document.documentElement.classList.toggle('dark', mode === 'dark' || (mode !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)); try { var p = JSON.parse(localStorage.getItem('studio-appearance-v1') || '{}'); if (['large','larger'].includes(p.size)) document.documentElement.dataset.studioSize = p.size; if (p.contrast === 'high') document.documentElement.dataset.studioContrast = 'high'; if (['blue','violet'].includes(p.colour)) document.documentElement.dataset.studioColour = p.colour; } catch {}`],
    ['meta', { name: 'google-site-verification', content: '66ZKVFkpwTAhCbZ-gqHf1Fn8X5Z6ZSwR0ctZt4yHrE8' }],
    ['link', { rel: 'icon', href: '/logo.webp', type: 'image/webp' }],
    ['meta', { property: 'og:site_name', content: name }],
    ['meta', { name: 'twitter:card', content: 'summary' }]
  ],
  sitemap: { hostname: origin },
  buildEnd({ outDir }) {
    const robots = `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    writeFileSync(join(outDir, 'robots.txt'), robots)
  },
  transformHead({ pageData }) {
    if (pageData.isNotFound) return [['meta', { name: 'robots', content: 'noindex, nofollow' }]]
  },
  // VitePress carries frontmatter head tags through client-side navigation.
  transformPageData(page) {
    if (page.isNotFound) return
    const headline = page.title
    if (page.frontmatter.seoTitle) page.title = page.frontmatter.seoTitle
    const title = page.title ? page.title + ' | ' + name : name
    const summary = page.description || description
    const path = '/' + page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
    const post = path.startsWith('/blog/') && path !== '/blog/'
    const head: HeadConfig[] = [
      ...(page.frontmatter.head ?? []),
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: summary }],
      ['meta', { property: 'og:type', content: post ? 'article' : 'website' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: summary }]
    ]
    page.frontmatter.head = head
    if (path === '/404.html') {
      head.push(['meta', { name: 'robots', content: 'noindex, nofollow' }])
      return
    }
    const url = origin + path
    const studio = {
      '@type': 'Organization', '@id': origin + '/#studio', name,
      url: origin + '/', logo: origin + '/logo.webp',
      address: {
        '@type': 'PostalAddress', streetAddress: '7 Avon Road',
        addressLocality: 'Manchester', postalCode: 'M19 1HP', addressCountry: 'GB'
      }
    }
    const region = path === '/manchester/' ? 'Greater Manchester' : path === '/us/' ? 'United States' : null
    const entity = post
      ? { '@type': 'BlogPosting', headline, datePublished: page.frontmatter.date,
          author: studio, publisher: { '@id': studio['@id'] }, mainEntityOfPage: url, description: summary }
      : region
        ? { '@type': 'WebPage', name: page.title, url, description: summary,
            mainEntity: { '@type': 'Service', name: headline, areaServed: region, provider: studio } }
      // Portfolio entries have no verified offer prices or review data for app rich results.
      : page.frontmatter.productType
        ? { '@type': 'WebPage', name: page.title, url, description: summary,
            about: { '@type': 'CreativeWork', name: page.title, genre: page.frontmatter.category } }
      : path === '/' ? studio : { '@type': 'WebPage', name: page.title, url, description: summary }
    head.push(
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: origin + '/logo.webp' }],
      ['meta', { name: 'twitter:image', content: origin + '/logo.webp' }],
      ['script', { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', ...entity }).replaceAll('<', '\\u003c')]
    )
    return
  },
  themeConfig: {
    whatsapp: 'https://wa.me/message/CAJ7IHEIPTUCO1',
    number: '+44 330 043 2703',
    services: {
      'Bespoke software': '/services/bespoke-software.html',
      'Mobile apps': '/services/mobile-apps.html',
      'Cloud architecture': '/services/cloud-architecture.html',
      'Legacy modernisation': '/services/legacy-modernisation.html',
      'Legacy software support': '/services/legacy-software-support.html',
      '.NET development': '/services/dotnet-development.html',
      'API integration': '/services/api-integration.html',
      'Software audits': '/services/software-audit.html',
      'Workflow automation': '/services/workflow-automation.html',
      'Replace Excel': '/services/replace-excel.html',
      'AI training for teams': '/services/ai-training.html',
      'Software architecture': '/architecture.html',
      'AI development supervision': '/supervision.html',
      'Code review': '/code-review.html',
      'Debugging & recovery': '/debugging.html',
      'Google Business Profile': '/services/business-listings.html'
    },
    nav: { Industries: '/industries/', Projects: '/projects/', Blog: '/blog/' }
  }
})
