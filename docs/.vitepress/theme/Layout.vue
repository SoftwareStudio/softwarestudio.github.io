<script setup>
import { useData } from 'vitepress'
import { ref } from 'vue'
import { ArrowUpRight, ArrowRight, Menu, X, ScanSearch, Bug, GitPullRequest, Blocks, MessageCircle, ArrowLeft } from '@lucide/vue'
import Stack from './Stack.vue'
import EngineeringInsights from './EngineeringInsights.vue'
const { theme, page, frontmatter: fm } = useData()
const open = ref(false)
const servicesMenu = ref(null)
const icons = { '/architecture.html': Blocks, '/supervision.html': GitPullRequest, '/code-review.html': ScanSearch, '/debugging.html': Bug }
function closeNavigation() {
  open.value = false
  if (servicesMenu.value) servicesMenu.value.open = false
}
</script>
<template>
<header @keydown.esc="closeNavigation">
  <div class="wrap bar" @click="e => e.target.closest('a') && closeNavigation()">
    <a class="brand" href="/"><img src="/logo.webp" width="37" height="37" alt="">Software Studio</a>
    <nav :class="{open}" aria-label="Main navigation">
      <details ref="servicesMenu" class="services-menu">
        <summary>Engineering services</summary>
        <div class="services-dropdown">
          <a href="/#services">All engineering services</a>
          <a v-for="(url,label) in theme.services" :key="label" :href="url">{{ label }}</a>
        </div>
      </details>
      <a v-for="(url,label) in theme.nav" :key="label" :href="url">{{ label }}</a>
    </nav>
    <a class="button contact-button" :href="theme.isolatedPreview ? undefined : theme.whatsapp" :aria-disabled="theme.isolatedPreview ? 'true' : undefined" :role="theme.isolatedPreview ? 'link' : undefined" aria-label="Talk to an engineer on WhatsApp"><span class="contact-desktop">Talk to an engineer</span><span class="contact-mobile">WhatsApp</span> <ArrowUpRight/></a>
    <button @click="open=!open" :aria-expanded="open" aria-label="Navigation"><component :is="open ? X : Menu"/></button>
  </div>
</header>
<main v-if="page.isNotFound" class="wrap article"><h1>Page not found</h1><a href="/">Back to the studio</a></main>
<main v-else-if="fm.home">
  <section class="wrap hero">
    <div>
      <div class="label"><i/>{{ fm.label }}</div>
      <h1>{{ fm.heroTitle }}<br>{{ fm.second }} <em>{{ fm.highlight }}</em></h1>
      <p>{{ fm.intro }}</p>
      <div class="actions"><a class="button green" :href="theme.isolatedPreview ? undefined : theme.whatsapp" :aria-disabled="theme.isolatedPreview ? 'true' : undefined" :role="theme.isolatedPreview ? 'link' : undefined">{{ fm.action }} <ArrowUpRight/></a>
      <a class="textLink" href="/review.html">{{ fm.sample }} <ArrowRight/></a></div>
    </div>
    <Stack/>
  </section>
  <section id="services"><div class="wrap">
    <div class="label"><i/>Our services</div>
    <h2>{{ fm.servicesTitle }}</h2>
    <div class="cards">
      <a v-for="item in fm.services" :key="item.link" :href="item.link">
        <component :is="icons[item.link] || Blocks" class="symbol"/><ArrowUpRight class="corner"/>
        <h3>{{ item.name }}</h3><p>{{ item.text }}</p>
      </a>
    </div>
  </div></section>
  <section class="wrap process" id="process">
    <div><div class="label"><i/>Our process</div><h2>How we work</h2><a class="textLink" href="/work.html">Explore our work <ArrowRight/></a></div>
    <Content/>
  </section>
  <EngineeringInsights/>
</main>
<main v-else class="wrap article">
  <a class="textLink" href="/#services"><ArrowLeft/> All services</a>
  <Content/>
</main>
<footer><div class="wrap">
  <div><div class="label">Manchester, UK</div><h2>Talk to an engineer</h2>
    <a :href="theme.isolatedPreview ? undefined : theme.whatsapp" :aria-disabled="theme.isolatedPreview ? 'true' : undefined" :role="theme.isolatedPreview ? 'link' : undefined" class="button"><MessageCircle/> WhatsApp {{ theme.number }} <ArrowUpRight/></a>
  </div>
  <a :href="theme.isolatedPreview ? undefined : theme.whatsapp" :aria-disabled="theme.isolatedPreview ? 'true' : undefined" :role="theme.isolatedPreview ? 'link' : undefined" class="qr"><img :src="theme.isolatedPreview ? '/preview-qr.svg' : '/whatsapp.svg'" width="128" :alt="theme.isolatedPreview ? 'Preview only — QR code disabled' : 'Scan to message Software Studio on WhatsApp'"></a>
  <div class="end"><a href="/">© Software Studio</a><a href="/review.html">Sample review</a><a href="/about.html">About us</a></div>
</div></footer>
</template>
