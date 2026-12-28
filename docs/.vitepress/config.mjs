import { defineConfig } from 'vitepress'

const description = 'Software Studio is a UK-based software engineering consultancy specialising in software architecture, AI development supervision, code review and software debugging.'

export default defineConfig({
  lang: 'en-GB',
  title: 'Software Studio',
  description,
  head: [
    ['link', { rel: 'icon', href: '/logo.webp', type: 'image/webp' }],
    ['meta', { name: 'robots', content: 'noindex, nofollow' }],
    ['meta', { property: 'og:site_name', content: 'Software Studio' }],
    ['meta', { property: 'og:image', content: 'https://softwarestudio.github.io/logo.webp' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    // Isolated previews must not connect to live support channels.
    ...(process.env.ISOLATED_PREVIEW === 'true' ? [] : [
      ['script', { src: 'https://code.jivosite.com/widget/36P0LkvpSF', async: '' }]
    ])
  ],
  transformHead({ pageData }) {
    const title = pageData.title ? pageData.title + ' | Software Studio' : 'Software Studio'
    const summary = pageData.description || description
    return [
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: summary }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: summary }],
      ['meta', { name: 'twitter:image', content: 'https://softwarestudio.github.io/logo.webp' }]
    ]
  },
  themeConfig: {
    isolatedPreview: process.env.ISOLATED_PREVIEW === 'true',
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
