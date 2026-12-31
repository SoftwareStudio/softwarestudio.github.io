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
.product-card small { display: block; margin-top: 16px; color: var(--muted); }
</style>
