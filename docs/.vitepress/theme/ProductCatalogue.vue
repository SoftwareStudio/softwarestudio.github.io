<script setup lang="ts">
import { computed, ref } from 'vue'
import { data } from './products.data'
const props = defineProps<{ kind: 'app' | 'game' }>()
const category = ref('')
const products = computed(() => data.filter(product => product.kind === props.kind))
const categories = computed(() => [...new Set(products.value.map(product => product.category))].sort())
const visible = computed(() => products.value.filter(product => !category.value || product.category === category.value))
</script>

<template>
  <section class="product-catalogue" :aria-label="kind === 'game' ? 'Games catalogue' : 'Apps catalogue'">
    <div class="product-filter">
      <label :for="'category-' + kind">Filter by category</label>
      <select :id="'category-' + kind" v-model="category">
        <option value="">All categories</option>
        <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
      </select>
      <span role="status">{{ visible.length }} products</span>
    </div>
    <div class="product-grid">
      <a v-for="product in visible" :key="product.url" :href="product.url" class="entry product-card">
        <div v-if="product.icon" class="product-card-art"><img :src="product.icon" :alt="product.title + ' app artwork'" width="320" height="180" loading="lazy" decoding="async" referrerpolicy="no-referrer"></div>
        <span class="label">{{ product.category }}</span>
        <strong>{{ product.title }} →</strong>
        <span>{{ product.description }}</span>
        <small v-if="product.clientName">Client project · {{ product.clientName }}</small>
        <small>{{ product.status === 'historical' ? 'Historical product' : 'Store listing recorded' }}</small>
      </a>
    </div>
  </section>
</template>

<style scoped>
.product-filter { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-block: 24px; }
.product-filter select { font: inherit; max-width: 100%; color: var(--ink); background: var(--surface); border: 1px solid var(--line); border-radius: 8px; padding: 10px; }
.product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 16px; margin-block: 24px; }
.product-grid .product-card { border: 1px solid var(--line); border-radius: 12px; background: var(--surface); padding: 20px; min-width: 0; }
.product-card-art { display: grid; place-items: center; height: 160px; margin-bottom: 16px; border-radius: 10px; overflow: hidden; background: var(--section); }
.product-card-art img { width: 100%; height: 100%; object-fit: contain; transition: transform .24s ease; }
.product-card { transition: transform .24s ease, box-shadow .24s ease, border-color .24s ease; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .product-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px #0002; border-color: var(--green); }
  .product-card:hover img { transform: scale(1.05); }
}
@media (prefers-reduced-motion: reduce) { .product-card, .product-card-art img { transition: none; } }
.product-card small { display: block; margin-top: 16px; color: var(--muted); }
</style>
