<script setup>
import { ArrowUpRight } from '@lucide/vue'

const profile = 'https://x.com/SoftwareMonk'
</script>

<template>
  <section id="engineering-insights" aria-labelledby="insights-title">
    <div class="wrap insights-grid">
      <div>
        <div class="label"><i/>Engineering insights</div>
        <h2 id="insights-title">Beyond the code.</h2>
        <p>Insights on AI engineering, software architecture and modern software development from SoftwareMonk.</p>
        <a class="textLink insights-link" :href="profile" target="_blank" rel="noopener noreferrer">
          Follow @SoftwareMonk on X <ArrowUpRight/>
        </a>
      </div>
      <div class="insights-feed">
        <div class="insights-feed-heading">
          <span>Latest posts from @SoftwareMonk</span>
          <span aria-hidden="true">𝕏</span>
        </div>
        <p class="insights-fallback">Follow SoftwareMonk for perspectives on AI engineering, software architecture and modern software development.</p>
        <a class="textLink insights-link" :href="profile" target="_blank" rel="noopener noreferrer">
          View @SoftwareMonk on X <ArrowUpRight/>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
#engineering-insights{background:var(--section);border-block-start:1px solid var(--line);padding:68px 0 80px}
.insights-grid{display:grid;grid-template-columns:40% minmax(0,1fr);gap:24px}
.insights-grid h2{margin-bottom:20px}
.insights-grid p{max-width:450px}
.insights-link{margin-top:24px;color:var(--green)}
.insights-feed{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:20px;min-width:0}
.insights-feed-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:15px;font-weight:750;padding-bottom:12px}
.insights-feed-heading span:last-child{font-size:22px}
.insights-fallback{font-size:13px;margin-top:12px;max-width:none!important}
.insights-link{margin-top:18px}
@media(max-width:850px){#engineering-insights{padding:48px 0}.insights-grid{grid-template-columns:minmax(0,1fr);gap:28px}}
@media(max-width:600px){.insights-feed{padding:12px}.insights-feed-heading{font-size:13px}}
</style>
