<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { data } from './latest.data'
</script>
<template>
  <section id="engineering-insights" aria-labelledby="insights-title">
    <div class="wrap row md:row-cols-2">
      <div>
        <div class="label"><i/>Engineering blog</div>
        <h2 id="insights-title">From the studio</h2>
        <a class="textLink" href="/blog/">Browse all articles <ArrowRight/></a>
      </div>
      <div>
        <a v-for="post in data" :key="post.url" :href="post.url" class="entry">
          <time :datetime="post.date">{{ post.date }}</time>
          <strong>{{ post.title }}</strong>
        </a>
        <a class="textLink insights-link" href="https://x.com/SoftwareMonk">Follow @SoftwareMonk on X</a>
      </div>
    </div>
  </section>
</template>
