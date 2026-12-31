<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { data } from './products.data'
const { frontmatter: fm, page } = useData()
const url = computed(() => '/' + page.value.relativePath.replace(/\.md$/, '.html'))
const related = computed(() => data.filter(product => product.url !== url.value && product.kind === fm.value.productType && product.category === fm.value.category).slice(0, 3))
const android = computed(() => fm.value.androidPackage ? 'https://play.google.com/store/apps/details?id=' + encodeURIComponent(fm.value.androidPackage) : '')
const apple = computed(() => fm.value.appleAppId ? 'https://apps.apple.com/gb/app/id' + encodeURIComponent(fm.value.appleAppId) : '')
</script>

<template>
  <section class="product-details" aria-label="Product availability and support">
    <h2>Availability and support</h2>
    <p v-if="fm.productStatus === 'historical'">Historical product. Current store availability is not confirmed.</p>
    <template v-else>
      <p>Store listings were recorded in our catalogue review. Availability and features may vary by country and release.</p>
      <p v-if="fm.appleCatalogueOnly">We could not confirm a direct UK App Store listing for this game. Check the publisher’s catalogue for currently available titles.</p>
      <div class="product-links">
        <a v-if="android" :href="android" class="button">View Google Play listing</a>
        <a v-if="fm.appleCatalogueOnly" href="https://apps.apple.com/gb/developer/apploft-co-uk/id474356202" class="button">Browse Apploft’s App Store catalogue</a>
        <a v-else-if="apple" :href="apple" class="button">View App Store listing</a>
      </div>
    </template>
    <p><a :href="fm.privacyPath">Product privacy and legal information</a> · <a :href="'mailto:' + (fm.supportEmail || 'farrukh@softwarestudio.co.uk')">Product support</a></p>
    <template v-if="related.length">
      <h2>Related products</h2>
      <ul><li v-for="product in related" :key="product.url"><a :href="product.url">{{ product.title }}</a></li></ul>
    </template>
    <p><a :href="fm.productType === 'game' ? '/games/' : '/apps/'">Browse {{ fm.productType === 'game' ? 'games' : 'mobile apps' }}</a></p>
  </section>
</template>

<style scoped>
.product-details { border-top: 1px solid var(--line); margin-top: 40px; }
.product-links { display: flex; flex-wrap: wrap; gap: 12px; }
.product-links a { border: 1px solid var(--line); }
</style>
