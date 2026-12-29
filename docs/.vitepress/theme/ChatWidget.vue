<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

let events: AbortController | undefined

function loadChat() {
  events?.abort()
  const src = 'https://code.jivosite.com/widget/KQWNVWlNff'
  if (document.querySelector(`script[src="${src}"]`)) return
  const script = document.createElement('script')
  script.src = src
  script.async = true
  document.head.appendChild(script)
}

onMounted(() => {
  events = new AbortController()
  for (const event of ['pointerdown', 'keydown', 'scroll']) {
    window.addEventListener(event, loadChat, { passive: true, signal: events.signal })
  }
})
onUnmounted(() => events?.abort())
</script>

<template>
  <span class="chat-widget" aria-hidden="true"></span>
</template>
