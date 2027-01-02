<script setup lang="ts">
import { computed, onMounted, onUnmounted, type Component } from 'vue'
import { syncThemeMode } from './appearance'
import { useData } from 'vitepress'
import { ArrowRight, ArrowUpRight, ArrowLeft, Blocks, Smartphone, Cloud, Workflow, RefreshCw, FileSearch, Sheet, GraduationCap } from '@lucide/vue'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'
import PrivacyControls from './PrivacyControls.vue'
import Stack from './Stack.vue'
import ProductDetails from './ProductDetails.vue'
import ProductShowcase from './ProductShowcase.vue'
const { page, frontmatter: fm, theme } = useData()
let media: MediaQueryList | undefined
onMounted(() => {
  media = matchMedia('(prefers-color-scheme: dark)')
  syncThemeMode()
  media.addEventListener('change', syncThemeMode)
  window.addEventListener('storage', syncThemeMode)
})
onUnmounted(() => {
  media?.removeEventListener('change', syncThemeMode)
  window.removeEventListener('storage', syncThemeMode)
})
const icons: Record<string, Component> = { Blocks, Smartphone, Cloud, Workflow, RefreshCw, FileSearch, Sheet, GraduationCap }
const back = computed(() => {
  const [section, file] = page.value.relativePath.split('/')
  if (file && file !== 'index.md' && ['blog', 'projects', 'industries', 'apps', 'games'].includes(section))
    return { url: '/' + section + '/', label: 'All ' + (section === 'blog' ? 'articles' : section) }
  if (section === 'services') return { url: '/#services', label: 'All services' }
  return { url: '/', label: 'Software Studio' }
})
</script>

<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <SiteHeader/>
  <main id="main-content" v-if="page.isNotFound" class="wrap article">
    <h1>Page not found</h1><a href="/">Back to the studio</a>
  </main>
  <main id="main-content" v-else-if="fm.home">
    <section class="wrap hero">
      <div>
        <div class="label"><i/><a href="/manchester/">{{ fm.label }}</a></div>
        <h1>{{ fm.heroTitle }} <em>{{ fm.highlight }}</em></h1>
        <p>{{ fm.intro }}</p>
        <div class="actions">
          <a href="/contact/" class="button green">{{ fm.action }} <ArrowUpRight/></a>
          <a class="textLink" href="/projects/">{{ fm.sample }} <ArrowRight/></a>
        </div>
      </div>
      <Stack/>
    </section>
    <section id="services"><div class="wrap">
      <div class="label"><i/>Our services</div>
      <h2>{{ fm.servicesTitle }}</h2>
      <div class="row md:row-cols-2 lg:row-cols-3 service-grid">
        <a v-for="item in fm.services" :key="item.link" :href="item.link">
          <component :is="icons[item.icon] || Blocks" class="symbol"/><ArrowUpRight class="corner"/>
          <h3>{{ item.name }}</h3><p>{{ item.text }}</p>
        </a>
      </div>
      <p class="more">Engineering support &nbsp;
        <a href="/architecture.html">System design</a> · <a href="/supervision.html">AI supervision</a> ·
        <a href="/code-review.html">Code review</a> · <a href="/debugging.html">Debugging</a>
      </p>
    </div></section>
    <Content/>
  </main>
  <main id="main-content" v-else class="wrap article" :class="{ collection: fm.collection }">
    <a class="textLink" :href="back.url"><ArrowLeft/> {{ back.label }}</a>
    <article>
      <div v-if="fm.date" class="byline">
        <time :datetime="fm.date">{{ fm.date }}</time> · Software Studio · {{ fm.topic }}
      </div>
      <Content/>
      <ProductShowcase v-if="fm.productType"/>
      <ProductDetails v-if="fm.productType"/>
      <aside v-if="!fm.collection && page.relativePath !== 'contact/index.md' && !fm.legal && !fm.settings" class="next-action">
        <template v-if="fm.enquiry">
          <strong>{{ fm.enquiry }}</strong>
          <div class="enquiry-links">
            <a class="button green" :href="theme.whatsapp" data-enquiry-channel="whatsapp">Message us on WhatsApp</a>
            <a href="/contact/" data-enquiry-channel="contact">Other contact options</a>
          </div>
        </template>
        <template v-else>
          <strong>Have a similar project in mind?</strong>
          <a href="/contact/">Discuss it with an engineer →</a>
        </template>
      </aside>
    </article>
  </main>
  <SiteFooter/>
  <PrivacyControls/>
</template>
