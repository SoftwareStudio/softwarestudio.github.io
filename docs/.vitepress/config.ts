import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfigWithTheme, type HeadConfig } from 'vitepress'

const isolatedPreview = process.env.AZURE_PREVIEW_BUILD === 'true'
const origin = process.env.SITE_ORIGIN || 'https://softwarestudio.github.io'
if (!['https://softwarestudio.github.io', 'https://softwarestudio.co.uk'].includes(origin))
  throw new Error('Unexpected SITE_ORIGIN. Use a supported HTTPS origin without a trailing slash.')
const production = !isolatedPreview
const description = 'Manchester software engineers building bespoke business software, mobile apps and cloud integrations for UK and US teams.'
const name = 'Software Studio'

// Only production traffic should reach the live Google Analytics property.
const tags: HeadConfig[] = isolatedPreview ? [] : [
    ['script', {}, `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`],
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtm.js?id=GTM-KQSKRHDF' }],
]

interface StudioTheme {
  isolatedPreview: boolean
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
  head: [
    ...tags,
    ['meta', { name: 'google-site-verification', content: '66ZKVFkpwTAhCbZ-gqHf1Fn8X5Z6ZSwR0ctZt4yHrE8' }],
    ['link', { rel: 'icon', href: '/logo.webp', type: 'image/webp' }],
    ['meta', { property: 'og:site_name', content: name }],
    ['meta', { name: 'twitter:card', content: 'summary' }]
  ],
  sitemap: production ? { hostname: origin } : undefined,
  buildEnd({ outDir }) {
    const robots = 'User-agent: *\nAllow: /\n' + (production ? `Sitemap: ${origin}/sitemap.xml\n` : '')
    writeFileSync(join(outDir, 'robots.txt'), robots)
  },
  transformHead({ pageData }) {
    if (pageData.isNotFound) return [['meta', { name: 'robots', content: 'noindex, nofollow' }]]
  },
  // VitePress carries frontmatter head tags through client-side navigation.
  transformPageData(page) {
    if (page.isNotFound) return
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
    if (!production || path === '/404.html') {
      head.push(['meta', { name: 'robots', content: 'noindex, nofollow' }])
      return
    }
    const url = origin + path
    const studio = { '@type': 'Organization', name, url: origin + '/', logo: origin + '/logo.webp' }
    const entity = post
      ? { '@type': 'BlogPosting', headline: page.title, datePublished: page.frontmatter.date,
          author: studio, publisher: studio, mainEntityOfPage: url, description: summary }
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
    isolatedPreview,
    whatsapp: 'https://wa.me/message/CAJ7IHEIPTUCO1',
    number: '+44 330 043 2703',
    services: {
      'Bespoke software': '/services/bespoke-software.html',
      'Mobile apps': '/services/mobile-apps.html',
      'Cloud architecture': '/services/cloud-architecture.html',
      'Legacy modernisation': '/services/legacy-modernisation.html',
      'Workflow automation': '/services/workflow-automation.html',
      'Software architecture': '/architecture.html',
      'AI development supervision': '/supervision.html',
      'Code review': '/code-review.html',
      'Debugging & recovery': '/debugging.html'
    },
    nav: { Industries: '/industries/', Projects: '/projects/', Blog: '/blog/', About: '/about.html' }
  }
})
