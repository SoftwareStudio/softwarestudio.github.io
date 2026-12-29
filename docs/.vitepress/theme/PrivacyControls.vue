<script setup lang="ts">
import { onMounted, onUnmounted, ref, nextTick } from 'vue'

const key = 'studio-privacy-v1'
const lifetime = 183 * 24 * 60 * 60 * 1000
type Choices = { analytics: boolean; chat: boolean }
const off = (): Choices => ({ analytics: false, chat: false })
const choices = ref<Choices>(off())
const selected = ref<Choices>(off())
const visible = ref(false)
const settings = ref<HTMLElement | null>(null)
let active = off()
let expiry: ReturnType<typeof setTimeout> | undefined
function read(): Choices | null {
  try {
    const item = JSON.parse(localStorage.getItem(key) || 'null')
    if (item?.version === 1 && Number.isFinite(item.timestamp) && item.timestamp <= Date.now() && Date.now() - item.timestamp < lifetime && typeof item.analytics === 'boolean' && typeof item.chat === 'boolean') return { analytics: item.analytics, chat: item.chat }
  } catch { /* fail closed */ }
  return null
}
function append(src: string) {
  if (document.querySelector('script[src="' + src + '"]')) return
  const script = document.createElement('script')
  script.src = src
  script.async = true
  document.head.appendChild(script)
}
function load(c: Choices) {
  if (c.analytics && !active.analytics) {
    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
    w.dataLayer = w.dataLayer || []
    w.gtag = function () { w.dataLayer!.push(arguments) }
    w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' })
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    w.gtag('js', new Date())
    append('https://www.googletagmanager.com/gtm.js?id=GTM-KQSKRHDF')
  }
  if (c.chat && !active.chat) append('https://code.jivosite.com/widget/KQWNVWlNff')
  active = { ...c }
}
function clearAnalytics() {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]?.trim()
    if (!name || !/^(_ga(?:_|$)|_gid$|_gat(?:_|$)|_gac_)/.test(name)) continue
    for (const domain of ['', location.hostname, '.softwarestudio.co.uk']) {
      document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '')
    }
  }
}
function schedule() {
  if (expiry) clearTimeout(expiry)
  // Recheck periodically; browser timers cannot represent a six-month delay.
  expiry = setTimeout(() => { if (!read() && (active.analytics || active.chat)) { clearAnalytics(); location.reload() } else schedule() }, 60000)
}
function open() {
  selected.value = { ...choices.value }
  visible.value = true
  void nextTick(() => settings.value?.focus())
}
function save(c: Choices) {
  const reload = (active.analytics && !c.analytics) || (active.chat && !c.chat)
  try { localStorage.setItem(key, JSON.stringify({ version: 1, timestamp: Date.now(), ...c })) }
  catch {
    // Do not activate optional services if the choice cannot be recorded.
    if (reload) { clearAnalytics(); location.reload() }
    choices.value = off(); visible.value = false; return
  }
  if (!c.analytics) clearAnalytics()
  choices.value = { ...c }
  visible.value = false
  if (reload) { location.reload(); return }
  load(c)
  schedule()
}
function sync() {
  const c = read() || off()
  if ((active.analytics && !c.analytics) || (active.chat && !c.chat)) { if (!c.analytics) clearAnalytics(); location.reload(); return }
  choices.value = c
  load(c)
}
onMounted(() => {
  const c = read()
  if (c) { choices.value = c; load(c) } else { clearAnalytics(); visible.value = true }
  window.addEventListener('studio-privacy-open', open)
  window.addEventListener('storage', sync)
  schedule()
})
onUnmounted(() => {
  window.removeEventListener('studio-privacy-open', open)
  window.removeEventListener('storage', sync)
  if (expiry) clearTimeout(expiry)
})
</script>

<template>
  <section v-if="visible" ref="settings" tabindex="-1" class="privacy-panel" aria-label="Privacy choices">
    <strong>Privacy choices</strong>
    <p>We use essential storage to remember your choices. With your permission, we also use Google analytics and JivoChat. See our <a href="/cookie-policy.html">Cookie Policy</a>.</p>
    <div class="privacy-options">
      <label><input v-model="selected.analytics" type="checkbox"> Analytics</label>
      <label><input v-model="selected.chat" type="checkbox"> Live chat</label>
    </div>
    <div class="privacy-actions">
      <button type="button" @click="save(off())">Reject all</button>
      <button type="button" @click="save({ analytics: true, chat: true })">Accept all</button>
      <button type="button" @click="save(selected)">Save choices</button>
    </div>
  </section>
</template>

<style scoped>
.privacy-panel { position: fixed; bottom: 12px; left: 12px; right: 12px; z-index: 50; max-width: 520px; padding: 16px; background: var(--surface); color: var(--ink); border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 4px 24px #0003; max-height: 80vh; overflow: auto; }
.privacy-panel p { font-size: 14px; margin: 8px 0; }
.privacy-panel a { text-decoration: underline; }
.privacy-options, .privacy-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }
.privacy-actions button { font: inherit; font-size: 14px; border: 1px solid var(--line); border-radius: 6px; padding: 8px 12px; background: var(--paper); color: var(--ink); cursor: pointer; }
</style>
