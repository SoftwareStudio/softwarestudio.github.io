import { defineConfig } from 'vitepress'
export default defineConfig({
  lang: 'en-GB',
  title: 'Software Studio',
  description: 'Senior engineering oversight for AI-assisted software development in Manchester, UK.',
  head: [
    ['link', { rel: 'icon', href: '/mark.svg' }],
    ['meta', { name: 'robots', content: 'noindex, nofollow' }]
  ],
  themeConfig: {
    whatsapp: 'https://wa.me/message/CAJ7IHEIPTUCO1',
    number: '+44 330 043 2703',
    nav: { Services: '/#services', 'How we work': '/#process', 'Our work': '/work.html', About: '/about.html' }
  }
})
