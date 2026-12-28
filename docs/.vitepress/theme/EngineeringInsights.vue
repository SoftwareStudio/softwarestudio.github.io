<script setup>
import { useData } from 'vitepress'
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { ArrowUpRight } from '@lucide/vue'

const { isDark } = useData()
const section = ref(null)
const timeline = ref(null)
const profile = 'https://x.com/SoftwareMonk'
let observer
let started = false
let generation = 0

function getWidgets() {
  return new Promise((resolve, reject) => {
    const ready = () => {
      const twitter = window.twttr
      if (twitter?.widgets?.createTimeline) resolve(twitter.widgets)
      else if (twitter?.ready) twitter.ready(api => resolve(api.widgets))
      else reject(new Error('X widgets unavailable'))
    }
    if (window.twttr?.widgets || window.twttr?.ready) {
      ready()
      return
    }
    let script = document.querySelector('script[data-softwaremonk-widgets]')
    const created = !script
    if (created) {
      script = document.createElement('script')
      script.src = 'https://platform.twitter.com/widgets.js'
      script.async = true
      script.dataset.softwaremonkWidgets = ''
    }
    script.addEventListener('load', ready, { once: true })
    script.addEventListener('error', () => {
      script.remove()
      reject(new Error('X widgets failed to load'))
    }, { once: true })
    if (created) document.head.appendChild(script)
  })
}

async function renderTimeline() {
  const current = ++generation
  const target = timeline.value
  if (!target) return
  // Keep third-party DOM separate from Vue's managed content.
  const container = document.createElement('div')
  target.replaceChildren(container)
  try {
    const widgets = await getWidgets()
    if (current !== generation || !target.isConnected) return
    await widgets.createTimeline(
      { sourceType: 'profile', screenName: 'SoftwareMonk' },
      container,
      { height: 480, theme: isDark.value ? 'dark' : 'light', dnt: true }
    )
  } catch {
    // The permanent profile link remains usable even if X is blocked.
  }
}

function start() {
  if (started) return
  started = true
  observer?.disconnect()
  renderTimeline()
}

onMounted(() => {
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) start()
    }, { rootMargin: '200px' })
    observer.observe(section.value)
  } else {
    start()
  }
})

watch(isDark, () => { if (started) renderTimeline() })
onBeforeUnmount(() => {
  generation++
  observer?.disconnect()
})
</script>

<template>
  <section id="engineering-insights" ref="section" aria-labelledby="insights-title">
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
        <div ref="timeline" class="insights-timeline" aria-label="SoftwareMonk posts on X"></div>
        <p class="insights-fallback">If posts are unavailable here, <a :href="profile" target="_blank" rel="noopener noreferrer">view the timeline on X</a>.</p>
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
.insights-timeline{min-width:0;overflow:hidden}
.insights-fallback{font-size:13px;margin-top:12px;max-width:none!important}
.insights-fallback a{color:var(--green);text-decoration:underline;text-underline-offset:3px}
@media(max-width:850px){#engineering-insights{padding:48px 0}.insights-grid{grid-template-columns:minmax(0,1fr);gap:28px}}
@media(max-width:600px){.insights-feed{padding:12px}.insights-feed-heading{font-size:13px}}
</style>
