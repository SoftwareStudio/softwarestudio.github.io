<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { data } from './products.data'
const { page } = useData()
const product = computed(() => data.find(item => item.url === '/' + page.value.relativePath.replace(/\.md$/, '.html')))
const viewer = ref<HTMLDialogElement>()
const selected = ref<number>()
function enlarge(index: number) {
  selected.value = index
  viewer.value?.showModal()
}
</script>

<template>
  <section v-if="product && (product.icon || product.screenshots.length)" class="product-showcase" aria-label="Product images">
    <h2>Product showcase</h2>
    <div v-if="product.icon" class="showcase-hero">
      <img :src="product.icon" :alt="product.title + ' official app artwork'" width="480" height="320" decoding="async" referrerpolicy="no-referrer">
    </div>
    <div v-if="product.screenshots.length" class="showcase-gallery">
      <figure v-for="(src, index) in product.screenshots" :key="src">
        <button type="button" @click="enlarge(index)" :aria-label="'Enlarge ' + product.title + ' screenshot ' + (index + 1)">
          <img :src="src" :alt="product.title + ' store screenshot ' + (index + 1)" width="480" height="320" loading="lazy" decoding="async" referrerpolicy="no-referrer">
          Enlarge screenshot {{ index + 1 }}
        </button>
      </figure>
    </div>
    <dialog v-if="product.screenshots.length" ref="viewer" :aria-label="product.title + ' screenshot'" @close="selected = undefined">
      <form method="dialog"><button type="submit" autofocus>Close</button></form>
      <img v-if="selected !== undefined" :src="product.screenshots[selected]" :alt="product.title + ' store screenshot ' + (selected + 1)" referrerpolicy="no-referrer">
    </dialog>
    <p class="image-credit">Artwork and screenshots from the public App Store or Google Play listings. Screens may vary by version.</p>
  </section>
</template>

<style scoped>
.product-showcase { margin-block: 32px; }
.showcase-hero, .showcase-gallery figure { border: 1px solid var(--line); border-radius: 16px; background: var(--surface); overflow: hidden; margin: 0; }
.showcase-hero { display: grid; place-items: center; padding: 18px; }
.showcase-hero img { display: block; width: min(100%, 440px); height: 250px; object-fit: contain; }
.showcase-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 16px; margin-top: 16px; }
button { font: inherit; cursor: pointer; color: var(--green); background: var(--surface); font-weight: 700; padding: 12px; }
.showcase-gallery button { width: 100%; border: 0; cursor: zoom-in; }
.showcase-gallery button:focus-visible { outline-offset: -6px; }
dialog { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 12px; max-width: 94vw; }
dialog::backdrop { background: rgb(0 0 0 / 70%); }
dialog form { text-align: right; margin-bottom: 8px; }
dialog button { border-radius: 6px; border: 1px solid var(--line); }
dialog img { display: block; max-width: 100%; max-height: 75dvh; object-fit: contain; margin: auto; }
.showcase-gallery img { display: block; width: 100%; height: 240px; object-fit: contain; transition: transform .25s ease; }
.showcase-gallery figure { transition: transform .25s ease, box-shadow .25s ease; }
.image-credit { font-size: .85rem; color: var(--muted); }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .showcase-gallery figure:hover { transform: translateY(-4px); box-shadow: 0 10px 24px #0002; }
  .showcase-gallery figure:hover img { transform: scale(1.04); }
}
@media (prefers-reduced-motion: reduce) { .showcase-gallery figure, .showcase-gallery img { transition: none; } }
</style>
