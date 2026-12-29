<script setup>
import { useData } from 'vitepress'
import { ArrowRight, ArrowUpRight, ScanSearch, Bug, GitPullRequest, Blocks, ArrowLeft } from '@lucide/vue'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'
import ContactCta from './ContactCta.vue'
import ChatWidget from './ChatWidget.vue'
import Stack from './Stack.vue'
import EngineeringInsights from './EngineeringInsights.vue'
const { page, frontmatter: fm } = useData()
const icons = { '/architecture.html': Blocks, '/supervision.html': GitPullRequest, '/code-review.html': ScanSearch, '/debugging.html': Bug }
</script>
<template>
<a class="skip-link" href="#main-content">Skip to content</a>
<SiteHeader/>
<main id="main-content" v-if="page.isNotFound" class="wrap article"><h1>Page not found</h1><a href="/">Back to the studio</a></main>
<main id="main-content" v-else-if="fm.home">
  <section class="wrap hero">
    <div>
      <div class="label"><i/>{{ fm.label }}</div>
      <h1>{{ fm.heroTitle }}<br>{{ fm.second }} <em>{{ fm.highlight }}</em></h1>
      <p>{{ fm.intro }}</p>
      <div class="actions"><ContactCta class="green">{{ fm.action }} <ArrowUpRight/></ContactCta>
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
<main id="main-content" v-else class="wrap article">
  <a class="textLink" href="/#services"><ArrowLeft/> All services</a>
  <Content/>
</main>
<SiteFooter/>
<ChatWidget/>
</template>
