import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vitepress'

const origin = 'https://softwarestudio.github.io'
const isolatedPreview = process.env.AZURE_PREVIEW_BUILD === 'true'
const description = 'Software Studio is a UK-based software engineering consultancy specialising in software architecture, AI development supervision, code review and software debugging.'

export default defineConfig({
  lang: 'en-GB',
  title: 'Software Studio',
  description,
  head: [
    ['script', {}, `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`],
    ['script', { async: true, src: 'https://www.googletagmanager.com/gtm.js?id=GTM-KQSKRHDF' }],
    ['link', { rel: 'icon', href: '/logo.webp', type: 'image/webp' }],
    ['meta', { name: 'google-site-verification', content: '66ZKVFkpwTAhCbZ-gqHf1Fn8X5Z6ZSwR0ctZt4yHrE8' }],
    ['meta', { name: 'robots', content: 'noindex, nofollow' }],
    ['meta', { property: 'og:site_name', content: 'Software Studio' }],
    ['meta', { property: 'og:image', content: origin + '/logo.webp' }],
    ['meta', { name: 'twitter:card', content: 'summary' }]
  ],
  sitemap: isolatedPreview ? undefined : { hostname: origin },
  buildEnd({ outDir }) {
    const robots = 'User-agent: *\nAllow: /\n' + (isolatedPreview ? '' : `Sitemap: ${origin}/sitemap.xml\n`)
    writeFileSync(join(outDir, 'robots.txt'), robots)
  },
  transformHead({ pageData }) {
    if (pageData.isNotFound) return [['meta', { name: 'robots', content: 'noindex, nofollow' }]]
  },
  // Frontmatter head tags also update during client-side navigation.
  transformPageData(pageData) {
    if (pageData.isNotFound) return
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
    const url = origin + '/' + path
    const title = pageData.title ? pageData.title + ' | Software Studio' : 'Software Studio'
    const summary = pageData.description || description
    const head = pageData.frontmatter.head ??= []
    if (isolatedPreview) {
      head.push(['meta', { name: 'robots', content: 'noindex, nofollow' }])
    } else {
      head.push(['link', { rel: 'canonical', href: url }], ['meta', { property: 'og:url', content: url }])
    }
    head.push(
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: summary }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: summary }],
      ['meta', { name: 'twitter:image', content: origin + '/logo.webp' }]
    )
  },
  themeConfig: {
    isolatedPreview,
    whatsapp: 'https://wa.me/message/CAJ7IHEIPTUCO1',
    number: '+44 330 043 2703',
    services: {
      'Software architecture & design': '/architecture.html',
      'AI development supervision': '/supervision.html',
      'Code review & engineering assurance': '/code-review.html',
      'Debugging & recovery': '/debugging.html'
    },
    nav: { 'How we work': '/#process', 'Our work': '/work.html', About: '/about.html' }
  }
})
